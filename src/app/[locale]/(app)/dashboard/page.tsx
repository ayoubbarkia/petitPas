import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, Baby, CalendarDays, CircleUserRound, Pencil, Sparkles } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { computeAge } from "@/lib/age";
import { Link } from "@/i18n/navigation";
import { FEATURES } from "@/data/features";
import { APP_MODULE_HREFS } from "@/lib/app-modules";
import TypingName from "@/components/TypingName";
import { getLatinDigitLocale } from "@/lib/format";

export default async function Dashboard({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser(locale);
  const t = await getTranslations();
  const baby = user.babies[0];
  const age = baby ? computeAge(baby.birthDate) : null;
  const birthDate = baby
    ? new Intl.DateTimeFormat(getLatinDigitLocale(locale === "ar" ? "ar" : "fr"), { dateStyle: "long", timeZone: "UTC" }).format(baby.birthDate)
    : null;
  const gender = baby
    ? baby.sex === "boy"
      ? t("dashboard.genderBoy")
      : baby.sex === "girl"
        ? t("dashboard.genderGirl")
        : null
    : null;

  return (
    <main className="mx-auto max-w-7xl space-y-4 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-sapin/70">{t("dashboard.dashboardLink")}</p>
          <h1
            aria-label={`${t("dashboard.hello")} ${user.firstName}`}
            className="mt-1 font-serif text-3xl font-semibold text-sapin sm:text-4xl"
          >
            {t("dashboard.hello")} <TypingName name={user.firstName} />
          </h1>
          <p className="mt-2 text-sm text-encre/70 sm:text-base">{t("dashboard.overview")}</p>
        </div>
      </header>

      <section
        aria-labelledby="baby-profile-title"
        className="relative overflow-hidden rounded-[1.75rem] border border-sapin/10 bg-gradient-to-br from-white via-white to-aqua-soft p-5 shadow-doux sm:p-7"
      >
        <div className="pointer-events-none absolute -end-10 -top-16 size-48 rounded-full bg-ciel/40 blur-3xl" aria-hidden="true" />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center">
          <div className="flex min-w-0 flex-1 items-center gap-4">
            <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-aqua text-sapin shadow-sm sm:size-20">
              <Baby size={36} strokeWidth={1.6} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p id="baby-profile-title" className="text-sm font-semibold text-encre/60">{t("dashboard.babyProfile")}</p>
              {baby ? (
                <>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <h2 className="truncate font-serif text-2xl font-semibold text-sapin sm:text-3xl">{baby.name}</h2>
                    <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-rose/25 bg-gradient-to-r from-rose-soft to-white px-3 py-1 text-xs font-bold text-sapin shadow-sm">
                      <Sparkles size={13} className="shrink-0 text-rose" aria-hidden="true" />
                      <span className="truncate">{baby.nickname || t("dashboard.babyNickname")}</span>
                    </span>
                  </div>
                  {age && (
                    <p className="mt-1 text-sm font-medium text-encre/75">
                      {t("dashboard.babyAge", { name: baby.name, age: t(`age.${age.unit}`, { count: age.value }) })}
                    </p>
                  )}
                  <Link
                    href="/baby-profile"
                    className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-full border border-sapin/15 bg-white px-4 text-sm font-bold text-sapin transition hover:bg-aqua-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin"
                  >
                    <Pencil size={15} aria-hidden="true" />
                    {t("dashboard.editBabyProfile")}
                  </Link>
                </>
              ) : (
                <div>
                  <p className="mt-2 font-medium text-encre/75">{t("dashboard.babyEmpty")}</p>
                  <Link
                    href="/baby-profile"
                    className="mt-3 inline-flex min-h-10 items-center rounded-full bg-sapin px-4 text-sm font-bold text-white transition hover:bg-sapin-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin"
                  >
                    {t("dashboard.addBabyProfile")}
                  </Link>
                </div>
              )}
            </div>
          </div>

          {baby && (
            <dl className="grid flex-1 gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-2xl bg-white/80 p-4">
                <CalendarDays size={20} className="shrink-0 text-sapin" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold text-encre/55">{t("dashboard.birthDate")}</dt>
                  <dd className="mt-0.5 text-sm font-bold text-encre">{birthDate}</dd>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-white/80 p-4">
                <CircleUserRound size={20} className="shrink-0 text-sapin" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold text-encre/55">{t("dashboard.gender")}</dt>
                  <dd className="mt-0.5 text-sm font-bold text-encre">{gender ?? "—"}</dd>
                </div>
              </div>
            </dl>
          )}
        </div>
      </section>

      <section aria-labelledby="modules-title">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 id="modules-title" className="font-serif text-2xl font-semibold text-sapin">
              {t("dashboard.modules")}
            </h2>
            <p className="mt-1 text-sm text-encre/65">{t("dashboard.modulesDescription")}</p>
          </div>
          <Sparkles className="mb-1 shrink-0 text-rose" size={22} aria-hidden="true" />
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.Icon;
            const isAvailable = feature.key !== "advice";

            if (!isAvailable) {
              return (
                <li key={feature.key} className="sm:col-span-2 xl:col-span-3">
                  <Link
                    href={APP_MODULE_HREFS[feature.key]}
                    className="group grid h-full min-h-36 gap-4 rounded-3xl border border-sapin/15 bg-gradient-to-r from-white via-menthe-soft/50 to-aqua-soft p-5 shadow-doux transition duration-200 hover:-translate-y-1 hover:border-sapin/25 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-6 sm:p-6"
                  >
                    <span className={`grid size-14 place-items-center rounded-2xl ${feature.thumb} text-sapin sm:size-16`}>
                      <Icon size={28} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="inline-flex rounded-full bg-white/85 px-3 py-1 text-xs font-bold text-encre/70">
                        {t("dashboard.comingSoon")}
                      </span>
                      <span className="mt-2 block font-serif text-lg font-semibold text-sapin group-hover:text-sapin-dark">
                        {t(`features.${feature.key}`)}
                      </span>
                      <span className="mt-1 block text-sm leading-6 text-encre/65">{t(`featureText.${feature.key}`)}</span>
                    </span>
                    <ArrowRight
                      className="hidden text-sapin transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1 sm:block"
                      size={22}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            }

            return (
              <li key={feature.key}>
                <Link
                  href={APP_MODULE_HREFS[feature.key]}
                  className="group flex h-full min-h-44 flex-col rounded-2xl border border-sapin/10 bg-white p-5 shadow-doux transition duration-200 hover:-translate-y-1 hover:border-sapin/25 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className={`grid size-12 place-items-center rounded-2xl ${feature.thumb} text-sapin`}>
                      <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    {isAvailable ? (
                      <span className="rounded-full bg-menthe-soft px-3 py-1 text-xs font-bold text-sapin">
                        {t("dashboard.available")}
                      </span>
                    ) : (
                      <span className="rounded-full bg-ciel-soft px-3 py-1 text-xs font-bold text-encre/70">
                        {t("dashboard.comingSoon")}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-sapin group-hover:text-sapin-dark">
                    {t(`features.${feature.key}`)}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-encre/65">{t(`featureText.${feature.key}`)}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
