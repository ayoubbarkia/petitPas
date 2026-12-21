"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import type { DiaperChangeGuideCopy } from "@/data/hygiene-guide";

export default function DiaperChangeGuide({
  copy,
  isArabic,
}: {
  copy: DiaperChangeGuideCopy;
  isArabic: boolean;
}) {
  const [activeStep, setActiveStep] = useState(0);
  const step = copy.steps[activeStep];
  const PreviousIcon = isArabic ? ChevronRight : ChevronLeft;
  const NextIcon = isArabic ? ChevronLeft : ChevronRight;
  const progress = Math.round(((activeStep + 1) / copy.steps.length) * 100);

  function goNext() {
    setActiveStep((current) => (current + 1) % copy.steps.length);
  }

  function goPrevious() {
    setActiveStep((current) => Math.max(0, current - 1));
  }

  return (
    <section
      aria-labelledby="diaper-guide-title"
      className="overflow-hidden rounded-[1.75rem] border border-sapin/10 bg-white shadow-doux"
    >
      <header className="bg-gradient-to-br from-aqua-soft via-white to-rose-soft/50 p-5 sm:p-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide text-sapin shadow-sm">
          <Check size={15} aria-hidden="true" />
          {copy.stepsTitle}
        </span>
        <h2
          id="diaper-guide-title"
          className="mt-4 font-serif text-3xl font-semibold leading-tight text-sapin sm:text-4xl"
        >
          {copy.title}
        </h2>
        <p className="mt-3 max-w-3xl leading-7 text-encre/75">{copy.intro}</p>

        <section aria-labelledby="diaper-materials-title" className="mt-6">
          <h3 id="diaper-materials-title" className="text-sm font-extrabold text-sapin">
            {copy.materialsTitle}
          </h3>
          <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {copy.materials.map((material) => (
              <li
                key={material.label}
                className="flex min-h-20 items-center gap-2 rounded-2xl border border-sapin/10 bg-white/90 p-2.5 shadow-sm"
              >
                <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-aqua-soft/40">
                  <Image
                    src={material.image}
                    alt={material.imageAlt}
                    fill
                    sizes="56px"
                    className="object-contain p-1"
                  />
                </span>
                <span className="text-xs font-semibold leading-5 text-encre/75">
                  {material.label}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </header>

      <aside
        role="note"
        className="mx-5 mt-5 flex items-start gap-3 rounded-2xl border border-rose/30 bg-rose-soft/60 p-4 sm:mx-8"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-sapin">
          <ShieldCheck size={21} aria-hidden="true" />
        </span>
        <div>
          <h3 className="font-extrabold text-sapin">{copy.safetyTitle}</h3>
          <p className="mt-1 text-sm leading-6 text-encre/80">{copy.safetyText}</p>
        </div>
      </aside>

      <section aria-labelledby="diaper-steps-title" className="p-5 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-sapin/65">
              {copy.progressLabel}
            </p>
            <h3
              id="diaper-steps-title"
              className="mt-1 font-serif text-2xl font-semibold text-sapin"
            >
              {copy.stepsTitle}
            </h3>
          </div>
          <p aria-live="polite" className="rounded-full bg-aqua-soft px-3 py-1.5 text-sm font-bold text-sapin">
            {copy.stepLabel} {activeStep + 1} / {copy.steps.length}
          </p>
        </div>

        <div
          className="mt-4 h-2 overflow-hidden rounded-full bg-sapin/10"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={copy.steps.length}
          aria-valuenow={activeStep + 1}
          aria-label={copy.progressLabel}
        >
          <div
            className="h-full rounded-full bg-emerald-600 transition-all duration-300"
            style={{ width: `${progress}%`, marginInlineEnd: "auto" }}
          />
        </div>

        <ol
          aria-label={copy.stepsTitle}
          className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-8"
        >
          {copy.steps.map((item, index) => (
            <li key={item.title}>
              <button
                type="button"
                aria-label={`${copy.stepLabel} ${index + 1}: ${item.title}`}
                aria-current={index === activeStep ? "step" : undefined}
                onClick={() => setActiveStep(index)}
                className={`grid size-10 w-full place-items-center rounded-xl border text-sm font-extrabold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin ${
                  index === activeStep
                    ? "border-sapin bg-sapin text-white shadow-sm"
                    : index < activeStep
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                      : "border-sapin/10 bg-white text-encre/60 hover:bg-aqua-soft"
                }`}
              >
                {index < activeStep ? <Check size={17} aria-hidden="true" /> : index + 1}
              </button>
            </li>
          ))}
        </ol>

        <article className="mt-5 grid overflow-hidden rounded-3xl border border-sapin/10 bg-white shadow-sm lg:grid-cols-2">
          <div className="relative min-h-64 bg-gradient-to-br from-ciel-soft/55 to-rose-soft/35 sm:min-h-80">
            <Image
              key={step.image}
              src={step.image}
              alt={step.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-contain p-3 sm:p-5"
            />
            <span className="absolute start-4 top-4 grid size-11 place-items-center rounded-full bg-sapin text-sm font-extrabold text-white shadow-md">
              {activeStep + 1}
            </span>
          </div>
          <div className="flex flex-col justify-between p-5 sm:p-7">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-sapin/65">
                {copy.stepLabel} {activeStep + 1}
              </p>
              <h4 className="mt-2 font-serif text-2xl font-semibold leading-snug text-sapin">
                {step.title}
              </h4>
              <p className="mt-3 text-sm leading-7 text-encre/75">{step.text}</p>
            </div>
            <div className="mt-6 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={goPrevious}
                disabled={activeStep === 0}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-sapin/15 bg-white px-4 text-sm font-bold text-sapin transition hover:bg-aqua-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin disabled:cursor-not-allowed disabled:opacity-40"
              >
                <PreviousIcon size={17} aria-hidden="true" />
                {copy.previous}
              </button>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-sapin px-5 text-sm font-bold text-white transition hover:bg-sapin-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin"
              >
                {activeStep === copy.steps.length - 1 ? copy.restart : copy.next}
                {activeStep === copy.steps.length - 1 ? (
                  <PreviousIcon size={17} aria-hidden="true" />
                ) : (
                  <NextIcon size={17} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </article>
      </section>

      <div className="grid gap-4 border-t border-sapin/10 bg-creme/35 p-5 sm:p-8 lg:grid-cols-2">
        <section className="rounded-2xl border border-sapin/10 bg-white p-5">
          <h3 className="flex items-center gap-2 font-extrabold text-sapin">
            <Check size={18} aria-hidden="true" />
            {copy.tipsTitle}
          </h3>
          <ul className="mt-3 space-y-3">
            {copy.tips.map((tip) => (
              <li key={tip} className="flex items-start gap-2 text-sm leading-6 text-encre/75">
                <Check className="mt-1 shrink-0 text-emerald-700" size={15} aria-hidden="true" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>
        <p className="flex items-center justify-center rounded-2xl bg-aqua-soft/55 p-5 text-center font-serif text-lg font-semibold leading-7 text-sapin">
          {copy.closingLine}
        </p>
      </div>
    </section>
  );
}
