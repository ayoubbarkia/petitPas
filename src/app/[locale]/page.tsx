import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { use } from "react";
import Image from "next/image";
import { BellRing, ChevronDown, Languages, Linkedin, Smartphone, SlidersHorizontal } from "lucide-react";
import { Link } from "@/i18n/navigation";
import Navbar from "@/components/Navbar";
import FeatureShowcase from "@/components/FeatureShowcase";
import FloatingBlobs from "@/components/FloatingBlobs";
import TiltCard from "@/components/TiltCard";
import { AnimatedTitle, AnimatedButton } from "@/components/AnimatedTitle";
import { FEATURES } from "@/data/features";

const STEPS = ["s1", "s2", "s3"] as const;
const BENEFITS = [
  { key: "b1", Icon: SlidersHorizontal, bg: "bg-lilas-soft" },
  { key: "b2", Icon: Languages, bg: "bg-ciel-soft" },
  { key: "b3", Icon: BellRing, bg: "bg-rose-soft" },
  { key: "b4", Icon: Smartphone, bg: "bg-menthe-soft" },
] as const;
const FAQ = ["1", "2", "3"] as const;

const SECTION = "mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24";
const H2 = "font-serif text-3xl font-medium text-sapin sm:text-4xl";

export default function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations();

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />

      <main>
        {/* HERO */}
        <section className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 sm:pt-10 lg:pb-20">
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12">
            <div className="text-center lg:text-start">
              <AnimatedTitle>
                <h1 className="font-serif text-4xl font-medium leading-[1.1] text-sapin sm:text-5xl xl:text-6xl">
                  {t("hero.title")}
                </h1>
                <p className="mx-auto mt-6 max-w-xl text-base leading-8 sm:text-lg lg:mx-0">{t("hero.text")}</p>
              </AnimatedTitle>

              <div className="mt-8">
                <AnimatedButton>
                  <Link href="/register" className="bouton">{t("hero.cta")}</Link>
                </AnimatedButton>
              </div>
            </div>

            {/* Carrousel illustré des modules */}
            <div className="relative min-w-0 overflow-hidden rounded-[2rem] bg-gradient-to-b from-aqua-soft to-aqua p-5 sm:rounded-[2.5rem] sm:p-8">
              <FloatingBlobs />
              <div className="relative">
                <FeatureShowcase />
              </div>
            </div>
          </div>
        </section>

        {/* FONCTIONNALITÉS */}
        <section id="features" className={SECTION}>
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className={H2}>{t("home.featuresTitle")}</h2>
            <p className="mt-4 text-base leading-8 sm:text-lg">{t("home.featuresText")}</p>
          </div>

          <ul className="grid gap-5 [perspective:1000px] sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => f.key === "advice" ? (
              <TiltCard
                key={f.key}
                itemClassName="sm:col-span-2 lg:col-span-3"
                className={`${f.thumb} rounded-[2rem] p-5 sm:p-7`}
              >
                <div className="grid h-full items-center gap-5 sm:grid-cols-[minmax(12rem,0.8fr)_minmax(0,1.2fr)] sm:gap-8">
                  <div className="relative min-h-40 overflow-hidden rounded-[1.5rem] bg-white/45 sm:h-full sm:min-h-52">
                    <Image
                      src={f.image}
                      alt={t(`features.${f.key}`)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 36vw"
                      className="module-image-float object-contain p-4"
                    />
                  </div>
                  <div className="py-2">
                    <span className="inline-flex rounded-full bg-white/85 px-3 py-1 text-xs font-bold text-sapin">
                      {t("home.featureComingSoon")}
                    </span>
                    <span className="mt-4 flex size-12 items-center justify-center rounded-2xl bg-white/80 text-sapin" aria-hidden="true">
                      <f.Icon size={25} strokeWidth={1.75} />
                    </span>
                    <h3 className="mt-4 font-serif text-xl font-medium text-sapin sm:text-2xl">{t(`features.${f.key}`)}</h3>
                    <p className="mt-2 max-w-2xl text-base leading-7">{t(`featureText.${f.key}`)}</p>
                  </div>
                </div>
              </TiltCard>
            ) : (
              <TiltCard key={f.key} className={`${f.thumb} rounded-[2rem] p-7`}>
                <div className="relative -mx-7 -mt-7 mb-5 h-44 overflow-hidden rounded-t-[2rem] bg-white/35 sm:h-52">
                  <Image
                    src={f.image}
                    alt={t(`features.${f.key}`)}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="module-image-float object-contain p-3"
                  />
                </div>
                <span className="flex size-12 items-center justify-center rounded-2xl bg-white/80 text-sapin" aria-hidden="true">
                  <f.Icon size={25} strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 font-serif text-xl font-medium text-sapin sm:text-2xl">{t(`features.${f.key}`)}</h3>
                <p className="mt-2 text-base leading-7">{t(`featureText.${f.key}`)}</p>
              </TiltCard>
            ))}
          </ul>
        </section>

        {/* COMMENT ÇA MARCHE */}
        <section id="how" className={SECTION}>
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className={H2}>{t("home.how.title")}</h2>
            <p className="mt-4 text-base leading-8 sm:text-lg">{t("home.how.text")}</p>
          </div>

          <ol className="mx-auto max-w-md md:grid md:max-w-none md:grid-cols-3">
            {STEPS.map((s, n) => (
              <li
                key={s}
                className="relative flex gap-5 pb-10 before:absolute before:start-[1.4375rem] before:top-12 before:bottom-0 before:w-0.5 before:bg-sapin/25 last:pb-0 last:before:hidden md:flex-col md:items-center md:px-4 md:pb-0 md:text-center md:before:start-1/2 md:before:top-6 md:before:bottom-auto md:before:h-0.5 md:before:w-full"
              >
                <span
                  className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full bg-sapin font-serif text-xl text-white ring-8 ring-creme"
                  aria-hidden="true"
                >
                  {n + 1}
                </span>
                <div>
                  <h3 className="font-serif text-xl font-medium text-sapin sm:text-2xl">{t(`home.how.${s}.title`)}</h3>
                  <p className="mt-2 text-base leading-7">{t(`home.how.${s}.text`)}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* AVANTAGES */}
        <section id="benefits" className="scroll-mt-24 px-4 sm:px-6">
          <div className="mx-auto max-w-7xl rounded-[2rem] bg-aqua-soft px-5 py-14 sm:rounded-[2.5rem] sm:px-12 sm:py-20">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className={H2}>{t("home.benefits.title")}</h2>
              <p className="mt-4 text-base leading-8 sm:text-lg">{t("home.benefits.text")}</p>
            </div>

            <ul className="grid gap-5 [perspective:1000px] sm:grid-cols-2">
              {BENEFITS.map((b) => (
                <TiltCard key={b.key} className="flex gap-5 rounded-[1.75rem] bg-white p-6 shadow-doux">
                  <span className={`${b.bg} flex size-14 shrink-0 items-center justify-center rounded-2xl text-sapin`} aria-hidden="true">
                    <b.Icon size={28} strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-sapin">{t(`home.benefits.${b.key}.title`)}</h3>
                    <p className="mt-1 text-base leading-7">{t(`home.benefits.${b.key}.text`)}</p>
                  </div>
                </TiltCard>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className={`${SECTION} max-w-3xl`}>
          <h2 className={`${H2} mb-10 text-center`}>{t("home.faq.title")}</h2>
          <div className="space-y-3">
            {FAQ.map((n) => (
              <details key={n} className="group rounded-2xl bg-white shadow-doux open:bg-white">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-3 text-lg font-semibold text-sapin [&::-webkit-details-marker]:hidden">
                  {t(`home.faq.q${n}`)}
                  <ChevronDown className="shrink-0 transition group-open:rotate-180" size={22} aria-hidden="true" />
                </summary>
                <p className="px-5 pb-5 text-base leading-7">{t(`home.faq.a${n}`)}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="px-4 pb-16 sm:px-6 sm:pb-24">
          <div className="mx-auto max-w-5xl rounded-[2rem] bg-sapin px-6 py-14 text-center text-white sm:rounded-[2.5rem] sm:px-16">
            <h2 className="font-serif text-3xl font-medium sm:text-4xl">{t("home.ctaTitle")}</h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-8 text-white/90 sm:text-lg">{t("home.ctaText")}</p>
            <AnimatedButton>
              <Link href="/register" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-white px-8 font-semibold text-sapin hover:bg-aqua-soft">
                {t("hero.cta")}
              </Link>
            </AnimatedButton>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-sapin/15 bg-white/50 px-4 py-12 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-serif text-2xl font-semibold text-sapin">{t("brand.name")}</p>
            <p className="mt-3 max-w-sm text-base leading-7">{t("footer.about")}</p>
          </div>
          <nav aria-label={t("footer.explore")}>
            <p className="font-semibold text-sapin">{t("footer.explore")}</p>
            <ul className="mt-3 space-y-2 text-base">
              <li><Link href="/#features">{t("nav.features")}</Link></li>
              <li><Link href="/#how">{t("nav.how")}</Link></li>
              <li><Link href="/#faq">{t("nav.faq")}</Link></li>
            </ul>
          </nav>
          <nav aria-label={t("footer.account")}>
            <p className="font-semibold text-sapin">{t("footer.account")}</p>
            <ul className="mt-3 space-y-2 text-base">
              <li><Link href="/login">{t("nav.login")}</Link></li>
              <li><Link href="/register">{t("nav.register")}</Link></li>
            </ul>
          </nav>
        </div>
        <div className="mx-auto mt-10 max-w-7xl border-t border-sapin/15 pt-6 text-sm">
          <p>{t("footer.disclaimer")}</p>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {t("brand.name")} — {t("brand.tagline")}</p>
            <p className="inline-flex w-fit max-w-full items-center gap-1.5 whitespace-nowrap rounded-full border border-sapin/10 bg-menthe-soft/60 px-2.5 py-1.5 text-[10px] text-encre/70 sm:gap-2 sm:px-3 sm:text-xs">
              <span>Designed &amp; Developed with</span>
              <span className="text-sm leading-none text-rose" aria-hidden="true">♥</span>
              <span>by</span>
              <a
                href="https://www.linkedin.com/in/ayoub-barkia/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ayoub Barkia on LinkedIn (opens in a new tab)"
                className="inline-flex items-center gap-1 font-bold text-sapin underline-offset-4 transition-colors hover:text-sapin-dark hover:underline focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin"
              >
                Ayoub Barkia
                <Linkedin size={13} aria-hidden="true" />
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}