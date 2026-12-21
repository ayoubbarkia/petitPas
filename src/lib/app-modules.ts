import type { Feature } from "@/data/features";

export const APP_MODULE_HREFS = {
  hygiene: "/hygiene",
  breastfeeding: "/modules/breastfeeding",
  feeding: "/modules/feeding",
  clothing: "/modules/clothing",
  sleep: "/modules/sleep",
  vaccines: "/modules/vaccines",
  advice: "/modules/advice",
} as const satisfies Record<Feature["key"], `/${string}`>;
