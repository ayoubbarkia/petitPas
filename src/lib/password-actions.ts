"use server";
import { randomInt, timingSafeEqual } from "node:crypto";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "./db";
import { sendResetEmail } from "./mail";
import {
  hashResetCode,
  RESET_MAX_ATTEMPTS,
  RESET_RESEND_DELAY_MS,
  RESET_TTL_MS,
} from "./password-reset";

export type ForgotState = { errors?: Record<string, string>; sent?: boolean } | undefined;
export type ResetState = { errors?: Record<string, string>; done?: boolean } | undefined;

const lang = (l: string) => (l === "ar" ? "ar" : "fr");

/* ---------- 1) Demande d'un code ---------- */
export async function forgotPasswordAction(locale: string, _prev: ForgotState, fd: FormData): Promise<ForgotState> {
  const parsed = z.string().trim().toLowerCase().email().safeParse(fd.get("email"));
  if (!parsed.success) return { errors: { email: "emailInvalid" } };

  const user = await db.user.findUnique({ where: { email: parsed.data } });

  if (user) {
    const now = new Date();
    const recent = await db.passwordResetToken.findFirst({
      where: {
        userId: user.id,
        usedAt: null,
        createdAt: { gt: new Date(now.getTime() - RESET_RESEND_DELAY_MS) },
      },
    });

    if (!recent) {
      await db.passwordResetToken.deleteMany({ where: { userId: user.id } });
      const code = randomInt(0, 1_000_000).toString().padStart(6, "0");
      const reset = await db.passwordResetToken.create({
        data: {
          userId: user.id,
          tokenHash: hashResetCode(user.id, code),
          expiresAt: new Date(now.getTime() + RESET_TTL_MS),
        },
      });

      try {
        await sendResetEmail({ to: user.email, name: user.firstName, code, locale: lang(locale) });
      } catch (e) {
        await db.passwordResetToken.delete({ where: { id: reset.id } });
        console.error("[mail] échec d'envoi du code de réinitialisation :", e);
      }
    }
  }

  // Ne révèle pas si l'adresse e-mail correspond à un compte.
  return { sent: true };
}

/* ---------- 2) Nouveau mot de passe ---------- */
const resetSchema = z
  .object({
    email: z.string().trim().toLowerCase().email("emailInvalid"),
    code: z.string().regex(/^\d{6}$/, "resetCodeInvalid"),
    password: z
      .string()
      .min(8, "passwordWeak")
      .regex(/[A-Za-z\u0600-\u06FF]/, "passwordWeak")
      .regex(/\d/, "passwordWeak"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, { path: ["confirmPassword"], message: "passwordMismatch" });

export async function resetPasswordAction(_locale: string, _prev: ResetState, fd: FormData): Promise<ResetState> {
  const parsed = resetSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "form");
      errors[field] ??= field === "code" ? "resetCodeInvalid" : issue.message;
    }
    return { errors };
  }

  const user = await db.user.findUnique({ where: { email: parsed.data.email } });
  if (!user) return { errors: { form: "resetCodeInvalid" } };

  const now = new Date();
  const reset = await db.passwordResetToken.findFirst({
    where: { userId: user.id, usedAt: null, expiresAt: { gt: now } },
    orderBy: { createdAt: "desc" },
  });
  if (!reset) return { errors: { form: "resetCodeInvalid" } };
  if (reset.attempts >= RESET_MAX_ATTEMPTS) {
    return { errors: { form: "resetCodeAttemptsExceeded" } };
  }

  const expected = Buffer.from(reset.tokenHash, "hex");
  const provided = Buffer.from(hashResetCode(user.id, parsed.data.code), "hex");
  if (!timingSafeEqual(expected, provided)) {
    const attempt = await db.passwordResetToken.updateMany({
      where: {
        id: reset.id,
        usedAt: null,
        expiresAt: { gt: now },
        attempts: { lt: RESET_MAX_ATTEMPTS },
      },
      data: { attempts: { increment: 1 } },
    });

    return {
      errors: {
        form: attempt.count ? "resetCodeInvalid" : "resetCodeAttemptsExceeded",
      },
    };
  }

  const passwordHash = await bcrypt.hash(parsed.data.password, 12);
  const completed = await db.$transaction(async (tx) => {
    const consumed = await tx.passwordResetToken.updateMany({
      where: {
        id: reset.id,
        usedAt: null,
        expiresAt: { gt: new Date() },
        attempts: { lt: RESET_MAX_ATTEMPTS },
      },
      data: { usedAt: new Date() },
    });
    if (!consumed.count) return false;

    await tx.user.update({ where: { id: user.id }, data: { passwordHash } });
    await tx.passwordResetToken.deleteMany({ where: { userId: user.id, id: { not: reset.id } } });
    return true;
  });
  if (!completed) return { errors: { form: "resetCodeInvalid" } };

  return { done: true };
}
