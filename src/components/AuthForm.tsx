"use client";

import { useActionState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";
import { registerAction, loginAction } from "@/lib/actions";

import { babyFont, buttonMotion, fadeUp, ui } from "../lib/auth-theme";
import { Backdrop } from "./Decor";
import { HeroPanel, TeddyMascot } from "./Brand";
import AuthTabs from "./AuthTabs";
import FormField from "./FormField";
import PasswordField from "./PasswordField";
import SocialButtons, { type SocialProvider } from "./SocialButtons";
import { ArrowRightIcon, HeartIcon, MailIcon, UserIcon } from "./icons";

type Errors = Record<string, string | undefined>;

export default function AuthForm({
  mode,
  onSocialSignIn,
}: {
  mode: "register" | "login";
  /** If absent, the "or" divider and social buttons are not rendered. */
  onSocialSignIn?: (provider: SocialProvider) => void;
}) {
  const t = useTranslations("auth");
  const locale = useLocale();
  const isRegister = mode === "register";

  const action = isRegister ? registerAction : loginAction;

  const [state, formAction, pending] = useActionState(
    action.bind(null, locale),
    undefined
  );

  const errors = (state?.errors ?? {}) as Errors;
  const err = (key: string) =>
    errors[key] ? t(`errors.${errors[key]}`) : undefined;

  return (
    <div className={`${babyFont.variable} ${ui.page}`}>
      <div className={ui.frame}>
        <Backdrop />
        <div className={ui.grid}>
          {/* WEB: illustration on the left */}
          <HeroPanel className="hidden lg:flex" />

          {/* MOBILE: mascot above · WEB: card on the right.
              CHANGÉ : plus aucun padding en haut sur mobile, padding vertical réduit sur web. */}
          <section className="relative flex flex-col items-center justify-start px-4 pb-4 pt-0 lg:justify-center lg:px-10 lg:py-6">
            <TeddyMascot className="lg:hidden" />

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.15}
              className={ui.card}
            >
              <div>
                <AuthTabs mode={mode} />
                <div className="mt-4 text-center">
                  <h1 className={ui.title}>
                    {t(isRegister ? "registerTitle" : "loginTitle")}{" "}
                    <HeartIcon className="inline size-7 align-[-3px] text-[#1db3ae]" />
                  </h1>
                  <p className={ui.subtitle}>
                    {t(isRegister ? "registerSubtitle" : "loginSubtitle")}
                  </p>
                </div>

                <form
                  action={formAction}
                  noValidate
                  className="mt-4 space-y-3"
                >
                  {errors.form && (
                    <p
                      role="alert"
                      className="rounded-2xl bg-red-50 p-3 text-sm text-red-700"
                    >
                      {t(`errors.${errors.form}`)}
                    </p>
                  )}

                  {isRegister && (
                    <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
                      <FormField
                        name="lastName"
                        label={t("lastName")}
                        icon={<UserIcon />}
                        autoComplete="family-name"
                        error={err("lastName")}
                      />
                      <FormField
                        name="firstName"
                        label={t("firstName")}
                        icon={<UserIcon />}
                        autoComplete="given-name"
                        error={err("firstName")}
                      />
                    </div>
                  )}

                  <FormField
                    name="email"
                    type="email"
                    label={t("email")}
                    icon={<MailIcon />}
                    autoComplete="email"
                    error={err("email")}
                  />

                  <PasswordField
                    name="password"
                    label={t("password")}
                    error={err("password")}
                    autoComplete={isRegister ? "new-password" : "current-password"}
                  />

                  {isRegister && (
                    <PasswordField
                      name="confirmPassword"
                      label={t("confirmPassword")}
                      error={err("confirmPassword")}
                      autoComplete="new-password"
                    />
                  )}

                  {!isRegister && (
                    <div className="flex items-center justify-between gap-3 px-1 text-sm">
                      <label className="flex items-center gap-2 font-semibold text-[#393b46]">
                        <input
                          type="checkbox"
                          name="remember"
                          className="size-5 rounded-md accent-[#1db3ae]"
                        />
                        {t("remember")}
                      </label>

                      <Link href="/forgot-password" className={ui.link}>
                        {t("forgot")}
                      </Link>
                    </div>
                  )}

                  <motion.button
                    {...buttonMotion}
                    type="submit"
                    disabled={pending}
                    className={ui.primaryButton}
                  >
                    {pending
                      ? t("loading")
                      : t(isRegister ? "submitRegister" : "submitLogin")}
                    {!pending && <ArrowRightIcon className="size-5" />}
                  </motion.button>
                </form>

                {onSocialSignIn && (
                  <div className="mt-4">
                    <SocialButtons onSelect={onSocialSignIn} />
                  </div>
                )}

                <p className="mt-4 text-center text-sm text-[#6f8582]">
                  {t(isRegister ? "haveAccount" : "noAccount")}{" "}
                  <Link
                    href={isRegister ? "/login" : "/register"}
                    className={ui.link}
                  >
                    {t(isRegister ? "submitLogin" : "submitRegister")} ›
                  </Link>
                </p>
              </div>
            </motion.div>
          </section>
        </div>
      </div>
    </div>
  );
}