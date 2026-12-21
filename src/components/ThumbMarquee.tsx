"use client";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { FEATURES } from "@/data/features";

/** Bandeau de vignettes qui défile tout seul (mobile), façon liste de partenaires. */
export default function ThumbMarquee({ active, onSelect }: { active: number; onSelect: (i: number) => void }) {
  const t = useTranslations("features");
  const track = useRef<HTMLUListElement>(null);
  const anim = useRef<Animation | null>(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true); // pas d'animation : simple rangée défilable
      return;
    }
    const rtl = getComputedStyle(el).direction === "rtl";
    const a = el.animate(
      [{ transform: "translateX(0)" }, { transform: `translateX(${rtl ? 50 : -50}%)` }],
      { duration: 24000, iterations: Infinity, easing: "linear" },
    );
    anim.current = a;
    return () => a.cancel();
  }, []);

  const pause = () => anim.current?.pause();
  const play = () => anim.current?.play();

  return (
    <div
      onPointerEnter={pause}
      onPointerDown={pause}
      onPointerLeave={play}
      onPointerUp={play}
      onPointerCancel={play}
      className={`w-full min-w-0 max-w-full px-2 py-4 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] sm:hidden ${still ? "overflow-x-auto" : "overflow-hidden"}`}
    >
      <ul ref={track} className="flex w-max">
        {[0, 1].map((copy) =>
          FEATURES.map((x, n) => (
            <li key={`${copy}-${x.key}`} className="me-3" aria-hidden={copy === 1 || undefined}>
              <button
                type="button"
                onClick={() => onSelect(n)}
                tabIndex={copy === 1 ? -1 : 0}
                aria-label={t(x.key)}
                aria-pressed={n === active}
                className={`${x.thumb} flex size-14 items-center justify-center rounded-2xl text-sapin transition duration-300 ${n === active ? "scale-105 ring-2 ring-sapin" : "opacity-85"}`}
              >
                <x.Icon size={26} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </li>
          )),
        )}
      </ul>
    </div>
  );
}