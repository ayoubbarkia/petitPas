"use client";

import { motion } from "framer-motion";
import { babyFont, fadeUp, ui } from "../lib/auth-theme";
import { Backdrop } from "./Decor";
import { HeroPanel, TeddyMascot } from "./Brand";

/** Même cadre que AuthForm (fond, illustration, mascotte, carte) pour les pages annexes. */
export default function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${babyFont.variable} ${ui.page}`}>
      <div className={ui.frame}>
        <Backdrop />
        <div className={ui.grid}>
          <HeroPanel className="hidden lg:flex" />

          <section className="relative flex flex-col items-center justify-start px-4 pb-4 pt-0 lg:justify-center lg:px-10 lg:py-6">
            <TeddyMascot className="lg:hidden" />
            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0.15} className={ui.card}>
              {children}
            </motion.div>
          </section>
        </div>
      </div>
    </div>
  );
}

/** Pastille ronde dégradée avec une icône au centre. */
export function AuthBadge({ children }: { children: React.ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-[#3fd0c4] to-[#1db3ae] text-white shadow-lg shadow-[#39aaa8]/30 [&>svg]:size-8"
    >
      {children}
    </div>
  );
}
