import { z } from "zod";

// Les messages sont des clés de traduction (auth.errors.*)
export const registerSchema = z
  .object({
    firstName: z.string().trim().min(1, "required"),
    lastName: z.string().trim().min(1, "required"),
    email: z.string().trim().toLowerCase().email("emailInvalid"),
    password: z
      .string()
      .min(8, "passwordWeak")
      .regex(/[A-Za-z\u0600-\u06FF]/, "passwordWeak")
      .regex(/\d/, "passwordWeak"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    path: ["confirmPassword"],
    message: "passwordMismatch",
  });

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("emailInvalid"),
  password: z.string().min(1, "required"),
});

export const babyProfileSchema = z.object({
  name: z.preprocess(
    (value) => typeof value === "string" ? value : "",
    z.string().trim().min(1, "required").max(80, "nameTooLong"),
  ),
  nickname: z.preprocess(
    (value) => typeof value === "string" ? value : "",
    z.string().trim().max(80, "nicknameTooLong").transform((value) => value || null),
  ),
  birthDate: z.preprocess(
    (value) => typeof value === "string" ? value : "",
    z
      .string()
      .min(1, "required")
      .refine((value) => {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
        const date = new Date(`${value}T00:00:00.000Z`);
        return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
      }, "invalidDate")
      .refine((value) => value <= new Date().toISOString().slice(0, 10), "birthDateFuture"),
  ),
  sex: z.preprocess(
    (value) => typeof value === "string" ? value : "",
    z.string().refine((value) => value === "boy" || value === "girl", "genderInvalid"),
  ),
});
