"use client";

import { useActionState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Baby, CalendarDays, CircleUserRound, Heart, Save } from "lucide-react";
import { saveBabyProfileAction } from "@/lib/actions";

type BabyProfileFormProps = {
  initialData: { name: string; nickname: string; birthDate: string; sex: string } | null;
};

export default function BabyProfileForm({ initialData }: BabyProfileFormProps) {
  const t = useTranslations("babyProfileForm");
  const locale = useLocale();
  const [state, formAction, pending] = useActionState(
    saveBabyProfileAction.bind(null, locale),
    undefined,
  );
  const error = (field: string) => {
    const key = state?.errors?.[field];
    return key ? t(`errors.${key}`) : undefined;
  };
  const nameError = error("name");
  const nicknameError = error("nickname");
  const birthDateError = error("birthDate");
  const sexError = error("sex");

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label htmlFor="baby-name" className="mb-2 block text-sm font-bold text-encre">
          {t("name")}
        </label>
        <div className="relative">
          <Baby className="absolute start-4 top-1/2 -translate-y-1/2 text-sapin/60" size={19} aria-hidden="true" />
          <input
            id="baby-name"
            name="name"
            type="text"
            autoComplete="off"
            maxLength={80}
            required
            defaultValue={initialData?.name ?? ""}
            aria-invalid={Boolean(nameError)}
            aria-describedby={nameError ? "baby-name-error" : undefined}
            className="min-h-12 w-full rounded-xl border border-sapin/15 bg-white ps-12 pe-4 text-encre outline-none transition placeholder:text-encre/40 focus:border-sapin focus:ring-4 focus:ring-sapin/10 aria-[invalid=true]:border-red-500"
            placeholder={t("namePlaceholder")}
          />
        </div>
        {nameError && <p id="baby-name-error" role="alert" className="mt-1.5 text-sm text-red-700">{nameError}</p>}
      </div>

      <div>
        <label htmlFor="baby-nickname" className="mb-2 block text-sm font-bold text-encre">
          {t("nickname")}
        </label>
        <div className="relative">
          <Heart className="absolute start-4 top-1/2 -translate-y-1/2 text-rose" size={19} aria-hidden="true" />
          <input
            id="baby-nickname"
            name="nickname"
            type="text"
            autoComplete="off"
            maxLength={80}
            defaultValue={initialData?.nickname ?? ""}
            aria-invalid={Boolean(nicknameError)}
            aria-describedby={nicknameError ? "baby-nickname-error" : undefined}
            className="min-h-12 w-full rounded-xl border border-sapin/15 bg-white ps-12 pe-4 text-encre outline-none transition placeholder:text-encre/40 focus:border-sapin focus:ring-4 focus:ring-sapin/10 aria-[invalid=true]:border-red-500"
            placeholder={t("nicknamePlaceholder")}
          />
        </div>
        {nicknameError && <p id="baby-nickname-error" role="alert" className="mt-1.5 text-sm text-red-700">{nicknameError}</p>}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="baby-birth-date" className="mb-2 block text-sm font-bold text-encre">
            {t("birthDate")}
          </label>
          <div className="relative">
            <CalendarDays className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-sapin/60" size={19} aria-hidden="true" />
            <input
              id="baby-birth-date"
              name="birthDate"
              type="date"
              required
              max={new Date().toISOString().slice(0, 10)}
              defaultValue={initialData?.birthDate ?? ""}
              aria-invalid={Boolean(birthDateError)}
              aria-describedby={birthDateError ? "baby-birth-date-error" : undefined}
              className="min-h-12 w-full rounded-xl border border-sapin/15 bg-white ps-12 pe-4 text-encre outline-none transition focus:border-sapin focus:ring-4 focus:ring-sapin/10 aria-[invalid=true]:border-red-500"
            />
          </div>
          {birthDateError && <p id="baby-birth-date-error" role="alert" className="mt-1.5 text-sm text-red-700">{birthDateError}</p>}
        </div>

        <div>
          <label htmlFor="baby-sex" className="mb-2 block text-sm font-bold text-encre">
            {t("gender")}
          </label>
          <div className="relative">
            <CircleUserRound className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-sapin/60" size={19} aria-hidden="true" />
            <select
              id="baby-sex"
              name="sex"
              required
              defaultValue={initialData?.sex === "boy" || initialData?.sex === "girl" ? initialData.sex : ""}
              aria-invalid={Boolean(sexError)}
              aria-describedby={sexError ? "baby-sex-error" : undefined}
              className="min-h-12 w-full appearance-none rounded-xl border border-sapin/15 bg-white ps-12 pe-4 text-encre outline-none transition focus:border-sapin focus:ring-4 focus:ring-sapin/10 aria-[invalid=true]:border-red-500"
            >
              <option value="" disabled>{t("selectGender")}</option>
              <option value="girl">{t("genderGirl")}</option>
              <option value="boy">{t("genderBoy")}</option>
            </select>
          </div>
          {sexError && <p id="baby-sex-error" role="alert" className="mt-1.5 text-sm text-red-700">{sexError}</p>}
        </div>
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-sapin/10 pt-5 sm:flex-row sm:justify-end">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-sapin px-6 font-bold text-white transition hover:bg-sapin-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Save size={18} aria-hidden="true" />
          {pending ? t("saving") : t("save")}
        </button>
      </div>
    </form>
  );
}
