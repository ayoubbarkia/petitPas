"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Baby,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock3,
  Hand,
  Heart,
  Milk,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import {
  BREASTFEEDING_GUIDE,
  type BreastfeedingLocale,
} from "@/data/breastfeeding-guide";

type View = "home" | "maternal-info" | "positions" | "bottle";

type BreastfeedingGuideProps = {
  locale: BreastfeedingLocale;
  initialView?: string;
  initialBottleStep?: string;
};

const SECTION_ICONS = {
  baby: Baby,
  heart: Heart,
  check: Check,
  clock: Clock3,
  pump: Hand,
  milk: Milk,
  hands: Hand,
  help: CircleHelp,
};

const COMFORT_IMAGES = [
  "/images/breastfeeding/pillow-tip.jpg",
  "/images/breastfeeding/baby-latch.jpg",
  "/images/breastfeeding/relaxed-mother-tip.jpg",
  "/images/breastfeeding/water-glass-tip.jpg",
];

const BOTTLE_PROCEDURE_IMAGES = [
  "/images/breastfeeding/bottle-handwashing.jpg",
  "/images/breastfeeding/bottle-position.jpg",
  "/images/breastfeeding/bottle-temperature.jpg",
];

function isView(value: string | undefined): value is View {
  return value === "home" || value === "maternal-info" || value === "positions" || value === "bottle";
}

export default function BreastfeedingGuide({
  locale,
  initialView,
  initialBottleStep,
}: BreastfeedingGuideProps) {
  const content = BREASTFEEDING_GUIDE[locale];
  const startingView = isView(initialView) ? initialView : "home";
  const parsedBottleStep = Number(initialBottleStep);
  const [view, setView] = useState<View>(startingView);
  const [bottleStep, setBottleStep] = useState(
    startingView === "bottle" && Number.isInteger(parsedBottleStep)
      ? Math.min(BREASTFEEDING_GUIDE[locale].bottle.moduleTitles.length - 1, Math.max(0, parsedBottleStep))
      : 0,
  );
  const [openInfoIndex, setOpenInfoIndex] = useState<number | null>(0);
  const isBottle = view === "bottle";
  const bottleSteps = content.bottle.moduleTitles;
  const currentTitle =
    view === "maternal-info"
      ? content.maternalInfo.title
      : view === "positions"
        ? content.positions.title
        : view === "bottle"
          ? content.bottle.title
          : content.navigation.module;

  function goTo(nextView: View) {
    updateGuideUrl(nextView, 0);
    setView(nextView);
    setBottleStep(0);
  }

  function changeBottleStep(nextStep: number) {
    const step = Math.min(bottleSteps.length - 1, Math.max(0, nextStep));
    updateGuideUrl("bottle", step);
    setBottleStep(step);
  }

  function updateGuideUrl(nextView: View, nextStep: number) {
    const params = new URLSearchParams(window.location.search);
    if (nextView === "home") {
      params.delete("view");
    } else {
      params.set("view", nextView);
    }

    if (nextView === "bottle" && nextStep > 0) {
      params.set("step", String(nextStep));
    } else {
      params.delete("step");
    }

    const query = params.toString();
    const url = `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`;
    window.history.replaceState(window.history.state, "", url);
  }

  function renderNumberedList(items: string[], label: string) {
    return (
      <ol aria-label={label} className="space-y-3">
        {items.map((item, index) => (
          <li key={item} className="flex items-start gap-3 rounded-2xl bg-creme/70 p-3.5 sm:p-4">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-sm font-extrabold text-sapin shadow-sm">
              {index + 1}
            </span>
            <span className="pt-1 text-sm leading-6 text-encre/80">{item}</span>
          </li>
        ))}
      </ol>
    );
  }

  function renderAfterFeed() {
    const afterFeed = content.afterFeed;

    return (
      <section aria-labelledby="after-feed-title" className="space-y-5 rounded-3xl border border-sapin/10 bg-white p-5 shadow-doux sm:p-7">
        <header className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-sapin/70">{afterFeed.stepLabel}</p>
          <h2 id="after-feed-title" className="mt-1 font-serif text-2xl font-semibold text-sapin sm:text-3xl">
            {afterFeed.title}
          </h2>
          <p className="mt-2 text-sm leading-6 text-encre/70">{afterFeed.intro}</p>
        </header>

        <ol className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {afterFeed.steps.map((step, index) => (
            <li key={step.title} className="overflow-hidden rounded-2xl border border-sapin/10 bg-creme/35">
              <div className="relative h-40 bg-white/80">
                <Image
                  src={step.image}
                  alt={step.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-contain p-2"
                />
              </div>
              <div className="p-4">
                <h3 className="flex items-start gap-2 font-semibold text-sapin">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-xs font-extrabold shadow-sm">
                    {index + 1}
                  </span>
                  <span className="pt-0.5">{step.title}</span>
                </h3>
                <p className="mt-2 text-sm leading-6 text-encre/75">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <section aria-labelledby="after-feed-warning-title" className="space-y-4 rounded-2xl border border-rose/25 bg-rose-soft/40 p-4 sm:p-5">
          <header>
            <h3 id="after-feed-warning-title" className="flex items-center gap-2 font-serif text-lg font-semibold text-sapin">
              <ShieldAlert className="shrink-0 text-rose" size={21} aria-hidden="true" />
              {afterFeed.warningTitle}
            </h3>
            <p className="mt-2 text-sm leading-6 text-encre/75">{afterFeed.warningIntro}</p>
          </header>
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
              {afterFeed.warningSigns.map((sign) => (
                <li key={sign.title} className="overflow-hidden rounded-xl border border-rose/20 bg-white/90">
                  <div className="relative h-32 bg-white">
                    <Image
                      src={sign.image}
                      alt={sign.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 20vw"
                      className="object-contain p-2"
                    />
                  </div>
                  <div className="p-3">
                    <h4 className="flex items-start gap-1.5 text-sm font-bold leading-5 text-sapin">
                      <ShieldAlert className="mt-0.5 shrink-0 text-rose" size={15} aria-hidden="true" />
                      <span>{sign.title}</span>
                    </h4>
                    <p className="mt-1 text-xs leading-5 text-encre/75">{sign.text}</p>
                  </div>
                </li>
              ))}
          </ul>
          <aside className="flex items-start gap-3 rounded-2xl border border-rose/30 bg-white p-4 sm:p-5">
            <Image
              src="/images/breastfeeding/after-feed-alert.jpg"
              alt=""
              width={64}
              height={64}
              className="size-14 shrink-0 object-contain"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-bold text-sapin">{afterFeed.emergencyTitle}</h3>
              <p className="mt-1 text-sm leading-6 text-encre/75">{afterFeed.emergencyText}</p>
            </div>
          </aside>
        </section>
      </section>
    );
  }

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <nav aria-label={content.navigation.module} className="flex flex-wrap items-center gap-2 text-sm text-encre/60">
        <Link href="/dashboard" className="font-semibold underline-offset-4 hover:text-sapin hover:underline">
          {content.navigation.dashboard}
        </Link>
        <ChevronRight className="size-4 rtl:rotate-180" aria-hidden="true" />
        {view === "home" ? (
          <span aria-current="page" className="font-bold text-sapin">{content.navigation.module}</span>
        ) : (
          <>
            <button type="button" onClick={() => goTo("home")} className="font-semibold underline-offset-4 hover:text-sapin hover:underline">
              {content.navigation.module}
            </button>
            <ChevronRight className="size-4 rtl:rotate-180" aria-hidden="true" />
            <span aria-current="page" className="font-bold text-sapin">{currentTitle}</span>
          </>
        )}
      </nav>

      <header className="relative isolate overflow-hidden rounded-[1.75rem] border border-sapin/10 bg-gradient-to-br from-white via-white to-rose-soft/60 p-5 shadow-doux sm:p-8">
        <div className="relative z-10 max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-sapin">
            <Sparkles size={14} aria-hidden="true" />
            {content.navigation.module}
          </p>
          <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-sapin sm:text-4xl">
            {view === "home" ? content.home.title : currentTitle}
          </h1>
          <p className="mt-3 max-w-2xl leading-7 text-encre/75">
            {view === "home"
              ? content.home.subtitle
              : view === "maternal-info"
                ? content.maternalInfo.subtitle
                : view === "positions"
                  ? content.positions.subtitle
                  : content.bottle.subtitle}
          </p>
          {view !== "home" && (
            <button
              type="button"
              onClick={() => goTo("home")}
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-sapin/15 bg-white px-4 text-sm font-bold text-sapin transition hover:bg-aqua-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin"
            >
              <ChevronLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
              {content.navigation.overview}
            </button>
          )}
        </div>
        <div className="pointer-events-none absolute -end-10 -top-14 -z-10 size-56 rounded-full bg-rose-soft/60 blur-3xl sm:size-72" aria-hidden="true" />
        {view === "home" && (
          <Image
            src="/images/modules/allaitement.png"
            alt=""
            width={280}
            height={294}
            priority
            sizes="(min-width: 1024px) 280px, 190px"
            className="pointer-events-none absolute bottom-0 end-3 hidden h-50 w-52 object-contain sm:block lg:end-10 lg:h-60 lg:w-60"
          />
        )}
      </header>

      {view === "home" && (
        <section aria-label={content.navigation.module} className="grid gap-5 lg:grid-cols-2">
          <article className="overflow-hidden rounded-[1.5rem] border border-sapin/10 bg-white shadow-doux">
            <div className="grid sm:grid-cols-[minmax(0,1fr)_13rem]">
              <div className="p-5 sm:p-6">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-rose-soft text-sapin">
                  <Heart size={25} aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-serif text-2xl font-semibold text-sapin">{content.home.maternalTitle}</h2>
                <p className="mt-2 leading-6 text-encre/70">{content.home.maternalDescription}</p>
                <div className="mt-5 grid gap-2">
                  <button
                    type="button"
                    onClick={() => goTo("maternal-info")}
                    className="flex min-h-12 items-center justify-between gap-3 rounded-xl bg-rose-soft/70 px-4 text-start text-sm font-bold text-sapin transition hover:bg-rose-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-sapin"
                  >
                    <span>{content.home.infoLink}</span>
                    <ChevronRight className="size-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo("positions")}
                    className="flex min-h-12 items-center justify-between gap-3 rounded-xl bg-lilas-soft/70 px-4 text-start text-sm font-bold text-sapin transition hover:bg-lilas-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-sapin"
                  >
                    <span>{content.home.positionsLink}</span>
                    <ChevronRight className="size-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </div>
              </div>
              <div className="relative hidden min-h-64 bg-rose-soft/40 sm:block">
                <Image
                  src="/images/breastfeeding/mother-breastfeeding.jpg"
                  alt=""
                  fill
                  priority
                  sizes="208px"
                  className="object-contain p-3"
                />
              </div>
            </div>
          </article>

          <article className="overflow-hidden rounded-[1.5rem] border border-sapin/10 bg-white shadow-doux">
            <div className="grid sm:grid-cols-[minmax(0,1fr)_13rem]">
              <div className="p-5 sm:p-6">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-aqua-soft text-sapin">
                  <Baby size={25} aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-serif text-2xl font-semibold text-sapin">{content.home.artificialTitle}</h2>
                <p className="mt-2 leading-6 text-encre/70">{content.home.artificialDescription}</p>
                <button
                  type="button"
                  onClick={() => goTo("bottle")}
                  className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-sapin px-5 text-sm font-bold text-white transition hover:bg-sapin-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin"
                >
                  {content.home.discover}
                  <ChevronRight className="size-4 rtl:rotate-180" aria-hidden="true" />
                </button>
              </div>
              <div className="relative hidden min-h-64 bg-aqua-soft/50 sm:block">
                <Image
                  src="/images/breastfeeding/bottle-feeding.jpg"
                  alt=""
                  fill
                  sizes="208px"
                  className="object-contain p-3"
                />
              </div>
            </div>
          </article>
        </section>
      )}

      {view === "maternal-info" && (
        <section aria-labelledby="maternal-info-title" className="space-y-4">
          <h2 id="maternal-info-title" className="sr-only">{content.maternalInfo.title}</h2>
          <div className="space-y-3">
            {content.maternalInfo.sections.map((section, index) => {
              const Icon = SECTION_ICONS[section.icon];
              return (
                <details
                  key={section.title}
                  open={openInfoIndex === index}
                  className="group rounded-2xl border border-sapin/10 bg-white shadow-doux"
                >
                  <summary
                    onClick={(event) => {
                      event.preventDefault();
                      setOpenInfoIndex((current) => current === index ? null : index);
                    }}
                    className="flex min-h-16 cursor-pointer list-none items-center gap-3 p-4 marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-sapin sm:p-5"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-menthe-soft text-sapin">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="flex-1 font-serif text-lg font-semibold text-sapin">{section.title}</span>
                    <ChevronDown className="size-5 shrink-0 text-sapin transition group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <div className="grid grid-cols-[minmax(0,1fr)_6.5rem] items-start gap-3 border-t border-sapin/10 px-4 pb-5 pt-4 sm:grid-cols-[minmax(0,1fr)_12rem] sm:gap-5 sm:px-5">
                    <div className="min-w-0 space-y-4">
                      {section.groups?.map((group) => (
                        <div key={group.title}>
                          <h3 className="font-bold text-sapin">{group.title}</h3>
                          <ul className="mt-2 space-y-2.5">
                            {group.items.map((item) => (
                              <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-encre/75">
                                <Check className="mt-1 shrink-0 text-sapin" size={16} aria-hidden="true" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      {section.items && (
                        <ul className="space-y-2.5">
                          {section.items.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-encre/75">
                              <Check className="mt-1 shrink-0 text-sapin" size={16} aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {section.rows && (
                        <div className="overflow-hidden rounded-xl border border-sapin/10">
                          <dl className="divide-y divide-sapin/10">
                            {section.rows.map((row) => (
                              <div key={row.label} className="grid gap-1 bg-creme/50 p-3 sm:grid-cols-[1.1fr_0.9fr] sm:gap-4">
                                <dt className="text-sm font-semibold text-encre/75">{row.label}</dt>
                                <dd className="text-sm font-bold text-sapin">{row.value}</dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      )}
                      {section.warning && (
                        <p className="flex items-start gap-2 rounded-xl border border-rose/20 bg-rose-soft/60 p-3 text-sm font-semibold leading-6 text-encre/80">
                          <ShieldAlert className="mt-0.5 size-5 shrink-0 text-rose" aria-hidden="true" />
                          <span>{section.warning}</span>
                        </p>
                      )}
                    </div>
                    <div className="sticky top-24">
                      <div className="relative h-28 overflow-hidden rounded-xl bg-creme/45 sm:h-40">
                        <Image
                          src={section.image}
                          alt={section.imageAlt}
                          fill
                          sizes="(min-width: 640px) 192px, 104px"
                          className="object-contain p-1 sm:p-2"
                        />
                      </div>
                    </div>
                  </div>
                </details>
              );
            })}
          </div>
          <p className="rounded-2xl border border-sapin/10 bg-menthe-soft/50 px-5 py-4 text-sm leading-6 text-encre/75">
            {content.maternalInfo.closingNote}
          </p>
          {renderAfterFeed()}
        </section>
      )}

      {view === "positions" && (
        <div className="space-y-6">
          <section aria-label={content.positions.title} className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {content.positions.positions.map((position, index) => (
              <article key={position.title} className="overflow-hidden rounded-2xl border border-sapin/10 bg-white shadow-doux">
                <div className={`relative h-52 ${index % 2 === 0 ? "bg-rose-soft/45" : "bg-lilas-soft/45"}`}>
                  <Image
                    src={position.image}
                    alt={position.imageAlt}
                    fill
                    sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
                    className="object-contain p-3"
                  />
                </div>
                <div className="p-5">
                  <h2 className="font-serif text-xl font-semibold text-sapin">
                    <span className="me-2 inline-grid size-7 place-items-center rounded-full bg-white text-sm font-extrabold text-sapin shadow-sm">{index + 1}</span>
                    {position.title}
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {position.advice.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-encre/75">
                        <Check className="mt-1 shrink-0 text-sapin" size={16} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </section>
          <div className="grid gap-5 lg:grid-cols-2">
            <section aria-labelledby="latch-points-title" className="rounded-2xl border border-sapin/10 bg-white p-5 shadow-doux sm:p-6">
              <h2 id="latch-points-title" className="flex items-center gap-2 font-serif text-xl font-semibold text-sapin">
                <Heart size={21} aria-hidden="true" />
                {content.positions.keyPointsTitle}
              </h2>
              <ul className="mt-4 space-y-3">
                {content.positions.keyPoints.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-encre/75">
                    <Check className="mt-1 shrink-0 text-rose" size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="comfort-title" className="rounded-2xl border border-sapin/10 bg-aqua-soft/50 p-5 shadow-doux sm:p-6">
              <h2 id="comfort-title" className="flex items-center gap-2 font-serif text-xl font-semibold text-sapin">
                <Sparkles size={21} aria-hidden="true" />
                {content.positions.comfortTitle}
              </h2>
              <ul className="mt-4 space-y-3">
                {content.positions.comfortTips.map((item, index) => (
                  <li key={item} className="flex items-center gap-3 text-sm leading-6 text-encre/75">
                    <Image
                      src={COMFORT_IMAGES[index]}
                      alt=""
                      width={44}
                      height={44}
                      className="size-11 shrink-0 rounded-lg bg-white object-contain p-1"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
          <p className="rounded-2xl border border-rose/20 bg-rose-soft/50 px-5 py-4 text-center font-serif text-lg font-semibold text-sapin">
            {content.positions.closingNote}
          </p>
        </div>
      )}

      {isBottle && (
        <section aria-labelledby="bottle-content-title" className="space-y-5">
          <h2 id="bottle-content-title" className="sr-only">{content.bottle.title}</h2>
          <div className="rounded-2xl border border-sapin/10 bg-white p-4 shadow-doux sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-bold text-sapin">
                {content.bottle.stepLabel} {bottleStep + 1} {locale === "fr" ? "sur" : "من"} {bottleSteps.length}
              </p>
              <p className="text-xs font-semibold text-encre/60">
                {content.navigation.sectionProgress
                  .replace("{current}", String(bottleStep + 1))
                  .replace("{total}", String(bottleSteps.length))}
              </p>
            </div>
            <div
              className="mt-3 h-2 overflow-hidden rounded-full bg-creme"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={bottleSteps.length}
              aria-valuenow={bottleStep + 1}
              aria-label={content.navigation.sectionProgress
                .replace("{current}", String(bottleStep + 1))
                .replace("{total}", String(bottleSteps.length))}
            >
              <div
                className="h-full rounded-full bg-sapin transition-all"
                style={{ width: `${((bottleStep + 1) / bottleSteps.length) * 100}%` }}
              />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-4" role="group" aria-label={content.bottle.materialsTitle}>
              {bottleSteps.map((step, index) => (
                <button
                  key={step}
                  type="button"
                  aria-pressed={bottleStep === index}
                  onClick={() => changeBottleStep(index)}
                  className={`flex min-h-12 items-center gap-2 rounded-xl px-3 py-2 text-start text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-sapin ${
                    bottleStep === index ? "bg-sapin text-white" : "bg-creme/70 text-encre/75 hover:bg-aqua-soft"
                  }`}
                >
                  <span className={`grid size-7 shrink-0 place-items-center rounded-full text-xs ${bottleStep === index ? "bg-white/20" : "bg-white text-sapin"}`}>
                    {index + 1}
                  </span>
                  <span className="min-w-0">{step}</span>
                </button>
              ))}
            </div>
          </div>

          {bottleStep === 0 && (
            <div>
              <article className="rounded-2xl border border-sapin/10 bg-menthe-soft/45 p-5 shadow-doux sm:p-6">
                <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-sapin">
                  <Baby size={21} aria-hidden="true" />
                  {content.bottle.materialsTitle}
                </h3>
                <ul className="mt-4 space-y-3">
                  {content.bottle.materials.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-encre/75">
                      <Check className="mt-1 shrink-0 text-sapin" size={16} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Image
                  src="/images/breastfeeding/bottle-materials.jpg"
                  alt=""
                  width={330}
                  height={250}
                  className="mx-auto mt-5 h-48 w-full rounded-xl bg-white/60 object-contain p-2"
                />
              </article>
            </div>
          )}

          {bottleStep === 1 && (
            <div className="space-y-5">
              <div className="grid grid-cols-3 gap-3">
                {BOTTLE_PROCEDURE_IMAGES.map((image) => (
                  <div key={image} className="relative grid h-28 place-items-center overflow-hidden rounded-2xl border border-sapin/10 bg-white p-2 shadow-doux sm:h-36">
                    <Image src={image} alt="" fill sizes="(min-width: 640px) 30vw, 33vw" className="object-contain p-2" />
                  </div>
                ))}
              </div>
              <article className="rounded-2xl border border-sapin/10 bg-white p-5 shadow-doux sm:p-6">
                <h3 className="font-serif text-xl font-semibold text-sapin">{content.bottle.preparationTitle}</h3>
                <div className="mt-4">{renderNumberedList(content.bottle.preparationSteps, content.bottle.preparationTitle)}</div>
              </article>
              <article className="rounded-2xl border border-sapin/10 bg-white p-5 shadow-doux sm:p-6">
                <h3 className="font-serif text-xl font-semibold text-sapin">{content.bottle.installationTitle}</h3>
                <div className="mt-4">{renderNumberedList(content.bottle.installationSteps, content.bottle.installationTitle)}</div>
              </article>
              <article className="rounded-2xl border border-sapin/10 bg-white p-5 shadow-doux sm:p-6">
                <h3 className="font-serif text-xl font-semibold text-sapin">{content.bottle.administrationTitle}</h3>
                <div className="mt-4">{renderNumberedList(content.bottle.administrationSteps, content.bottle.administrationTitle)}</div>
              </article>
            </div>
          )}

          {bottleStep === 2 && (
            <div className="grid gap-5 lg:grid-cols-2">
              <article className="rounded-2xl border border-sapin/10 bg-white p-5 shadow-doux sm:p-6">
                <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-sapin">
                  <ShieldCheck size={21} aria-hidden="true" />
                  {content.bottle.monitoringTitle}
                </h3>
                <p className="mt-2 text-sm font-semibold text-encre/65">{content.bottle.monitoringSubtitle}</p>
                <ul className="mt-4 space-y-3">
                  {content.bottle.monitoringItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-encre/75">
                      <Check className="mt-1 shrink-0 text-sapin" size={16} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
              <article className="rounded-2xl border border-rose/30 bg-rose-soft/45 p-5 shadow-doux sm:p-6">
                <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-sapin">
                  <ShieldAlert size={21} aria-hidden="true" />
                  {content.bottle.importantTitle}
                </h3>
                <p className="mt-4 rounded-xl border border-rose/25 bg-white/80 p-4 text-sm font-bold leading-6 text-encre/80">
                  {content.bottle.warning}
                </p>
                <div className="mt-5 flex justify-center">
                  <Image
                    src="/images/breastfeeding/bottle-warning.jpg"
                    alt=""
                    width={300}
                    height={200}
                    className="h-36 w-full max-w-xs rounded-xl bg-white/70 object-contain p-2"
                  />
                </div>
              </article>
              <article className="rounded-2xl border border-sapin/10 bg-aqua-soft/45 p-5 shadow-doux sm:p-6">
                <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-sapin">
                  <Users size={21} aria-hidden="true" />
                  {content.bottle.educationTitle}
                </h3>
                <p className="mt-2 text-sm font-semibold text-encre/70">{content.bottle.educationIntro}</p>
                <ul className="mt-4 space-y-3">
                  {content.bottle.educationItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-encre/75">
                      <Check className="mt-1 shrink-0 text-sapin" size={16} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
              <article className="rounded-2xl border border-sapin/10 bg-white p-5 shadow-doux sm:p-6">
                <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-sapin">
                  <CircleHelp size={21} aria-hidden="true" />
                  {content.bottle.referencesTitle}
                </h3>
                <ul className="mt-4 space-y-3">
                  {content.bottle.references.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-encre/75">
                      <Check className="mt-1 shrink-0 text-sapin" size={16} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          )}

          {bottleStep === 3 && renderAfterFeed()}

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => changeBottleStep(bottleStep - 1)}
              disabled={bottleStep === 0}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-sapin/15 bg-white px-4 text-sm font-bold text-sapin transition hover:bg-aqua-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-sapin disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
              {content.navigation.previous}
            </button>
            <button
              type="button"
              onClick={() => changeBottleStep(bottleStep + 1)}
              disabled={bottleStep === bottleSteps.length - 1}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-sapin px-5 text-sm font-bold text-white transition hover:bg-sapin-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin disabled:cursor-not-allowed disabled:opacity-40"
            >
              {content.navigation.next}
              <ChevronRight className="size-4 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
