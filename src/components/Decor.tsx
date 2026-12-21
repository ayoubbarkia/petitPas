"use client";

import { motion, useReducedMotion } from "framer-motion";
import { HeartIcon, StarIcon } from "./icons";

export function Cloud({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 100"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <circle cx="58" cy="62" r="28" />
      <circle cx="100" cy="46" r="38" />
      <circle cx="146" cy="62" r="28" />
      <rect x="30" y="62" width="145" height="30" rx="15" />
    </svg>
  );
}

const SPARKS = [
  { kind: "star", cls: "left-[6%] top-[14%] size-6 text-[#ffd45c]", delay: 0 },
  { kind: "heart", cls: "right-[8%] top-[30%] size-5 text-[#f6a5ac]", delay: 0.6 },
  { kind: "star", cls: "left-[12%] bottom-[22%] size-7 text-[#ffd45c]", delay: 1.2 },
  { kind: "heart", cls: "right-[14%] bottom-[12%] size-6 text-[#f6a5ac]", delay: 0.3 },
  { kind: "star", cls: "right-[40%] top-[8%] size-4 text-[#ffd45c]", delay: 0.9 },
] as const;

/** Soft glows + clouds + stars + hearts. Same on mobile and web. */
export function Backdrop() {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* soft color glows */}
      <div className="absolute -left-24 top-1/4 size-80 rounded-full bg-[#7fe3d8]/30 blur-3xl" />
      <div className="absolute -right-20 bottom-10 size-72 rounded-full bg-[#f9b8be]/30 blur-3xl" />

      <Cloud className="absolute -left-10 top-24 w-48 text-white/70" />
      <Cloud className="absolute -right-12 top-10 w-56 text-white/60" />
      <Cloud className="absolute -bottom-6 -left-8 w-72 text-white/80" />
      <Cloud className="absolute -bottom-8 right-[8%] w-80 text-white/80" />

      {SPARKS.map((s, i) => (
        <motion.span
          key={i}
          className={`absolute ${s.cls}`}
          animate={
            reduce ? undefined : { opacity: [0.55, 1, 0.55], scale: [1, 1.15, 1] }
          }
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: s.delay,
            ease: "easeInOut",
          }}
        >
          {s.kind === "star" ? (
            <StarIcon className="size-full" />
          ) : (
            <HeartIcon filled className="size-full" />
          )}
        </motion.span>
      ))}
    </div>
  );
}