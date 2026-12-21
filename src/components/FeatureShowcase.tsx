"use client";
import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, Baby, Heart, Sparkles } from "lucide-react";
import { FEATURES } from "@/data/features";
import ThumbMarquee from "./ThumbMarquee";

export default function FeatureShowcase() {
  const t = useTranslations();
  const [i, setI] = useState(0);
  const f = FEATURES[i];
  const go = (d: number) => setI((i + d + FEATURES.length) % FEATURES.length);

  return (
    <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-2 sm:gap-8">
      <div className="min-w-0">
        <div className={`relative mx-auto h-64 w-full max-w-md overflow-hidden rounded-[2rem] ${f.thumb} sm:h-[22rem] lg:h-[26rem]`}>
          <div className="absolute inset-[10%] rounded-full bg-white/50" aria-hidden="true" />
          <div
            className="absolute inset-[18%] rounded-full opacity-55 blur-sm transition-colors duration-700"
            style={{ backgroundColor: f.hex }}
            aria-hidden="true"
          />
          <div key={f.key} className="module-image-enter absolute inset-0">
            <Image
              src={f.image}
              alt={t(`features.${f.key}`)}
              fill
              priority={i === 0}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 560px"
              className="module-image-float object-contain p-3 sm:p-5"
            />
          </div>
        </div>
      </div>

      <div className="min-w-0 text-center sm:text-start" aria-live="polite">
        <div className="mb-4 flex justify-center gap-2 sm:justify-start" aria-hidden="true">
          {[Baby, Heart, Sparkles].map((I, n) => (
            <span key={n} className="flex size-10 items-center justify-center rounded-full bg-white/85 text-sapin">
              <I size={20} strokeWidth={1.75} />
            </span>
          ))}
        </div>
        <p className="mb-5 text-base font-medium">{t("home.lovedBy")}</p>
        <div className="flex items-center justify-center gap-3 sm:justify-start">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/90 text-sapin" aria-hidden="true">
            <f.Icon size={26} strokeWidth={1.75} />
          </span>
          <h2 className="font-serif text-2xl font-medium text-sapin min-[420px]:text-3xl sm:text-4xl">{t(`features.${f.key}`)}</h2>
        </div>
        <p className="mx-auto mt-3 max-w-sm text-base leading-7 sm:mx-0">{t(`featureText.${f.key}`)}</p>
      </div>

      <div className="flex min-w-0 flex-col items-center gap-5 sm:col-span-2 sm:flex-row sm:justify-between sm:gap-3">
        <ThumbMarquee active={i} onSelect={setI} />
        <ul className="hidden min-w-0 flex-1 items-center justify-center gap-2 px-1 py-2 sm:flex">
          {FEATURES.map((x, n) => (
            <li key={x.key}>
              <button
                type="button"
                onClick={() => setI(n)}
                aria-label={t(`features.${x.key}`)}
                aria-pressed={n === i}
                className={`${x.thumb} flex size-14 shrink-0 items-center justify-center rounded-2xl text-sapin transition duration-300 ${n === i ? "scale-105 shadow-lg ring-2 ring-sapin" : "opacity-90 ring-1 ring-white/80 hover:-translate-y-1 hover:opacity-100"}`}
              >
                <x.Icon size={26} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
        <div className="flex shrink-0 gap-2">
          {([-1, 1] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => go(d)}
              aria-label={t(d < 0 ? "home.prev" : "home.next")}
              className="flex size-12 shrink-0 items-center justify-center rounded-full border border-sapin/60 bg-white/40 text-sapin transition hover:bg-white/80 active:scale-95"
            >
              {d < 0 ? <ArrowLeft size={20} className="rtl:-scale-x-100" /> : <ArrowRight size={20} className="rtl:-scale-x-100" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}