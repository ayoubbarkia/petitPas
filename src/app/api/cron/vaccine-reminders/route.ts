import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { sendNotification, setVapidDetails } from "web-push";
import { TUNISIA_VACCINATION_CALENDAR } from "@/data/vaccination-calendar";
import { db } from "@/lib/db";
import { sendVaccineReminderEmail } from "@/lib/mail";
import { getLatinDigitLocale } from "@/lib/format";
import {
  addCalendarDays,
  getDateKeyInTimeZone,
  getDateTimeInTimeZone,
  toDateKey,
} from "@/lib/vaccination-dates";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TIME_ZONE = "Africa/Tunis";
const REMINDER_OFFSETS_HOURS = [48, 24] as const;
const CLAIM_TIMEOUT_MS = 5 * 60 * 1000;
const REMINDER_GRACE_PERIOD_MS = 15 * 60 * 1000;

function isAuthorized(request: Request) {
  const expected = process.env.CRON_SECRET;
  const provided = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!expected || !provided) return false;
  const expectedBytes = Buffer.from(expected);
  const providedBytes = Buffer.from(provided);
  return expectedBytes.length === providedBytes.length && timingSafeEqual(expectedBytes, providedBytes);
}

function localDate(date: Date, locale: "fr" | "ar") {
  return new Intl.DateTimeFormat(getLatinDigitLocale(locale), {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

async function claimEmailDelivery(deliveryId: string, now: Date) {
  const staleClaimBefore = new Date(now.getTime() - CLAIM_TIMEOUT_MS);
  const result = await db.vaccineReminderDelivery.updateMany({
    where: {
      id: deliveryId,
      emailSentAt: null,
      OR: [{ emailClaimedAt: null }, { emailClaimedAt: { lt: staleClaimBefore } }],
    },
    data: { emailClaimedAt: now, emailError: null },
  });
  return result.count === 1;
}

async function claimPushDelivery(deliveryId: string, now: Date) {
  const staleClaimBefore = new Date(now.getTime() - CLAIM_TIMEOUT_MS);
  const result = await db.vaccineReminderDelivery.updateMany({
    where: {
      id: deliveryId,
      pushSentAt: null,
      OR: [{ pushClaimedAt: null }, { pushClaimedAt: { lt: staleClaimBefore } }],
    },
    data: { pushClaimedAt: now, pushError: null },
  });
  return result.count === 1;
}

export async function GET(request: Request) {
  if (!process.env.CRON_SECRET) {
    return NextResponse.json({ error: "cron_not_configured" }, { status: 503 });
  }
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const now = new Date();
  const todayInTunisia = getDateKeyInTimeZone(now, TIME_ZONE);
  const firstAppointmentDate = new Date(`${todayInTunisia}T00:00:00.000Z`);
  const afterLastAppointmentDate = new Date(
    `${addCalendarDays(todayInTunisia, 3)}T00:00:00.000Z`,
  );
  const babies = await db.babyProfile.findMany({
    where: {
      nextVaccineKey: { not: null },
      nextVaccineDate: { gte: firstAppointmentDate, lt: afterLastAppointmentDate },
      user: {
        is: {
          OR: [{ vaccineEmailReminders: true }, { vaccinePushReminders: true }],
        },
      },
    },
    select: {
      id: true,
      name: true,
      nextVaccineKey: true,
      nextVaccineDate: true,
      nextVaccineTime: true,
      user: {
        select: {
          id: true,
          email: true,
          locale: true,
          vaccineEmailReminders: true,
          vaccinePushReminders: true,
        },
      },
      vaccinations: { select: { vaccineKey: true, doneAt: true } },
    },
  });

  let considered = 0;
  let emailSent = 0;
  let pushSent = 0;
  let failed = 0;
  const vapidPublicKey = process.env.VAPID_PUBLIC_KEY;
  const vapidPrivateKey = process.env.VAPID_PRIVATE_KEY;
  const vapidSubject = process.env.VAPID_SUBJECT;

  for (const baby of babies) {
    const vaccineKey = baby.nextVaccineKey;
    const appointmentDate = baby.nextVaccineDate;
    if (!vaccineKey || !appointmentDate || !baby.nextVaccineTime) continue;
    if (baby.vaccinations.some((record) => record.vaccineKey === vaccineKey && record.doneAt)) {
      continue;
    }

    const scheduledDose = TUNISIA_VACCINATION_CALENDAR.flatMap((milestone) =>
      milestone.vaccines.map((vaccine) => ({ milestone, vaccine })),
    ).find((entry) => entry.vaccine.key === vaccineKey);
    if (!scheduledDose) continue;

    const appointmentDateKey = toDateKey(appointmentDate);
    let appointmentAt: Date;
    try {
      appointmentAt = getDateTimeInTimeZone(
        appointmentDateKey,
        baby.nextVaccineTime,
        TIME_ZONE,
      );
    } catch (error) {
      failed += 1;
      console.error("[vaccine-reminders] invalid saved appointment time", {
        babyId: baby.id,
        errorName: error instanceof Error ? error.name : "UnknownError",
      });
      continue;
    }

    const timeUntilAppointment = appointmentAt.getTime() - now.getTime();
    if (timeUntilAppointment <= 0) continue;
    const user = baby.user;
    const locale = user.locale === "ar" ? "ar" : "fr";
    const vaccineNames = [scheduledDose.vaccine.label[locale]];
    const dateText = localDate(appointmentDate, locale);
    const dueDate = new Date(`${appointmentDateKey}T00:00:00.000Z`);

    for (const hoursBefore of REMINDER_OFFSETS_HOURS) {
      const reminderAt = new Date(appointmentAt.getTime() - hoursBefore * 60 * 60 * 1000);
      const lateness = now.getTime() - reminderAt.getTime();
      if (lateness < 0 || lateness > REMINDER_GRACE_PERIOD_MS) continue;
      considered += 1;

      const delivery = await db.vaccineReminderDelivery.upsert({
        where: {
          babyId_vaccineKey_dueDate_appointmentTime_reminderOffsetHours: {
            babyId: baby.id,
            vaccineKey,
            dueDate,
            appointmentTime: baby.nextVaccineTime,
            reminderOffsetHours: hoursBefore,
          },
        },
        create: {
          userId: user.id,
          babyId: baby.id,
          vaccineKey,
          milestoneAgeMonths: scheduledDose.milestone.ageMonths,
          dueDate,
          appointmentTime: baby.nextVaccineTime,
          reminderOffsetHours: hoursBefore,
        },
        update: {},
      });

      if (user.vaccineEmailReminders && !delivery.emailSentAt) {
        const claimed = await claimEmailDelivery(delivery.id, now);
        if (claimed) {
          try {
            await sendVaccineReminderEmail({
              to: user.email,
              name: baby.name,
              date: dateText,
              time: baby.nextVaccineTime,
              hoursBefore,
              vaccines: vaccineNames,
              locale,
            });
            await db.vaccineReminderDelivery.update({
              where: { id: delivery.id },
              data: { emailSentAt: new Date(), emailClaimedAt: null, emailError: null },
            });
            emailSent += 1;
          } catch (error) {
            failed += 1;
            console.error("[vaccine-reminders] email delivery failed", {
              deliveryId: delivery.id,
              errorName: error instanceof Error ? error.name : "UnknownError",
            });
            await db.vaccineReminderDelivery.update({
              where: { id: delivery.id },
              data: { emailClaimedAt: now, emailError: "email delivery failed" },
            });
          }
        }
      }

      if (user.vaccinePushReminders && !delivery.pushSentAt) {
        const subscriptions = await db.pushSubscription.findMany({
          where: { userId: user.id },
        });
        if (!subscriptions.length || !vapidPublicKey || !vapidPrivateKey || !vapidSubject) {
          const claimed = await claimPushDelivery(delivery.id, now);
          if (claimed) {
            failed += 1;
            await db.vaccineReminderDelivery.update({
              where: { id: delivery.id },
              data: { pushClaimedAt: now, pushError: "push delivery is not configured" },
            });
          }
          continue;
        }

        const claimed = await claimPushDelivery(delivery.id, now);
        if (!claimed) continue;

        setVapidDetails(vapidSubject, vapidPublicKey, vapidPrivateKey);
        const title =
          locale === "ar"
            ? `تذكير بتلقيح ${baby.name}`
            : `Rappel vaccination pour ${baby.name}`;
        const body =
          locale === "ar"
            ? `موعد التلقيح بعد ${hoursBefore} ساعة (${dateText}، ${baby.nextVaccineTime} بتوقيت تونس).`
            : `Rendez-vous dans ${hoursBefore} h (${dateText} à ${baby.nextVaccineTime}, heure de Tunisie).`;
        const url = new URL(`/${locale}/modules/vaccines/progress`, request.url).toString();
        let allDelivered = true;

        for (const subscription of subscriptions) {
          try {
            await sendNotification(
              {
                endpoint: subscription.endpoint,
                keys: { p256dh: subscription.p256dh, auth: subscription.auth },
              },
              JSON.stringify({
                title,
                body,
                tag: `vaccine-${baby.id}-${vaccineKey}-${appointmentDateKey}-${hoursBefore}`,
                url,
              }),
            );
          } catch (error) {
            allDelivered = false;
            failed += 1;
            const statusCode =
              typeof error === "object" && error !== null && "statusCode" in error
                ? error.statusCode
                : undefined;
            if (statusCode === 404 || statusCode === 410) {
              await db.pushSubscription.delete({ where: { id: subscription.id } });
            }
            console.error("[vaccine-reminders] push delivery failed", {
              deliveryId: delivery.id,
              errorName: error instanceof Error ? error.name : "UnknownError",
              statusCode,
            });
          }
        }

        if (allDelivered) {
          await db.vaccineReminderDelivery.update({
            where: { id: delivery.id },
            data: { pushSentAt: new Date(), pushClaimedAt: null, pushError: null },
          });
          pushSent += 1;
        } else {
          await db.vaccineReminderDelivery.update({
            where: { id: delivery.id },
            data: { pushClaimedAt: now, pushError: "push delivery failed" },
          });
        }
      }
    }
  }

  return NextResponse.json({ considered, emailSent, pushSent, failed });
}
