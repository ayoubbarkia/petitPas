import "server-only";
import { createHmac } from "node:crypto";

export const RESET_TTL_MS = 10 * 60 * 1000;
export const RESET_RESEND_DELAY_MS = 60 * 1000;
export const RESET_MAX_ATTEMPTS = 5;

export function hashResetCode(userId: string, code: string) {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("SESSION_SECRET manquant ou trop court (32 caractères min).");
  }

  return createHmac("sha256", secret).update(`${userId}:${code}`).digest("hex");
}
