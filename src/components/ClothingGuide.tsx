"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  ShieldCheck,
  Snowflake,
  Sun,
} from "lucide-react";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CLOTHING_GUIDE } from "@/data/clothing-guide";

export default function ClothingGuide() {
  const locale = useLocale();
  const content = CLOTHING_GUIDE[locale === "ar" ? "ar" : "fr"];
  const [season, setSeason] = useState<"warm" | "cool" | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [completed, setCompleted] = useState(false);
  const selectedSeason = content.seasons.find((item) => item.key === season);
  const isLastStep = activeStep === content.steps.length - 1;
  const PreviousIcon = locale === "ar" ? ChevronRight : ChevronLeft;
  const NextIcon = locale === "ar" ? ChevronLeft : ChevronRight;

  const goToPreviousStep = () => {
    setActiveStep((step) => Math.max(0, step - 1));
    setCompleted(false);
  };

  const goToNextStep = () => {
    if (isLastStep) {
      setCompleted(true);
      return;
    }
    setActiveStep((step) => Math.min(content.steps.length - 1, step + 1));
  };

  const restartGuide = () => {
    setActiveStep(0);
    setCompleted(false);
  };

  return (
    <main className="mx-auto max-w-7xl space-y-7 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 text-sm font-bold text-sapin underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sapin"
      >
        {locale === "ar" ? <ChevronRight size={17} aria-hidden="true" /> : <ChevronLeft size={17} aria-hidden="true" />}
        {locale === "ar" ? "العودة إلى لوحة المتابعة" : "Retour au tableau de bord"}
      </Link>

      <section className="relative overflow-hidden rounded-[1.75rem] border border-sapin/10 bg-gradient-to-br from-white via-white to-aqua-soft p-5 shadow-doux sm:p-8 lg:grid lg:grid-cols-[1fr_19rem] lg:items-center lg:gap-6">
        <div className="relative z-10 max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-sapin">
            <Check size={14} aria-hidden="true" />
            {content.eyebrow}
          </p>
          <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-sapin sm:text-4xl">
            {content.title}
          </h1>
          <p className="mt-3 max-w-xl leading-7 text-encre/75">{content.intro}</p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white/75 px-4 py-2 text-sm font-bold text-sapin">
            <span className="grid size-7 place-items-center rounded-full bg-aqua-soft">9</span>
            {content.stepsTitle}
          </p>
        </div>
        <div className="pointer-events-none absolute -end-10 -top-12 size-48 rounded-full bg-ciel/40 blur-3xl lg:hidden" aria-hidden="true" />
        <Image
          src="/images/modules/Habillage.png"
          alt={content.illustrationAlt}
          width={400}
          height={400}
          priority
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 280px, 220px"
          className="relative mx-auto mt-3 h-52 w-56 object-contain sm:h-64 sm:w-64 lg:mt-0 lg:h-72 lg:w-72"
        />
      </section>

      <section aria-labelledby="season-title" className="rounded-[1.5rem] border border-sapin/10 bg-white p-5 shadow-doux sm:p-7">
        <div>
          <h2 id="season-title" className="font-serif text-2xl font-semibold text-sapin">{content.seasonTitle}</h2>
          <p className="mt-1 text-sm leading-6 text-encre/65">{content.seasonDescription}</p>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2" role="group" aria-label={content.seasonTitle}>
          {content.seasons.map((item) => {
            const SeasonIcon = item.key === "warm" ? Sun : Snowflake;
            const isSelected = season === item.key;

            return (
              <button
                key={item.key}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSeason(item.key)}
                className={`flex min-h-16 items-center gap-3 rounded-2xl border p-4 text-start transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin ${
                  isSelected
                    ? "border-sapin bg-aqua-soft text-sapin shadow-doux"
                    : "border-sapin/10 bg-creme/40 text-encre hover:border-sapin/25 hover:bg-aqua-soft/60"
                }`}
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-sapin">
                  <SeasonIcon size={21} aria-hidden="true" />
                </span>
                <span className="font-bold">{item.label}</span>
              </button>
            );
          })}
        </div>
        <p aria-live="polite" className="mt-4 min-h-12 rounded-xl bg-ciel-soft/70 px-4 py-3 text-sm leading-6 text-encre/80">
          {selectedSeason?.recommendation ?? content.chooseSeason}
        </p>
      </section>

      <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <section aria-labelledby="clothes-title" className="rounded-[1.5rem] border border-sapin/10 bg-white p-5 shadow-doux sm:p-7">
          <h2 id="clothes-title" className="font-serif text-2xl font-semibold text-sapin">{content.clothesTitle}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {content.clothes.map((item) => (
              <li key={item.label} className="flex items-start gap-3 rounded-2xl bg-aqua-soft/60 p-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white">
                  <Image src={item.image} alt="" width={64} height={64} sizes="48px" className="size-11 object-contain" />
                </span>
                <span>
                  <span className="block font-bold text-sapin">{item.label}</span>
                  <span className="mt-1 block text-sm leading-5 text-encre/65">{item.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="accessories-title" className="rounded-[1.5rem] border border-sapin/10 bg-white p-5 shadow-doux sm:p-7">
          <h2 id="accessories-title" className="font-serif text-2xl font-semibold text-sapin">{content.accessoriesTitle}</h2>
          <ul className="mt-4 space-y-3">
            {content.accessories.map((item) => (
              <li key={item.label} className="flex items-start gap-3 rounded-2xl bg-lilas-soft/70 p-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white">
                  <Image src={item.image} alt="" width={64} height={64} sizes="48px" className="size-11 object-contain" />
                </span>
                <span>
                  <span className="block font-bold text-sapin">{item.label}</span>
                  <span className="mt-1 block text-sm leading-5 text-encre/65">{item.note}</span>
                </span>
              </li>
            ))}
          </ul>
          <aside className="mt-4 rounded-2xl border border-rose/40 bg-rose-soft/70 p-4">
            <h3 className="font-extrabold text-sapin">{content.remindersTitle}</h3>
            <ul className="mt-2 space-y-2 text-sm leading-6 text-encre/80">
              {content.reminders.map((reminder) => (
                <li key={reminder} className="flex items-start gap-2">
                  <ShieldCheck className="mt-1 shrink-0 text-sapin" size={16} aria-hidden="true" />
                  <span>{reminder}</span>
                </li>
              ))}
            </ul>
          </aside>
        </section>
      </div>

      <section aria-labelledby="steps-title" className="overflow-hidden rounded-[1.5rem] border border-sapin/10 bg-white shadow-doux">
        <div className="p-5 sm:p-7">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-sapin/70">{content.eyebrow}</p>
              <h2 id="steps-title" className="mt-1 font-serif text-2xl font-semibold text-sapin">{content.stepsTitle}</h2>
            </div>
            <p className="text-sm text-encre/60">{content.stepsIntro}</p>
          </div>

          <div className="mt-6 overflow-x-auto pb-2">
            <ol className="flex min-w-max items-center gap-2" aria-label={content.stepsTitle}>
              {content.steps.map((step, index) => (
                <li key={step}>
                  <button
                    type="button"
                    aria-label={`${content.stepLabel} ${index + 1}: ${step}`}
                    aria-current={index === activeStep ? "step" : undefined}
                    onClick={() => {
                      setActiveStep(index);
                      setCompleted(false);
                    }}
                    className={`grid size-10 place-items-center rounded-full border text-sm font-extrabold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin ${
                      index === activeStep
                        ? "border-sapin bg-sapin text-white shadow-doux"
                        : index < activeStep
                          ? "border-sapin/20 bg-aqua-soft text-sapin"
                          : "border-sapin/15 bg-white text-encre/60 hover:bg-ciel-soft"
                    }`}
                  >
                    {index < activeStep ? <Check size={17} aria-hidden="true" /> : index + 1}
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div
            role="progressbar"
            aria-label={`${content.stepLabel} ${activeStep + 1} / ${content.steps.length}`}
            aria-valuemin={1}
            aria-valuemax={content.steps.length}
            aria-valuenow={activeStep + 1}
            className="mt-3 h-2 overflow-hidden rounded-full bg-ciel-soft"
          >
            <div
              className="h-full rounded-full bg-sapin transition-[width] duration-300"
              style={{ width: `${((activeStep + 1) / content.steps.length) * 100}%` }}
            />
          </div>

          <article
            aria-live="polite"
            className="mt-5 grid overflow-hidden rounded-2xl border border-sapin/10 bg-white shadow-doux sm:grid-cols-[minmax(0,1fr)_minmax(15rem,0.9fr)]"
          >
            <div className="relative aspect-[16/10] bg-aqua-soft/50 sm:aspect-auto sm:min-h-56">
              <Image
                src={`/images/clothing/steps/dressing-${String(activeStep + 1).padStart(2, "0")}.jpg`}
                alt=""
                fill
                sizes="(min-width: 640px) 40vw, 100vw"
                className="object-contain p-2"
              />
            </div>
            <div className="flex min-h-40 flex-col justify-center bg-gradient-to-br from-white to-aqua-soft/60 p-5 sm:p-7">
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sapin text-sm font-extrabold text-white shadow-sm">
                  {activeStep + 1}
                </span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-sapin/70">
                    {content.stepLabel} {activeStep + 1} / {content.steps.length}
                  </p>
                  <p className="mt-2 text-lg font-bold leading-7 text-encre sm:text-xl">{content.steps[activeStep]}</p>
                </div>
              </div>
            </div>
          </article>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={goToPreviousStep}
              disabled={activeStep === 0}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-sapin/15 px-4 font-bold text-sapin transition hover:bg-ciel-soft disabled:cursor-not-allowed disabled:opacity-40"
            >
              <PreviousIcon size={18} aria-hidden="true" />
              {content.previous}
            </button>
            {completed ? (
              <div className="flex flex-wrap items-center gap-3" aria-live="polite">
                <p className="text-sm font-semibold text-sapin">{content.completed}</p>
                <button
                  type="button"
                  onClick={restartGuide}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-sapin px-4 font-bold text-white transition hover:bg-sapin-dark"
                >
                  <RotateCcw size={17} aria-hidden="true" />
                  {content.restart}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={goToNextStep}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-sapin px-4 font-bold text-white transition hover:bg-sapin-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin"
              >
                {isLastStep ? content.finish : content.next}
                {isLastStep ? <Check size={18} aria-hidden="true" /> : <NextIcon size={18} aria-hidden="true" />}
              </button>
            )}
          </div>
        </div>
        <p className="border-t border-sapin/10 bg-creme/50 px-5 py-4 text-xs leading-5 text-encre/60 sm:px-7">
          {content.sourceNote}
        </p>
      </section>
    </main>
  );
}
