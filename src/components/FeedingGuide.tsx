"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Baby,
  Check,
  ChevronLeft,
  Leaf,
  ShieldCheck,
  Sparkles,
  Sun,
  Utensils,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { FEEDING_GUIDE, getFeedingStageIndex } from "@/data/feeding-guide";

type FeedingGuideProps = {
  locale: "fr" | "ar";
  babyName: string | null;
  ageMonths: number | null;
  ageLabel: string | null;
};

export default function FeedingGuide({ locale, babyName, ageMonths, ageLabel }: FeedingGuideProps) {
  const content = FEEDING_GUIDE[locale];
  const currentStageIndex = getFeedingStageIndex(ageMonths);
  const [selectedStageIndex, setSelectedStageIndex] = useState(currentStageIndex);
  const stage = content.stages[selectedStageIndex];
  const isCurrentStage = babyName !== null && selectedStageIndex === currentStageIndex;

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <Link
        href="/dashboard"
        className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-sapin underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sapin"
      >
        <ChevronLeft className="rtl:rotate-180" size={17} aria-hidden="true" />
        {content.back}
      </Link>

      <section className="relative isolate overflow-hidden rounded-[1.75rem] border border-sapin/10 bg-gradient-to-br from-white via-white to-menthe-soft/60 p-5 shadow-doux sm:p-8 lg:min-h-64">
        <div className="relative z-10 max-w-2xl py-2 sm:py-5">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-sapin">
            <Sparkles size={14} aria-hidden="true" />
            {content.eyebrow}
          </p>
          <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-sapin sm:text-4xl">{content.title}</h1>
          <p className="mt-3 max-w-xl leading-7 text-encre/75">{content.intro}</p>
          {babyName && ageLabel ? (
            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-sapin shadow-sm">
              <Baby size={17} aria-hidden="true" />
              {content.babyAge.replace("{name}", babyName).replace("{age}", ageLabel)}
            </p>
          ) : (
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <p className="text-sm leading-6 text-encre/70">{content.noBaby}</p>
              <Link
                href="/baby-profile"
                className="inline-flex min-h-10 items-center rounded-full bg-sapin px-4 text-sm font-bold text-white transition hover:bg-sapin-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin"
              >
                {content.addProfile}
              </Link>
            </div>
          )}
        </div>
        <div className="pointer-events-none absolute -end-6 -top-8 -z-10 size-56 rounded-full bg-menthe-soft/60 blur-2xl sm:size-72" aria-hidden="true" />
        <Image
          src="/images/modules/alimentation.png"
          alt={content.heroAlt}
          width={210}
          height={260}
          priority
          sizes="(min-width: 1024px) 210px, 160px"
          className="pointer-events-none absolute bottom-5 end-3 hidden h-56 w-48 object-contain sm:block lg:end-10 lg:h-64 lg:w-52"
        />
      </section>

      <section aria-labelledby="feeding-age-title" className="rounded-[1.5rem] border border-sapin/10 bg-white p-5 shadow-doux sm:p-7">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="feeding-age-title" className="font-serif text-2xl font-semibold text-sapin">{content.agePicker}</h2>
            {babyName && ageLabel && <p className="mt-1 text-sm text-encre/60">{content.current}: {ageLabel}</p>}
          </div>
          {isCurrentStage && (
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-menthe-soft px-3 py-1.5 text-xs font-extrabold text-sapin">
              <Check size={14} aria-hidden="true" />
              {content.current}
            </span>
          )}
        </div>
        <div className="mt-5 flex gap-2 overflow-x-auto pb-2" role="group" aria-label={content.agePicker}>
          {content.stages.map((item, index) => {
            const selected = index === selectedStageIndex;
            const current = babyName !== null && index === currentStageIndex;
            return (
              <button
                key={item.minMonths}
                type="button"
                aria-pressed={selected}
                onClick={() => setSelectedStageIndex(index)}
                className={`relative min-h-12 shrink-0 rounded-full border px-4 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin ${
                  selected
                    ? "border-sapin bg-sapin text-white shadow-doux"
                    : "border-sapin/15 bg-creme/50 text-encre hover:border-sapin/30 hover:bg-aqua-soft/60"
                }`}
              >
                {item.range}
                {current && <span className={`ms-2 inline-block size-1.5 rounded-full align-middle ${selected ? "bg-white" : "bg-rose"}`} aria-label={content.current} />}
              </button>
            );
          })}
        </div>

        <article
          aria-live="polite"
          className="mt-4 overflow-hidden rounded-[1.5rem] border border-sapin/10 bg-gradient-to-br from-white to-aqua-soft/40"
        >
          <div className="grid gap-5 p-5 sm:p-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-lilas-soft/70 px-3 py-1 text-xs font-extrabold text-sapin">{stage.range}</span>
                {isCurrentStage && <span className="rounded-full bg-menthe-soft px-3 py-1 text-xs font-extrabold text-sapin">{content.current}</span>}
              </div>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-sapin">{stage.title}</h3>
              <p className="mt-2 leading-7 text-encre/75">{stage.intro}</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/90 p-4">
                  <p className="flex items-center gap-2 text-sm font-extrabold text-sapin"><Baby size={17} aria-hidden="true" />{locale === "ar" ? "الحليب" : "Le lait"}</p>
                  <p className="mt-2 text-sm leading-6 text-encre/70">{stage.milk}</p>
                </div>
                <div className="rounded-2xl bg-white/90 p-4">
                  <p className="flex items-center gap-2 text-sm font-extrabold text-sapin"><Utensils size={17} aria-hidden="true" />{locale === "ar" ? "القوام" : "Les textures"}</p>
                  <p className="mt-2 text-sm leading-6 text-encre/70">{stage.texture}</p>
                </div>
              </div>
              <div className="mt-4 rounded-2xl border border-sapin/10 bg-white/80 px-4 py-3 text-sm leading-6 text-encre/75">
                <p>
                  <span className="font-extrabold text-sapin">{locale === "ar" ? "الكميات: " : "Quantités : "}</span>
                  {content.quantityNote}
                </p>
                {stage.quantityGuidance && (
                  <ul className="mt-3 space-y-1.5 border-t border-sapin/10 pt-3">
                    {stage.quantityGuidance.map((quantity) => (
                      <li key={quantity} className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-sapin" aria-hidden="true" />
                        <span>{quantity}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
            <div className="relative min-h-48 overflow-hidden rounded-2xl bg-white sm:min-h-56">
              <Image
                src={stage.featuredImage}
                alt={content.foodAlt}
                fill
                sizes="(min-width: 1024px) 35vw, 100vw"
                className="object-contain p-2"
              />
            </div>
          </div>

          <div className="grid gap-6 border-t border-sapin/10 bg-white/70 p-5 sm:p-7 lg:grid-cols-2">
            <section aria-labelledby="meal-plan-title">
              <h4 id="meal-plan-title" className="flex items-center gap-2 font-serif text-xl font-semibold text-sapin">
                <Sun size={20} aria-hidden="true" />
                {content.mealPlan}
              </h4>
              <ul className="mt-4 space-y-3">
                {stage.meals.map((meal) => {
                  return (
                    <li key={meal.label} className="flex items-start gap-3 rounded-2xl bg-creme/65 p-3.5 sm:p-4">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-sapin shadow-sm">
                        <Image
                          src={meal.image}
                          alt=""
                          width={72}
                          height={64}
                          sizes="72px"
                          className="h-10 w-10 object-contain"
                        />
                      </span>
                      <span>
                        <span className="block font-bold text-sapin">{meal.label}</span>
                        <span className="mt-1 block text-sm leading-6 text-encre/70">{meal.description}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>

            <div className="space-y-6">
              <section aria-labelledby="foods-title">
                <h4 id="foods-title" className="flex items-center gap-2 font-serif text-xl font-semibold text-sapin">
                  <Leaf size={20} aria-hidden="true" />
                  {content.foodsTitle}
                </h4>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {stage.foods.map((food) => (
                    <li key={food} className="inline-flex items-center gap-2 rounded-full bg-menthe-soft/65 px-3 py-2 text-sm font-semibold text-sapin">
                      <Check size={15} aria-hidden="true" />
                      {food}
                    </li>
                  ))}
                </ul>
              </section>
              <section aria-labelledby="tips-title">
                <h4 id="tips-title" className="flex items-center gap-2 font-serif text-xl font-semibold text-sapin">
                  <ShieldCheck size={20} aria-hidden="true" />
                  {content.tipsTitle}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {stage.tips.map((tip) => (
                    <li key={tip} className="flex items-start gap-2.5 text-sm leading-6 text-encre/75">
                      <Check className="mt-1 shrink-0 text-sapin" size={16} aria-hidden="true" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </article>
      </section>

      <section aria-labelledby="feeding-avoid-title" className="rounded-[1.5rem] border border-rose/30 bg-rose-soft/40 p-5 shadow-doux sm:p-7">
        <h2 id="feeding-avoid-title" className="flex items-center gap-2 font-serif text-2xl font-semibold text-sapin">
          <Image src="/images/feeding/food-alert.webp" alt="" width={36} height={36} className="size-9 object-contain" />
          {content.avoidTitle}
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {content.avoid.map((item) => (
            <li key={item.text} className="flex items-center gap-3 rounded-2xl bg-white/80 p-4 text-sm leading-6 text-encre/80">
              {item.images.length > 0 && (
                <span className="flex shrink-0 items-center gap-1">
                  {item.images.map((image) => (
                    <Image
                      key={image}
                      src={image}
                      alt=""
                      width={64}
                      height={64}
                      sizes="64px"
                      className="size-14 object-contain sm:size-16"
                    />
                  ))}
                </span>
              )}
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      </section>

      <p className="rounded-2xl border border-sapin/10 bg-white/75 px-5 py-4 text-xs leading-6 text-encre/60">
        {content.sourceNote}
      </p>
    </main>
  );
}
