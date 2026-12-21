import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { FEATURES } from "@/data/features";
import { Baby } from "lucide-react";
import ClothingGuide from "@/components/ClothingGuide";
import VaccinationGuide from "@/components/VaccinationGuide";
import FeedingGuide from "@/components/FeedingGuide";
import BreastfeedingGuide from "@/components/BreastfeedingGuide";
import SleepGuide from "@/components/SleepGuide";
import { requireUser } from "@/lib/auth";
import { computeAge } from "@/lib/age";

export default async function ModulePlaceholder({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; module: string }>;
  searchParams: Promise<{ view?: string; step?: string }>;
}) {
  const { locale, module } = await params;
  setRequestLocale(locale);

  if (module === "clothing") return <ClothingGuide />;
  if (module === "sleep") return <SleepGuide locale={locale === "ar" ? "ar" : "fr"} />;
  if (module === "breastfeeding") {
    const { view, step } = await searchParams;
    return (
      <BreastfeedingGuide
        locale={locale === "ar" ? "ar" : "fr"}
        initialView={view}
        initialBottleStep={step}
      />
    );
  }
  if (module === "feeding") {
    const user = await requireUser(locale);
    const baby = user.babies[0] ?? null;
    const age = baby ? computeAge(baby.birthDate) : null;
    const t = await getTranslations();

    return (
      <FeedingGuide
        locale={locale === "ar" ? "ar" : "fr"}
        babyName={baby?.name ?? null}
        ageMonths={age?.totalMonths ?? null}
        ageLabel={age ? t(`age.${age.unit}`, { count: age.value }) : null}
      />
    );
  }
  if (module === "vaccines") {
    const user = await requireUser(locale);
    const baby = user.babies[0] ?? null;
    const age = baby ? computeAge(baby.birthDate) : null;
    const t = await getTranslations();

    return (
      <VaccinationGuide
        locale={locale === "ar" ? "ar" : "fr"}
        babyName={baby?.name ?? null}
        birthDate={baby?.birthDate ?? null}
        ageMonths={age?.totalMonths ?? null}
        ageDays={age?.totalDays ?? null}
        ageLabel={age ? t(`age.${age.unit}`, { count: age.value }) : null}
      />
    );
  }

  const feature = FEATURES.find((item) => item.key === module);
  if (!feature) notFound();

  const t = await getTranslations();
  const Icon = feature.Icon;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Link href="/dashboard" className="text-sm font-semibold text-sapin underline underline-offset-4">
        ← {t("common.back")}
      </Link>

      <main className="mt-6 grid min-h-[min(34rem,70vh)] place-items-center overflow-hidden rounded-[1.75rem] border border-sapin/10 bg-gradient-to-br from-white via-white to-aqua-soft p-6 text-center shadow-doux sm:p-10">
        <div className="max-w-lg">
          <div className={`mx-auto grid size-20 place-items-center rounded-3xl ${feature.thumb} text-sapin`}>
            <Icon size={38} strokeWidth={1.6} aria-hidden="true" />
          </div>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-sapin/70">
            {t("dashboard.comingSoon")}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-sapin">
            {t(`features.${feature.key}`)}
          </h1>
          <p className="mt-3 leading-7 text-encre/70">
            {t("dashboard.moduleComingSoon")}
          </p>
          <Baby className="mx-auto mt-8 text-sapin/35" size={24} aria-hidden="true" />
        </div>
      </main>
    </div>
  );
}
