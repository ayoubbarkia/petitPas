"use client";

import { useState } from "react";
import Image from "next/image";
import {
  AlertTriangle,
  Baby,
  Bath,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  ShieldCheck,
  Shirt,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  HYGIENE_GUIDE,
  type CareGuideTopic,
  type HygieneContextKey,
} from "@/data/hygiene-guide";
import DiaperChangeGuide from "@/components/DiaperChangeGuide";

const CONTEXT_ICONS: Record<HygieneContextKey, LucideIcon> = {
  diaper: Shirt,
  care: ShieldCheck,
  sitzBath: Bath,
};

const CARE_ICONS: Record<CareGuideTopic["key"], LucideIcon> = {
  nose: Wind,
  umbilical: Baby,
  rash: Heart,
};

export default function HygieneGuide({ initialContext }: { initialContext: HygieneContextKey }) {
  const locale = useLocale();
  const content = HYGIENE_GUIDE[locale === "ar" ? "ar" : "fr"];
  const [activeContext, setActiveContext] = useState<HygieneContextKey>(initialContext);
  const [activeCare, setActiveCare] = useState<CareGuideTopic["key"]>("nose");
  const care = content.topics.find((topic) => topic.key === activeCare) ?? content.topics[0];
  const CareIcon = CARE_ICONS[care.key];
  const isArabic = locale === "ar";
  const BackIcon = isArabic ? ChevronRight : ChevronLeft;

  function selectContext(context: HygieneContextKey) {
    setActiveContext(context);
    const url = new URL(window.location.href);

    if (context === "care") {
      url.searchParams.delete("context");
    } else {
      url.searchParams.set("context", context);
    }

    window.history.replaceState(window.history.state, "", url);
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-sm font-bold text-sapin underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sapin"
          >
            <BackIcon size={17} aria-hidden="true" />
            {isArabic ? "العودة إلى لوحة المتابعة" : "Retour au tableau de bord"}
          </Link>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-sapin sm:text-4xl">{content.title}</h1>
          <p className="mt-2 max-w-2xl leading-7 text-encre/70">{content.intro}</p>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-aqua-soft px-4 py-2 text-sm font-bold text-sapin">
          <Baby size={18} aria-hidden="true" />
          {isArabic ? "دليل عملي" : "Guide pratique"}
        </span>
      </header>

      <div className="mt-6">
        <nav
          aria-label={content.navigationLabel}
          className="-mx-4 sticky top-16 z-20 overflow-x-auto border-y border-sapin/10 bg-creme/95 px-4 py-2 backdrop-blur sm:static sm:mx-0 sm:overflow-visible sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:backdrop-blur-none"
        >
          <div className="grid min-w-[21rem] grid-cols-3 gap-2 rounded-2xl border border-sapin/10 bg-white/80 p-1.5 shadow-sm sm:min-w-0 sm:gap-3 sm:p-2">
            {content.contexts.map((context) => {
              const Icon = CONTEXT_ICONS[context.key];
              const active = activeContext === context.key;

              return (
                <button
                  key={context.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectContext(context.key)}
                  className={`flex min-h-16 flex-col items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-center transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin sm:min-h-14 sm:flex-row sm:gap-2 sm:px-4 sm:py-3 ${
                    active
                      ? "border-sapin bg-sapin text-white shadow-doux"
                      : "border-transparent text-encre/75 hover:border-sapin/10 hover:bg-aqua-soft"
                  }`}
                >
                  <Icon size={18} aria-hidden="true" />
                  <span className="text-xs font-extrabold leading-tight sm:text-sm">{context.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <div className="mt-5 min-w-0">
          {activeContext === "care" ? (
            <section aria-labelledby="care-title">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-sapin/65">
                  {content.contexts.find((context) => context.key === "care")?.label}
                </p>
                <h2 id="care-title" className="mt-1 font-serif text-2xl font-semibold text-sapin sm:text-3xl">
                  {content.careTitle}
                </h2>
                <p className="mt-2 leading-7 text-encre/70">{content.careIntro}</p>
              </div>

              <div
                className="-mx-4 mt-5 flex snap-x gap-4 overflow-x-auto ps-10 pe-6 py-3 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-3 sm:overflow-visible sm:p-0"
                role="group"
                aria-label={content.careTitle}
              >
                {content.topics.map((topic) => {
                  const Icon = CARE_ICONS[topic.key];
                  const active = topic.key === activeCare;

                  return (
                    <button
                      key={topic.key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveCare(topic.key)}
                      className={`min-w-[15rem] snap-start overflow-hidden rounded-2xl border text-start transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin sm:min-w-0 ${
                        active
                          ? "border-sapin bg-white shadow-doux ring-1 ring-sapin/20"
                          : "border-sapin/10 bg-white/70 hover:border-sapin/25 hover:bg-white"
                      }`}
                    >
                      <span className="relative block aspect-[4/3] bg-white">
                        <Image
                          src={topic.image}
                          alt=""
                          fill
                          sizes="(min-width: 640px) 30vw, 240px"
                          className="object-contain p-2"
                        />
                      </span>
                      <span className="flex items-start gap-3 p-4">
                        <span className={`grid size-9 shrink-0 place-items-center rounded-xl ${active ? "bg-sapin text-white" : "bg-aqua-soft text-sapin"}`}>
                          <Icon size={19} aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block font-extrabold text-sapin">{topic.label}</span>
                          <span className="mt-1 block text-xs leading-5 text-encre/60">{topic.summary}</span>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <article
                key={care.key}
                aria-labelledby={`care-topic-${care.key}`}
                className="mt-5 overflow-hidden rounded-[1.5rem] border border-sapin/10 bg-white shadow-doux"
              >
                <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(16rem,0.9fr)]">
                  <div className="space-y-5 p-5 sm:p-7">
                    <header className="flex items-start gap-3">
                      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-aqua-soft text-sapin">
                        <CareIcon size={24} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 id={`care-topic-${care.key}`} className="font-serif text-2xl font-semibold text-sapin">
                          {care.label}
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-encre/65">{care.summary}</p>
                      </div>
                    </header>

                    <section className="rounded-2xl bg-ciel-soft/65 p-4">
                      <h4 className="text-sm font-extrabold text-sapin">{content.definitionLabel}</h4>
                      <p className="mt-1 text-sm leading-6 text-encre/75">{care.definition}</p>
                    </section>

                    <section className="rounded-2xl border border-sapin/10 bg-creme/45 p-4">
                      <h4 className="text-sm font-extrabold text-sapin">{content.objectiveLabel}</h4>
                      <p className="mt-1 text-sm leading-6 text-encre/70">{care.objective}</p>
                    </section>

                    <section>
                      <h4 className="text-sm font-extrabold text-sapin">{content.materialsLabel}</h4>
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                        {care.materials.map((material) => (
                          <li key={material} className="flex items-start gap-2 rounded-xl bg-aqua-soft/55 p-3 text-sm leading-5 text-encre/75">
                            <Check className="mt-0.5 shrink-0 text-sapin" size={15} aria-hidden="true" />
                            <span>{material}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  </div>

                  <aside className="flex flex-col gap-4 bg-creme/50 p-5 sm:p-7 lg:border-s lg:border-sapin/10">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white">
                      <Image
                        src={care.image}
                        alt={care.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 360px, 100vw"
                        className="object-contain p-2"
                      />
                    </div>
                    <p className="rounded-2xl bg-white px-4 py-3 text-sm leading-6 text-encre/65">
                      {care.summary}
                    </p>
                  </aside>
                </div>

                <section aria-label={content.stepsLabel} className="border-t border-sapin/10 p-5 sm:p-7">
                  <div className="flex flex-wrap items-end justify-between gap-2">
                    <div>
                      <h4 className="font-serif text-xl font-semibold text-sapin">{content.stepsLabel}</h4>
                      <p className="mt-1 text-sm text-encre/60">
                        {care.steps.length} {isArabic ? "خطوات مصوّرة" : "gestes illustrés"}
                      </p>
                    </div>
                  </div>
                  <ol className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {care.steps.map((step, index) => {
                      const stepNumber = String(index + 1).padStart(2, "0");
                      const stepImage =
                        care.stepImages?.[index] ?? `/images/hygiene/steps/${care.key}-${stepNumber}.jpg`;

                      return (
                        <li key={step} className="overflow-hidden rounded-2xl border border-sapin/10 bg-white shadow-sm">
                          <div className="relative aspect-[16/10] bg-ciel-soft/40">
                            <Image
                              src={stepImage}
                              alt=""
                              fill
                              sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
                              className="object-contain p-1"
                            />
                            <span className="absolute start-3 top-3 grid size-9 place-items-center rounded-full bg-sapin text-xs font-extrabold text-white shadow">
                              {index + 1}
                            </span>
                          </div>
                          <div className="p-4">
                            <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-sapin/65">
                              {isArabic ? "الخطوة" : "Étape"} {index + 1}
                            </p>
                            <p className="mt-1 text-sm leading-6 text-encre/80">{step}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </section>

                <div className="grid gap-4 border-t border-sapin/10 p-5 sm:p-7 lg:grid-cols-2">
                  <section className="rounded-2xl border border-sapin/10 bg-menthe-soft/60 p-4">
                    <h4 className="flex items-center gap-2 font-extrabold text-sapin">
                      <ShieldCheck size={18} aria-hidden="true" />
                      {content.remindersLabel}
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {care.reminders.map((reminder) => (
                        <li key={reminder} className="flex items-start gap-2 text-sm leading-6 text-encre/75">
                          <Check className="mt-1 shrink-0 text-sapin" size={15} aria-hidden="true" />
                          <span>{reminder}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <aside className="rounded-2xl border border-rose/30 bg-rose-soft/60 p-4">
                    <h4 className="flex items-center gap-2 font-extrabold text-sapin">
                      <AlertTriangle size={18} aria-hidden="true" />
                      {isArabic ? "تنبيه مهم" : "Prudence"}
                    </h4>
                    <p className="mt-2 text-sm leading-6 text-encre/75">{care.medicalNote}</p>
                  </aside>
                </div>
              </article>
            </section>
          ) : activeContext === "sitzBath" ? (
            <section aria-labelledby="bath-guide-title" className="overflow-hidden rounded-[1.75rem] border border-sapin/10 bg-white shadow-doux">
              <header className="grid gap-6 bg-gradient-to-br from-aqua-soft via-white to-rose-soft/60 p-5 sm:p-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(16rem,0.9fr)] lg:items-center">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide text-sapin shadow-sm">
                    <Bath size={15} aria-hidden="true" />
                    {isArabic ? "دليل عملي" : "Guide pratique"}
                  </span>
                  <h2 id="bath-guide-title" className="mt-4 font-serif text-3xl font-semibold leading-tight text-sapin sm:text-4xl">
                    {content.bathGuide.title}
                  </h2>
                  <p className="mt-3 max-w-2xl leading-7 text-encre/75">{content.bathGuide.intro}</p>
                  <div className="mt-5 flex items-start gap-3 rounded-2xl border border-sapin/10 bg-white/90 p-4 shadow-sm">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-ciel-soft text-sapin" aria-hidden="true">
                      <Bath size={20} />
                    </span>
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wide text-sapin/70">{content.bathGuide.temperatureLabel}</p>
                      <p className="mt-1 text-sm font-bold leading-6 text-encre">{content.bathGuide.temperature}</p>
                    </div>
                  </div>
                </div>
                <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-[1.5rem] bg-white/70 p-3">
                  <Image
                    src="/images/hygiene/bath-baby.png"
                    alt={isArabic ? "طفل سعيد يستحم في حوض الاستحمام" : "Bébé heureux dans sa baignoire"}
                    fill
                    sizes="(min-width: 1024px) 36vw, 100vw"
                    className="object-contain"
                    priority
                  />
                </div>
              </header>

              <section aria-label={content.bathGuide.stepsLabel} className="p-5 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-aqua-soft text-sapin" aria-hidden="true">
                    <Baby size={21} />
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-sapin">{content.bathGuide.stepsLabel}</h3>
                </div>
                <ol className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {content.bathGuide.steps.map((step, index) => (
                    <li key={step.title} className="overflow-hidden rounded-2xl border border-sapin/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-doux">
                      <div className="relative aspect-[4/3] bg-gradient-to-br from-ciel-soft/65 to-rose-soft/45">
                        <Image
                          src={step.image}
                          alt={step.imageAlt}
                          fill
                          sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
                          className="object-contain p-2"
                        />
                        <span className="absolute start-3 top-3 grid size-9 place-items-center rounded-full bg-sapin text-sm font-extrabold text-white shadow">
                          {index + 1}
                        </span>
                      </div>
                      <div className="p-4 sm:p-5">
                        <h4 className="font-serif text-lg font-semibold leading-snug text-sapin">{step.title}</h4>
                        <p className="mt-2 text-sm leading-6 text-encre/75">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              <div className="grid gap-4 border-t border-sapin/10 bg-creme/35 p-5 sm:p-8 lg:grid-cols-2">
                <section className="rounded-2xl border border-sapin/10 bg-white p-5">
                  <h3 className="flex items-center gap-2 font-extrabold text-sapin">
                    <Check size={19} aria-hidden="true" />
                    {content.bathGuide.remindersLabel}
                  </h3>
                  <ul className="mt-3 space-y-3">
                    {content.bathGuide.reminders.map((reminder) => (
                      <li key={reminder} className="flex items-start gap-2 text-sm leading-6 text-encre/75">
                        <Check className="mt-1 shrink-0 text-sapin" size={15} aria-hidden="true" />
                        <span>{reminder}</span>
                      </li>
                    ))}
                  </ul>
                </section>
                <aside role="note" className="flex items-start gap-3 rounded-2xl border border-rose/30 bg-rose-soft/65 p-5">
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-white">
                    <Image
                      src="/images/hygiene/bath-restriction.png"
                      alt={isArabic ? "رمز تحذيري يشير إلى سلوك ممنوع" : "Pictogramme signalant un geste interdit"}
                      fill
                      sizes="64px"
                      className="object-contain p-1"
                    />
                  </div>
                  <div>
                    <h3 className="flex items-center gap-2 font-extrabold text-sapin">
                      <AlertTriangle size={19} aria-hidden="true" />
                      {content.bathGuide.safetyTitle}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-encre/80">{content.bathGuide.safetyText}</p>
                  </div>
                </aside>
                <p className="text-center font-serif text-lg font-semibold text-sapin sm:col-span-2">{content.bathGuide.closingLine}</p>
              </div>
            </section>
          ) : (
            <DiaperChangeGuide copy={content.diaperGuide} isArabic={isArabic} />
          )}
        </div>
      </div>
    </main>
  );
}
