"use client";

import { useActionState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { CheckCircle2, KeyRound } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { resetPasswordAction } from "@/lib/password-actions";
import { buttonMotion, ui } from "../lib/auth-theme";
import AuthShell, { AuthBadge } from "./AuthShell";
import FormField from "./FormField";
import PasswordField from "./PasswordField";
import { ArrowRightIcon, MailIcon } from "./icons";

export default function ResetPasswordForm() {
  const t = useTranslations("auth");
  const locale = useLocale();
  const [state, formAction, pending] = useActionState(resetPasswordAction.bind(null, locale), undefined);

  const err = (key: string) => (state?.errors?.[key] ? t(`errors.${state.errors[key]}`) : undefined);

  /* Confirmation après réinitialisation */
  if (state?.done) {
    return (
      <AuthShell>
        <div className="py-2 text-center" role="status">
          <AuthBadge>
            <CheckCircle2 />
          </AuthBadge>
          <h1 className={`${ui.title} mt-4`}>{t("resetDoneTitle")}</h1>
          <p className={`${ui.subtitle} leading-6`}>{t("resetDoneText")}</p>
          <Link href="/login" className={`${ui.primaryButton} mt-6`}>
            {t("submitLogin")}
            <ArrowRightIcon className="size-5" />
          </Link>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell>
      <div className="text-center">
        <AuthBadge>
          <KeyRound />
        </AuthBadge>
        <h1 className={`${ui.title} mt-4`}>{t("resetTitle")}</h1>
        <p className={`${ui.subtitle} leading-6`}>{t("resetSubtitle")}</p>
      </div>

      <form action={formAction} noValidate className="mt-5 space-y-3">
        {state?.errors?.form && (
          <p role="alert" className="rounded-2xl bg-red-50 p-3 text-sm text-red-700">
            {t(`errors.${state.errors.form}`)}
          </p>
        )}

        <FormField
          name="email"
          type="email"
          label={t("email")}
          icon={<MailIcon />}
          autoComplete="email"
          error={err("email")}
        />
        <FormField
          name="code"
          type="text"
          label={t("resetCode")}
          icon={<KeyRound className="size-5" />}
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          pattern="[0-9]{6}"
          error={err("code")}
        />

        <PasswordField name="password" label={t("newPassword")} error={err("password")} autoComplete="new-password" />
        <PasswordField
          name="confirmPassword"
          label={t("confirmNewPassword")}
          error={err("confirmPassword")}
          autoComplete="new-password"
        />

        <motion.button {...buttonMotion} type="submit" disabled={pending} className={ui.primaryButton}>
          {pending ? t("loading") : t("resetSubmit")}
          {!pending && <ArrowRightIcon className="size-5" />}
        </motion.button>
      </form>

      <p className="mt-4 text-center text-sm text-[#6f8582]">
        {t("noCode")}{" "}
        <Link href="/forgot-password" className={ui.link}>
          {t("requestNewCode")}
        </Link>
      </p>
    </AuthShell>
  );
}
