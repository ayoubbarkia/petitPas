"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AlertCircle, Check, ChevronLeft, ChevronRight, CigaretteOff, Moon, RotateCcw, ShieldCheck, X, ZoomIn } from "lucide-react";
import { SLEEP_GUIDE } from "@/data/sleep-guide";
import { Link } from "@/i18n/navigation";

type SleepGuideProps = {
  locale: "fr" | "ar";
};

type ZoomedPosition = {
  title: string;
  description: string;
  image: string;
  alt: string;
  points?: readonly string[];
};

export default function SleepGuide({ locale }: SleepGuideProps) {
  const content = SLEEP_GUIDE[locale];
  const [checked, setChecked] = useState<boolean[]>(() => content.checklistItems.map(() => false));
  const [zoomedPosition, setZoomedPosition] = useState<ZoomedPosition | null>(null);
  const zoomDialogRef = useRef<HTMLDialogElement>(null);
  const checkedCount = checked.filter(Boolean).length;
  const progressLabel = content.checklistProgress
    .replace("{done}", String(checkedCount))
    .replace("{total}", String(content.checklistItems.length));

  useEffect(() => {
    const dialog = zoomDialogRef.current;
    if (zoomedPosition && dialog && !dialog.open) dialog.showModal();
  }, [zoomedPosition]);

  const toggleItem = (index: number) => {
    setChecked((items) => items.map((isChecked, itemIndex) => itemIndex === index ? !isChecked : isChecked));
  };

  const resetChecklist = () => setChecked(content.checklistItems.map(() => false));
  const closeZoom = () => {
    zoomDialogRef.current?.close();
    setZoomedPosition(null);
  };

  return (
    <main className="mx-auto max-w-7xl space-y-7 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 text-sm font-bold text-sapin underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sapin"
      >
        {locale === "ar" ? <ChevronRight size={17} aria-hidden="true" /> : <ChevronLeft size={17} aria-hidden="true" />}
        {content.backToDashboard}
      </Link>

      <section className="relative overflow-hidden rounded-[1.75rem] border border-sapin/10 bg-gradient-to-br from-white via-white to-aqua-soft p-5 shadow-doux sm:p-8 lg:grid lg:grid-cols-[1fr_19rem] lg:items-center lg:gap-6">
        <div className="relative z-10 max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-sapin">
            <Moon size={15} aria-hidden="true" />
            {content.eyebrow}
          </p>
          <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-sapin sm:text-4xl">
            {content.title}
          </h1>
          <p className="mt-3 max-w-xl leading-7 text-encre/75">{content.intro}</p>
        </div>
        <Image
          src="/images/modules/couchage.png"
          alt={content.heroAlt}
          width={400}
          height={400}
          priority
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 280px, 220px"
          className="relative mx-auto mt-3 h-52 w-56 object-contain sm:h-64 sm:w-64 lg:mt-0 lg:h-72 lg:w-72"
        />
      </section>

      <section aria-labelledby="sleep-safest-title" className="overflow-hidden rounded-3xl border-2 border-sapin/15 bg-menthe-soft/70 shadow-doux sm:grid sm:grid-cols-[1fr_auto] sm:items-center">
        <div className="flex items-start gap-4 p-5 sm:p-7">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-sapin">
            <ShieldCheck size={26} aria-hidden="true" />
          </span>
          <div>
            <h2 id="sleep-safest-title" className="font-serif text-xl font-semibold text-sapin sm:text-2xl">
              {content.safestTitle}
            </h2>
            <p className="mt-2 text-base font-semibold leading-7 text-encre/80">{content.safestText}</p>
          </div>
        </div>
        <Image
          src="/images/sleep/position-back.png"
          alt=""
          width={150}
          height={150}
          className="hidden h-28 w-32 object-contain sm:me-6 sm:block"
          aria-hidden="true"
        />
      </section>

      <section aria-labelledby="sleep-position-title" className="space-y-4">
        <h2 id="sleep-position-title" className="font-serif text-2xl font-semibold text-sapin">{content.positionTitle}</h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <article className="flex flex-col overflow-hidden rounded-3xl border border-sapin/15 bg-menthe-soft/50 shadow-doux">
            <button
              type="button"
              onClick={() => setZoomedPosition({
                title: content.backTitle,
                description: content.backText,
                image: "/images/sleep/position-back.png",
                alt: content.backImageAlt,
                points: content.backPoints,
              })}
              aria-label={`${content.zoomImage}: ${content.backTitle}`}
              className="sleep-image-trigger group relative block h-40 w-full overflow-hidden bg-white/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-sapin"
            >
              <Image
                src="/images/sleep/position-back.png"
                alt={content.backImageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="sleep-position-preview object-contain p-2"
              />
              <span className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-sapin shadow-sm sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                <ZoomIn size={15} aria-hidden="true" />
                {content.zoomImage}
              </span>
            </button>
            <div className="flex-1 p-5 sm:p-6">
              <span className="inline-flex rounded-full bg-menthe-soft px-3 py-1 text-xs font-extrabold text-sapin">
                <Check size={14} className="me-1" aria-hidden="true" />
                {content.recommended}
              </span>
              <h3 className="mt-3 font-serif text-xl font-semibold text-sapin">{content.backTitle}</h3>
              <p className="mt-2 text-sm leading-6 text-encre/75">{content.backText}</p>
              <ul className="mt-3 space-y-2">
                {content.backPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm leading-5 text-encre/75">
                    <Check size={16} className="mt-0.5 shrink-0 text-sapin" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {content.avoidPositions.map((position) => (
            <article key={position.title} className="flex flex-col overflow-hidden rounded-3xl border border-rose/25 bg-rose-soft/40 shadow-doux">
              <button
                type="button"
                onClick={() => setZoomedPosition({
                  title: position.title,
                  description: position.text,
                  image: position.image,
                  alt: position.alt,
                  points: position.points,
                })}
                aria-label={`${content.zoomImage}: ${position.title}`}
                className="sleep-image-trigger group relative block h-40 w-full overflow-hidden bg-white/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-sapin"
              >
                <Image
                  src={position.image}
                  alt={position.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="sleep-position-preview object-contain p-2"
                />
                <span className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-sapin shadow-sm sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                  <ZoomIn size={15} aria-hidden="true" />
                  {content.zoomImage}
                </span>
              </button>
              <div className="flex-1 p-4 sm:p-5">
                <p className="inline-flex items-center gap-1 rounded-full bg-white/85 px-3 py-1 text-xs font-extrabold text-rose">
                  <AlertCircle size={14} aria-hidden="true" />
                  {position.badge}
                </p>
                <h3 className="mt-3 font-serif text-lg font-semibold text-sapin">{position.title}</h3>
                <p className="mt-1 text-sm leading-6 text-encre/75">{position.text}</p>
                <ul className="mt-3 space-y-2">
                  {position.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm leading-5 text-encre/75">
                      <X size={16} className="mt-0.5 shrink-0 text-rose" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="sleep-checklist-title" className="rounded-3xl border border-sapin/10 bg-white p-5 shadow-doux sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 id="sleep-checklist-title" className="font-serif text-2xl font-semibold text-sapin">{content.checklistTitle}</h2>
            <p className="mt-1 text-sm leading-6 text-encre/65">{content.checklistIntro}</p>
          </div>
          {checkedCount > 0 && (
            <button
              type="button"
              onClick={resetChecklist}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-sapin/15 px-4 text-sm font-bold text-sapin transition hover:bg-aqua-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin"
            >
              <RotateCcw size={15} aria-hidden="true" />
              {content.resetChecklist}
            </button>
          )}
        </div>

        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between gap-3 text-sm font-bold text-sapin">
            <span aria-live="polite">{progressLabel}</span>
            <span>{Math.round((checkedCount / content.checklistItems.length) * 100)}%</span>
          </div>
          <div
            role="progressbar"
            aria-label={content.checklistTitle}
            aria-valuemin={0}
            aria-valuemax={content.checklistItems.length}
            aria-valuenow={checkedCount}
            className="h-2 overflow-hidden rounded-full bg-ciel-soft"
          >
            <div
              className="h-full rounded-full bg-sapin transition-[width] duration-300"
              style={{ width: `${(checkedCount / content.checklistItems.length) * 100}%` }}
            />
          </div>
        </div>

        <ul className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {content.checklistItems.map((item, index) => {
            const isChecked = checked[index];

            return (
              <li key={item.title}>
                <button
                  type="button"
                  aria-pressed={isChecked}
                  onClick={() => toggleItem(index)}
                  className={`group flex h-full w-full flex-col overflow-hidden rounded-2xl border text-start transition hover:-translate-y-0.5 hover:shadow-doux focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin ${
                    isChecked ? "border-sapin/40 bg-menthe-soft/60" : "border-sapin/10 bg-creme/30 hover:border-sapin/25"
                  }`}
                >
                  <span className="relative block h-32 w-full bg-white/75">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain p-2"
                    />
                    <span className={`absolute end-3 top-3 grid size-8 place-items-center rounded-full shadow-sm ${
                      isChecked ? "bg-sapin text-white" : "bg-white/90 text-sapin/40"
                    }`}>
                      <Check size={17} aria-hidden="true" />
                    </span>
                  </span>
                  <span className="flex flex-1 items-start gap-3 p-4">
                    <span>
                      <span className="flex items-center gap-2 font-bold text-sapin">
                        {"icon" in item && item.icon === "cigarette-off" && (
                          <CigaretteOff size={19} className="shrink-0 text-rose" aria-hidden="true" />
                        )}
                        {item.title}
                      </span>
                      <span className="mt-1 block text-sm leading-6 text-encre/70">{item.text}</span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {checkedCount === content.checklistItems.length && (
          <p aria-live="polite" className="mt-4 rounded-2xl bg-menthe-soft px-4 py-3 text-sm font-bold text-sapin">
            {content.checklistComplete}
          </p>
        )}
      </section>

      <details className="group rounded-3xl border border-sapin/10 bg-white p-5 shadow-doux sm:p-6">
        <summary className="cursor-pointer list-none font-serif text-lg font-semibold text-sapin marker:hidden [&::-webkit-details-marker]:hidden">
          {content.referenceTitle}
        </summary>
        <figure className="mt-4 border-t border-sapin/10 pt-4">
          <h2 className="mb-3 font-semibold text-sapin">{content.posterTitle}</h2>
          <Image
            src="/images/sleep/safe-sleep-guide.jpg"
            alt={content.posterAlt}
            width={768}
            height={1024}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="mx-auto max-h-[34rem] w-auto max-w-full rounded-2xl object-contain"
          />
          <figcaption className="mt-3 text-sm leading-6 text-encre/65">{content.posterCaption}</figcaption>
        </figure>
      </details>

      <aside className="rounded-2xl border border-sapin/10 bg-ciel-soft/70 p-5">
        <h2 className="font-bold text-sapin">{content.noteTitle}</h2>
        <p className="mt-1 text-sm leading-6 text-encre/75">{content.noteText}</p>
      </aside>

      {zoomedPosition && (
        <dialog
          ref={zoomDialogRef}
          aria-labelledby="zoomed-sleep-position-title"
          onClose={() => setZoomedPosition(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeZoom();
          }}
          className="fixed inset-0 m-auto max-h-[92vh] w-[min(94vw,58rem)] max-w-none overflow-y-auto rounded-3xl border-0 bg-white p-4 shadow-2xl backdrop:bg-encre/75 sm:p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-sapin/70">{content.positionTitle}</p>
              <h2 id="zoomed-sleep-position-title" className="mt-1 font-serif text-2xl font-semibold text-sapin">
                {zoomedPosition.title}
              </h2>
            </div>
            <button
              type="button"
              autoFocus
              onClick={closeZoom}
              aria-label={content.closeZoom}
              className="grid size-10 shrink-0 place-items-center rounded-full bg-ciel-soft text-sapin transition hover:bg-aqua focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <div className="relative mx-auto mt-4 h-[min(62vh,36rem)] w-full rounded-2xl bg-aqua-soft/40 [perspective:1200px]">
            <Image
              src={zoomedPosition.image}
              alt={zoomedPosition.alt}
              fill
              sizes="(max-width: 1024px) 94vw, 58rem"
              className="sleep-image-zoom object-contain p-3 sm:p-5"
            />
          </div>
          <p className="mt-4 leading-7 text-encre/80">{zoomedPosition.description}</p>
          {zoomedPosition.points && (
            <ul className="mt-3 space-y-2">
              {zoomedPosition.points.map((point) => (
                <li key={point} className="flex items-start gap-2 text-sm leading-6 text-encre/75">
                  {zoomedPosition.title === content.backTitle ? (
                    <Check size={17} className="mt-0.5 shrink-0 text-sapin" aria-hidden="true" />
                  ) : (
                    <X size={17} className="mt-0.5 shrink-0 text-rose" aria-hidden="true" />
                  )}
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}
        </dialog>
      )}
    </main>
  );
}
