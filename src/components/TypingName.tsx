"use client";

import { useEffect, useState } from "react";

export default function TypingName({ name }: { name: string }) {
  const [visibleName, setVisibleName] = useState("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisibleName(name);
      return;
    }

    const characters = Array.from(name);
    if (characters.length === 0) {
      setVisibleName(name);
      return;
    }

    let visibleCharacters = 0;
    const interval = window.setInterval(() => {
      visibleCharacters += 1;
      setVisibleName(characters.slice(0, visibleCharacters).join(""));

      if (visibleCharacters >= characters.length) {
        window.clearInterval(interval);
      }
    }, 75);

    return () => window.clearInterval(interval);
  }, [name]);

  return (
    <span>
      {visibleName}
      <span className="ms-1 inline-block h-[0.85em] w-0.5 translate-y-[0.08em] bg-sapin motion-safe:animate-pulse" aria-hidden="true" />
    </span>
  );
}
