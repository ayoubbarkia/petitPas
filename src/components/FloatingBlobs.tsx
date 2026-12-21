"use client";
import { useEffect, useRef } from "react";

const BLOBS = [
  { cls: "-start-16 top-4 size-64 bg-white/35", dx: 30, dy: 20, ms: 9000 },
  { cls: "-bottom-24 end-10 size-80 bg-white/30", dx: -40, dy: -25, ms: 12000 },
  { cls: "start-1/3 top-10 size-28 bg-rose/30", dx: 20, dy: 35, ms: 7000 },
  { cls: "end-1/4 top-1/3 size-20 bg-lilas/40", dx: -25, dy: 25, ms: 8000 },
  { cls: "start-10 bottom-8 size-24 bg-menthe/50", dx: 25, dy: -30, ms: 10000 },
] as const;

/** Bulles pastel qui flottent doucement en fond. */
export default function FloatingBlobs() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const anims = Array.from(root.current?.children ?? []).map((node, n) =>
      node.animate(
        [{ transform: "translate(0,0) scale(1)" }, { transform: `translate(${BLOBS[n].dx}px,${BLOBS[n].dy}px) scale(1.08)` }],
        { duration: BLOBS[n].ms, direction: "alternate", iterations: Infinity, easing: "ease-in-out" },
      ),
    );
    return () => anims.forEach((a) => a.cancel());
  }, []);

  return (
    <div ref={root} className="absolute inset-0" aria-hidden="true">
      {BLOBS.map((b, n) => (
        <div key={n} className={`absolute rounded-full ${b.cls}`} />
      ))}
    </div>
  );
}
