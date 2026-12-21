"use server";
import bcrypt from "bcryptjs";
import { db } from "./db";
import { createSession, destroySession } from "./session";
import { registerSchema, loginSchema, babyProfileSchema } from "./validation";
import { requireUser } from "./auth";
import { redirect } from "@/i18n/navigation";

export type FormState = { errors?: Record<string, string> } | undefined;

function zodErrors(issues: { path: (string | number)[]; message: string }[]) {
  const errors: Record<string, string> = {};
  for (const i of issues) errors[String(i.path[0] ?? "form")] ??= i.message;
  return errors;
}

export async function registerAction(locale: string, _prev: FormState, fd: FormData): Promise<FormState> {
  const parsed = registerSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { errors: zodErrors(parsed.error.issues) };

  const { firstName, lastName, email, password } = parsed.data;
  if (await db.user.findUnique({ where: { email } })) return { errors: { email: "emailTaken" } };

  const user = await db.user.create({
    data: { firstName, lastName, email, passwordHash: await bcrypt.hash(password, 12), locale },
  });
  await createSession(user.id, false);
  redirect({ href: "/dashboard", locale });
}

export async function loginAction(locale: string, _prev: FormState, fd: FormData): Promise<FormState> {
  const parsed = loginSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { errors: zodErrors(parsed.error.issues) };

  const user = await db.user.findUnique({ where: { email: parsed.data.email } });
  const ok = user && (await bcrypt.compare(parsed.data.password, user.passwordHash));
  if (!user || !ok) return { errors: { form: "invalidCredentials" } };

  await createSession(user.id, fd.get("remember") === "on");
  redirect({ href: "/dashboard", locale });
}

export async function saveBabyProfileAction(
  locale: string,
  _prev: FormState,
  fd: FormData,
): Promise<FormState> {
  const parsed = babyProfileSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { errors: zodErrors(parsed.error.issues) };

  const user = await requireUser(locale);
  const data = {
    name: parsed.data.name,
    nickname: parsed.data.nickname,
    birthDate: new Date(`${parsed.data.birthDate}T00:00:00.000Z`),
    sex: parsed.data.sex,
  };
  const baby = user.babies[0];

  if (baby) {
    await db.babyProfile.update({ where: { id: baby.id }, data });
  } else {
    await db.babyProfile.create({ data: { ...data, userId: user.id } });
  }

  redirect({ href: "/dashboard", locale });
}

export async function logoutAction(locale: string) {
  await destroySession();
  redirect({ href: "/", locale });
}
