"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { TUNISIA_VACCINATION_CALENDAR } from "@/data/vaccination-calendar";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { getDateKeyInTimeZone, getDateTimeInTimeZone } from "@/lib/vaccination-dates";

const recordSchema = z.object({
  vaccineKey: z.string().min(1),
  administeredAt: z.string(),
  intent: z.enum(["save", "remove"]).optional(),
});

const appointmentSchema = z.object({
  vaccineKey: z.string().min(1),
  scheduledAt: z.string(),
  scheduledTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/),
  intent: z.enum(["save", "remove"]).optional(),
});

export type VaccineRecordState = {
  error?: "invalidDate" | "futureDate" | "invalidVaccine" | "babyMissing" | "invalidRequest";
  success?: boolean;
} | undefined;

export type VaccineAppointmentState = {
  error?: "invalidDate" | "pastDate" | "invalidVaccine" | "notNextDose" | "babyMissing" | "invalidRequest";
  success?: boolean;
} | undefined;

export async function saveVaccineRecordAction(
  locale: string,
  _previousState: VaccineRecordState,
  formData: FormData,
): Promise<VaccineRecordState> {
  if (locale !== "fr" && locale !== "ar") return { error: "invalidRequest" };

  const parsed = recordSchema.safeParse({
    vaccineKey: formData.get("vaccineKey"),
    administeredAt: formData.get("administeredAt"),
    intent: formData.get("intent") ?? "save",
  });
  if (!parsed.success) return { error: "invalidRequest" };

  const allowedKeys = new Set(
    TUNISIA_VACCINATION_CALENDAR.flatMap((milestone) =>
      milestone.vaccines.map((vaccine) => vaccine.key),
    ),
  );
  if (!allowedKeys.has(parsed.data.vaccineKey)) return { error: "invalidVaccine" };

  const user = await requireUser(locale);
  const baby = user.babies[0];
  if (!baby) return { error: "babyMissing" };

  if (parsed.data.intent === "remove") {
    await db.vaccination.deleteMany({
      where: { babyId: baby.id, vaccineKey: parsed.data.vaccineKey },
    });
  } else {
    const dateText = parsed.data.administeredAt;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateText)) return { error: "invalidDate" };

    const administeredAt = new Date(`${dateText}T00:00:00.000Z`);
    if (
      Number.isNaN(administeredAt.getTime()) ||
      administeredAt.toISOString().slice(0, 10) !== dateText
    ) {
      return { error: "invalidDate" };
    }
    if (dateText < baby.birthDate.toISOString().slice(0, 10)) {
      return { error: "invalidDate" };
    }

    const todayText = getDateKeyInTimeZone(new Date(), "Africa/Tunis");
    if (dateText > todayText) return { error: "futureDate" };

    await db.$transaction(async (transaction) => {
      await transaction.vaccination.upsert({
        where: {
          babyId_vaccineKey: { babyId: baby.id, vaccineKey: parsed.data.vaccineKey },
        },
        create: {
          babyId: baby.id,
          vaccineKey: parsed.data.vaccineKey,
          doneAt: administeredAt,
        },
        update: { doneAt: administeredAt },
      });
      await transaction.babyProfile.updateMany({
        where: { id: baby.id, nextVaccineKey: parsed.data.vaccineKey },
        data: { nextVaccineKey: null, nextVaccineDate: null, nextVaccineTime: null },
      });
    });
  }

  revalidatePath(`/${locale}/modules/vaccines/progress`);
  revalidatePath(`/${locale}/modules/vaccines`);
  return { success: true };
}

export async function saveNextVaccineAppointmentAction(
  locale: string,
  _previousState: VaccineAppointmentState,
  formData: FormData,
): Promise<VaccineAppointmentState> {
  if (locale !== "fr" && locale !== "ar") return { error: "invalidRequest" };

  const parsed = appointmentSchema.safeParse({
    vaccineKey: formData.get("vaccineKey"),
    scheduledAt: formData.get("scheduledAt"),
    scheduledTime: formData.get("scheduledTime"),
    intent: formData.get("intent") ?? "save",
  });
  if (!parsed.success) return { error: "invalidRequest" };

  const allowedKeys = TUNISIA_VACCINATION_CALENDAR.flatMap((milestone) =>
    milestone.vaccines.map((vaccine) => vaccine.key),
  );
  if (!allowedKeys.includes(parsed.data.vaccineKey)) return { error: "invalidVaccine" };

  const user = await requireUser(locale);
  const baby = user.babies[0];
  if (!baby) return { error: "babyMissing" };

  const vaccinations = await db.vaccination.findMany({
    where: { babyId: baby.id },
    select: { vaccineKey: true, doneAt: true },
  });
  const completed = new Set(
    vaccinations.filter((record) => record.doneAt !== null).map((record) => record.vaccineKey),
  );
  const nextVaccineKey = TUNISIA_VACCINATION_CALENDAR
    .flatMap((milestone) => milestone.vaccines)
    .find((vaccine) => !completed.has(vaccine.key))?.key;
  if (nextVaccineKey !== parsed.data.vaccineKey) return { error: "notNextDose" };

  if (parsed.data.intent === "remove") {
    await db.babyProfile.updateMany({
      where: { id: baby.id, nextVaccineKey: parsed.data.vaccineKey },
      data: { nextVaccineKey: null, nextVaccineDate: null, nextVaccineTime: null },
    });
  } else {
    const dateText = parsed.data.scheduledAt;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateText)) return { error: "invalidDate" };

    const scheduledAt = new Date(`${dateText}T00:00:00.000Z`);
    if (
      Number.isNaN(scheduledAt.getTime()) ||
      scheduledAt.toISOString().slice(0, 10) !== dateText
    ) {
      return { error: "invalidDate" };
    }

    const todayText = getDateKeyInTimeZone(new Date(), "Africa/Tunis");
    const scheduledDateTime = getDateTimeInTimeZone(
      dateText,
      parsed.data.scheduledTime,
      "Africa/Tunis",
    );
    if (dateText < todayText || scheduledDateTime <= new Date()) return { error: "pastDate" };
    if (dateText < baby.birthDate.toISOString().slice(0, 10)) return { error: "invalidDate" };

    await db.babyProfile.update({
      where: { id: baby.id },
      data: {
        nextVaccineKey: parsed.data.vaccineKey,
        nextVaccineDate: scheduledAt,
        nextVaccineTime: parsed.data.scheduledTime,
      },
    });
  }

  revalidatePath(`/${locale}/modules/vaccines/progress`);
  revalidatePath(`/${locale}/modules/vaccines`);
  return { success: true };
}
