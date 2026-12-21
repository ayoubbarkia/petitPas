"use client";

import { useActionState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, KeyRound, MailCheck } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { forgotPasswordAction } from "@/lib/password-actions";
import { buttonMotion, ui } from "../lib/auth-theme";
import AuthShell, { AuthBadge } from "./AuthShell";
import FormField from "./FormField";
import { ArrowRightIcon, MailIcon } from "./icons";

export default function ForgotPasswordForm() {
  const t = useTranslations("auth");
  const locale = useLocale();
  const [state, formAction, pending] = useActionState(forgotPasswordAction.bind(null, locale), undefined);

  const emailError = state?.errors?.email ? t(`errors.${state.errors.email}`) : undefined;

  /* Étape 2 : confirmation d'envoi */
  if (state?.sent) {
    return (
      <AuthShell>
        <div className="py-2 text-center" role="status">
          <AuthBadge>
            <MailCheck />
          </AuthBadge>
          <h1 className={`${ui.title} mt-4`}>{t("forgotSentTitle")}</h1>
          <p className={`${ui.subtitle} leading-6`}>{t("forgotSentText")}</p>
          <p className="mt-3 text-sm text-[#6f8582]">{t("forgotSentHint")}</p>
          <Link href="/reset-password" className={`${ui.primaryButton} mt-6`}>
            {t("forgotContinue")}
            <ArrowRight className="size-5 rtl:-scale-x-100" aria-hidden="true" />
          </Link>
          <Link href="/login" className={`${ui.link} mt-4 inline-flex`}>
            {t("backToLogin")}
          </Link>
        </div>
      </AuthShell>
    );
  }

  /* Étape 1 : saisie de l'e-mail */
  return (
    <AuthShell>
      <div className="text-center">
        <AuthBadge>
          <KeyRound />
        </AuthBadge>
        <h1 className={`${ui.title} mt-4`}>{t("forgotTitle")}</h1>
        <p className={`${ui.subtitle} leading-6`}>{t("forgotSubtitle")}</p>
      </div>

      <form action={formAction} noValidate className="mt-5 space-y-3">
        <FormField
          name="email"
          type="email"
          label={t("email")}
          icon={<MailIcon />}
          autoComplete="email"
          error={emailError}
        />

        <motion.button {...buttonMotion} type="submit" disabled={pending} className={ui.primaryButton}>
          {pending ? t("loading") : t("forgotSubmit")}
          {!pending && <ArrowRightIcon className="size-5" />}
        </motion.button>
      </form>

      <p className="mt-4 text-center text-sm">
        <Link href="/login" className={`${ui.link} inline-flex items-center gap-1.5`}>
          <ArrowLeft className="size-4 rtl:-scale-x-100" aria-hidden="true" />
          {t("backToLogin")}
        </Link>
      </p>
    </AuthShell>
  );
}
