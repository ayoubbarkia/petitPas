export type Sex = "boy" | "girl";
export type Season = "summer" | "winter" | "midseason";

/** Critères de filtrage communs à tout contenu. Vide = s'applique à tous. */
export interface ContentFilter {
  minMonths?: number; // âge minimum (inclus)
  maxMonths?: number; // âge maximum (exclu)
  sex?: Sex; // absent = tous
  season?: Season;
}

/** Blocs réutilisables pour composer une fiche. */
export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "steps"; title?: string; items: { text: string; image?: string }[] }
  | { type: "items"; title?: string; items: { label: string; note?: string; image?: string }[] }
  | { type: "callout"; tone: "info" | "warning" | "remember"; title?: string; items: string[] };

/** Une fiche = un titre + des blocs + un filtre + la source médicale. */
export interface ContentSheet extends ContentFilter {
  id: string;
  topic: string; // ex. "vetements"
  title: string;
  blocks: ContentBlock[];
  source?: string; // source médicale / officielle à renseigner
}

export type LocalizedSheets = Record<"fr" | "ar", ContentSheet[]>;
