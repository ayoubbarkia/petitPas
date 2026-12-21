import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";

const subscriptionSchema = z.object({
  endpoint: z
    .string()
    .max(4096)
    .url()
    .refine((value) => {
      const { protocol, hostname, port } = new URL(value);
      return (
        protocol === "https:" &&
        (!port || port === "443") &&
        (hostname === "fcm.googleapis.com" ||
          hostname === "web.push.apple.com" ||
          hostname === "updates.push.services.mozilla.com" ||
          hostname.endsWith(".notify.windows.com"))
      );
    }),
  keys: z.object({
    p256dh: z.string().min(20).max(256).regex(/^[A-Za-z0-9_-]+$/),
    auth: z.string().min(10).max(128).regex(/^[A-Za-z0-9_-]+$/),
  }),
});

const preferencesSchema = z
  .object({
    emailEnabled: z.boolean().optional(),
    pushEnabled: z.boolean().optional(),
    subscription: subscriptionSchema.optional(),
  })
  .strict()
  .refine((value) => value.emailEnabled !== undefined || value.pushEnabled !== undefined, {
    message: "No reminder preference provided",
  })
  .refine((value) => value.pushEnabled !== true || value.subscription !== undefined, {
    path: ["subscription"],
    message: "A push subscription is required to enable push reminders",
  });

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  const parsed = preferencesSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_preferences" }, { status: 400 });
  }

  const { emailEnabled, pushEnabled, subscription } = parsed.data;
  if (pushEnabled === true && subscription) {
    await db.pushSubscription.upsert({
      where: { endpoint: subscription.endpoint },
      create: {
        userId: user.id,
        endpoint: subscription.endpoint,
        p256dh: subscription.keys.p256dh,
        auth: subscription.keys.auth,
      },
      update: {
        userId: user.id,
        p256dh: subscription.keys.p256dh,
        auth: subscription.keys.auth,
      },
    });
  } else if (pushEnabled === false) {
    await db.pushSubscription.deleteMany({ where: { userId: user.id } });
  }

  await db.user.update({
    where: { id: user.id },
    data: {
      ...(emailEnabled === undefined ? {} : { vaccineEmailReminders: emailEnabled }),
      ...(pushEnabled === undefined ? {} : { vaccinePushReminders: pushEnabled }),
    },
  });

  return NextResponse.json({
    emailEnabled: emailEnabled ?? user.vaccineEmailReminders,
    pushEnabled: pushEnabled ?? user.vaccinePushReminders,
  });
}
