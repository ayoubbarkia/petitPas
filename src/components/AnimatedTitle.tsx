"use client";
import { useEffect, useRef } from "react";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const RISE = (delay = 0): [Keyframe[], KeyframeAnimationOptions] => [
  [{ opacity: 0, transform: "translateY(26px)" }, { opacity: 1, transform: "none" }],
  { duration: 800, delay, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" },
];

/** Fait apparaître ses enfants un par un au chargement. */
export function AnimatedTitle({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced()) return;
    Array.from(root.current?.children ?? []).forEach((c, n) => c.animate(...RISE(n * 140)));
  }, []);
  return <div ref={root}>{children}</div>;
}

/** Bouton qui apparaît au scroll et se laisse légèrement attirer par la souris. */
export function AnimatedButton({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || reduced()) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.animate(...RISE(150)); io.disconnect(); }
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const move = (e: React.PointerEvent) => {
    const el = root.current;
    if (!el || e.pointerType !== "mouse" || reduced()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.15;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.25;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };

  return (
    <div
      ref={root}
      onPointerMove={move}
      onPointerLeave={() => root.current && (root.current.style.transform = "")}
      className="inline-block transition-transform duration-200 ease-out"
    >
      {children}
    </div>
  );
}
