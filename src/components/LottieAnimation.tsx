
"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import type { LottieProps } from "lottie-react";

const Lottie = dynamic<LottieProps>(
  () => import("lottie-react").then((mod) => mod.Lottie),
  { ssr: false }
);

export default function LottieAnimation({
  src,
  label,
  className = "",
}: {
  src: string;
  label: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;

    const io = new IntersectionObserver(([entry]) =>
      setInView(entry.isIntersecting)
    );

    io.observe(el);

    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} role="img" aria-label={label} className={className}>
      {inView && (
        <Lottie
          src={src}
          loop={!reduce}
          autoplay={!reduce}
        />
      )}
    </div>
  );
}
