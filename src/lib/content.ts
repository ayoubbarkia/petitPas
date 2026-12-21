import type { ContentFilter, ContentSheet, Sex } from "@/types/content";

export interface BabyContext {
  ageMonths: number;
  sex: Sex;
}

/** Garde uniquement les contenus pertinents pour ce bébé. */
export function matchesBaby(filter: ContentFilter, baby: BabyContext): boolean {
  if (filter.minMonths !== undefined && baby.ageMonths < filter.minMonths) return false;
  if (filter.maxMonths !== undefined && baby.ageMonths >= filter.maxMonths) return false;
  if (filter.sex && filter.sex !== baby.sex) return false;
  return true;
}

export function filterSheets(sheets: ContentSheet[], baby: BabyContext) {
  return sheets.filter((s) => matchesBaby(s, baby));
}
