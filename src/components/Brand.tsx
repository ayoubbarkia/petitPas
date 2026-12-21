"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { fadeUp, floatLoop, floatTransition } from "../lib/auth-theme";
import { HeartIcon } from "./icons";
import LottieAnimation from "./LottieAnimation";

const ANIMATION = "/images/animations/Baby-loading.json";

/* Mobile: animated mascot above the card.
   CHANGÉ : plus petite (w-28 / sm:w-36). Si un vide reste visible au-dessus de la carte,
   augmentez le chevauchement : -mb-4 → -mb-8. */
export function TeddyMascot({ className = "" }: { className?: string }) {
  const t = useTranslations("auth");
  const reduce = useReducedMotion();

  return (
    <motion.div
      animate={reduce ? undefined : floatLoop}
      transition={reduce ? undefined : floatTransition}
      className={`relative z-20 mx-auto -mb-4 w-28 sm:w-36 ${className}`}
    >
      <LottieAnimation
        src={ANIMATION}
        label={t("mascotAlt")}
        className="aspect-square w-full"
      />

      <HeartIcon filled className="absolute -left-5 top-4 size-5 text-[#3fd0c4]" />
      <HeartIcon filled className="absolute -right-5 top-10 size-6 text-[#3fd0c4]" />
    </motion.div>
  );
}

/* Web: large illustration on the left.
   CHANGÉ : pt-24 → py-8 (plus de grand vide en haut). */
export function HeroPanel({ className = "" }: { className?: string }) {
  const t = useTranslations("auth");
  const reduce = useReducedMotion();

  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      animate="show"
      custom={0}
      className={`relative flex-col items-center justify-center px-8 py-8 text-center ${className}`}
    >
      <motion.div
        animate={reduce ? undefined : floatLoop}
        transition={reduce ? undefined : floatTransition}
        className="w-full max-w-md"
      >
        <LottieAnimation
          src={ANIMATION}
          label={t("heroAlt")}
          className="aspect-square w-full"
        />
      </motion.div>

      <h2 className="mt-2 flex items-center justify-center gap-2 bg-gradient-to-r from-[#1f6f6f] to-[#1db3ae] bg-clip-text text-3xl font-black text-transparent">
        {t("heroTitle")}
        <HeartIcon className="size-7 text-[#1db3ae]" />
      </h2>

      <p className="mt-3 max-w-xs text-[15px] leading-6 text-[#6f8582]">
        {t("heroText")}
      </p>

      <div className="mt-4 flex items-center gap-3 text-[#f18b91]" aria-hidden="true">
        <span className="h-px w-16 bg-[#f18b91]/50" />
        <HeartIcon filled className="size-4" />
        <span className="h-px w-16 bg-[#f18b91]/50" />
      </div>
    </motion.section>
  );
}