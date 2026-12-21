import { Nunito } from "next/font/google";
import type { Variants } from "framer-motion";

/* ------------------------------------------------------------------ */
/*  Single typeface (mobile + web)                                     */
/* ------------------------------------------------------------------ */
export const babyFont = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-baby",
  display: "swap",
});

/* ------------------------------------------------------------------ */
/*  Shared classes: every color lives here                             */
/*  teal #3fd0c4 / #1db3ae / #55bdb3 · pink #f18b91                    */
/*  cream #fff3ed · mint #d4f4ef · text #393b46                        */
/* ------------------------------------------------------------------ */
export const ui = {
  // CHANGÉ : plus de marges autour (lg:p-6 supprimé), la page remplit toute la zone sous la navbar
  page: "flex w-full flex-1 font-[family-name:var(--font-baby)] text-[#393b46]",

  // CHANGÉ : le grand conteneur arrondi (max-w-6xl, coins, ombre, anneau) est supprimé.
  // Le dégradé occupe maintenant toute la largeur de l'écran.
 frame:
  "relative isolate flex w-full items-start overflow-hidden bg-gradient-to-br from-[COULEUR-ROSE] via-[#f4fbfa] to-[#d4f4ef]",
  // CHANGÉ : le contenu reste centré et lisible (max-w-6xl) mais sans cadre visible
  grid: "relative z-10 mx-auto grid w-full max-w-6xl lg:grid-cols-[1.1fr_1fr] lg:items-center",

  card: "relative w-full max-w-md rounded-[28px] bg-white/80 p-4 shadow-[0_24px_70px_rgba(57,170,168,0.22)] ring-1 ring-white/80 backdrop-blur-xl sm:p-5",

  title:
    "text-[28px] font-black leading-tight text-[#1f6f6f] sm:text-3xl",
  subtitle: "mt-1 text-[15px] text-[#6f8582]",

  /* fields */
  fieldIcon:
    "pointer-events-none absolute inset-y-0 left-4 flex items-center text-[#6f8582]",
  input:
    "h-12 w-full rounded-full border border-[#dcece9] bg-white/90 pl-12 text-[15px] text-[#393b46] shadow-sm placeholder:text-[#8a9a97] outline-none transition-all duration-300 focus:border-[#55bdb3] focus:bg-white focus:ring-4 focus:ring-[#55bdb3]/15 aria-[invalid=true]:border-rose-400 aria-[invalid=true]:focus:ring-rose-300/20",
  error: "mt-1.5 px-4 text-sm text-rose-500",

  /* buttons */
  primaryButton:
    "flex h-14 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#3fd0c4] to-[#1db3ae] text-base font-extrabold text-white shadow-lg shadow-[#39aaa8]/30 transition-shadow hover:shadow-xl hover:shadow-[#39aaa8]/40 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#55bdb3]/30 disabled:cursor-not-allowed disabled:opacity-60",
  socialButton:
    "flex h-12 items-center justify-center rounded-full border border-[#dcece9] bg-white/90 shadow-sm transition-colors hover:border-[#55bdb3] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#55bdb3]/20",

  link: "font-bold text-[#1db3ae] underline-offset-4 hover:underline",
} as const;

/* ------------------------------------------------------------------ */
/*  Shared animations                                                  */
/* ------------------------------------------------------------------ */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: "easeOut" },
  }),
};

export const floatLoop = { y: [0, -10, 0] };

export const floatTransition = {
  duration: 4,
  repeat: Infinity,
  ease: "easeInOut",
} as const;

export const buttonMotion = {
  whileHover: { scale: 1.02 },
  whileTap: { scale: 0.98 },
} as const;