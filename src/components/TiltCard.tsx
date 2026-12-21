"use client";
import { useEffect, useRef, useState } from "react";

/** Carte (élément <li>) avec apparition au scroll et inclinaison 3D au survol. */
export default function TiltCard({
  children,
  className = "",
  itemClassName = "",
}: {
  children: React.ReactNode;
  className?: string;
  itemClassName?: string;
}) {
  const li = useRef<HTMLLIElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const glare = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = li.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const move = (e: React.PointerEvent) => {
    const c = card.current, g = glare.current;
    if (!c || !g || e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    c.style.transform = `rotateY(${(x - 0.5) * 14}deg) rotateX(${(0.5 - y) * 14}deg) scale(1.03)`;
    g.style.opacity = "1";
    g.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,.55), transparent 55%)`;
  };
  const leave = () => {
    if (card.current) card.current.style.transform = "";
    if (glare.current) glare.current.style.opacity = "0";
  };

  return (
    <li
      ref={li}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${shown ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"} ${itemClassName}`}
    >
      <div
        ref={card}
        onPointerMove={move}
        onPointerLeave={leave}
        className={`${className} relative h-full overflow-hidden transition-transform duration-200 ease-out will-change-transform`}
      >
        {children}
        <div ref={glare} className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300" aria-hidden="true" />
      </div>
    </li>
  );
}
