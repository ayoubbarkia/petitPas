export type LocalizedText = {
  fr: string;
  ar: string;
};

export type VaccinationMilestone = {
  ageMonths: number;
  ageLabel: LocalizedText;
  vaccines: ScheduledVaccine[];
  note?: LocalizedText;
};

export type ScheduledVaccine = {
  key: string;
  label: LocalizedText;
  catchUpPolicy?: {
    latestAgeMonths: number;
    minimumInterval?: { vaccineKey: string; days: number };
    source: { title: string; url: string; verifiedAt: string };
  };
};

export const TUNISIA_VACCINATION_CALENDAR: VaccinationMilestone[] = [
  {
    ageMonths: 0,
    ageLabel: { fr: "À la naissance", ar: "عند الولادة" },
    vaccines: [
      { key: "birth-bcg", label: { fr: "BCG — tuberculose", ar: "لقاح السلّ (BCG)" } },
      { key: "birth-hepb-0", label: { fr: "VHB-0 — hépatite B", ar: "الجرعة صفر من لقاح التهاب الكبد ب (VHB-0)" } },
    ],
    note: {
      fr: "La dose VHB-0 est prévue dans les 24 premières heures après la naissance.",
      ar: "تُعطى جرعة التهاب الكبد ب صفر خلال الساعات الأربع والعشرين الأولى بعد الولادة.",
    },
  },
  {
    ageMonths: 2,
    ageLabel: { fr: "2 mois", ar: "شهران" },
    vaccines: [
      { key: "2m-penta-1", label: { fr: "Pentavalent — dose 1 (DTC-Hib-HepB)", ar: "اللقاح الخماسي — الجرعة 1 (DTC-Hib-HepB)" } },
      { key: "2m-ipv-1", label: { fr: "Poliomyélite injectable — dose 1 (VPI)", ar: "شلل الأطفال بالحقن — الجرعة 1 (VPI)" } },
      { key: "2m-pcv-1", label: { fr: "Pneumocoque — dose 1 (PCV)", ar: "المكورات الرئوية — الجرعة 1 (PCV)" } },
    ],
  },
  {
    ageMonths: 3,
    ageLabel: { fr: "3 mois", ar: "3 أشهر" },
    vaccines: [
      { key: "3m-penta-2", label: { fr: "Pentavalent — dose 2", ar: "اللقاح الخماسي — الجرعة 2" } },
      { key: "3m-ipv-2", label: { fr: "Poliomyélite injectable — dose 2 (VPI)", ar: "شلل الأطفال بالحقن — الجرعة 2 (VPI)" } },
    ],
  },
  {
    ageMonths: 4,
    ageLabel: { fr: "4 mois", ar: "4 أشهر" },
    vaccines: [{ key: "4m-pcv-2", label: { fr: "Pneumocoque — dose 2 (PCV)", ar: "المكورات الرئوية — الجرعة 2 (PCV)" } }],
  },
  {
    ageMonths: 6,
    ageLabel: { fr: "6 mois", ar: "6 أشهر" },
    vaccines: [
      { key: "6m-penta-3", label: { fr: "Pentavalent — dose 3", ar: "اللقاح الخماسي — الجرعة 3" } },
      { key: "6m-ipv-3", label: { fr: "Poliomyélite injectable — dose 3 (VPI)", ar: "شلل الأطفال بالحقن — الجرعة 3 (VPI)" } },
    ],
  },
  {
    ageMonths: 11,
    ageLabel: { fr: "11 mois", ar: "11 شهرًا" },
    vaccines: [{ key: "11m-pcv-3", label: { fr: "Pneumocoque — dose 3 (PCV)", ar: "المكورات الرئوية — الجرعة 3 (PCV)" } }],
  },
  {
    ageMonths: 12,
    ageLabel: { fr: "12 mois", ar: "12 شهرًا" },
    vaccines: [
      { key: "12m-hepa-1", label: { fr: "Hépatite A — dose 1", ar: "التهاب الكبد أ — الجرعة 1" } },
      { key: "12m-rr-1", label: { fr: "Rougeole-rubéole — dose 1 (RR)", ar: "الحصبة والحصبة الألمانية — الجرعة 1 (RR)" } },
    ],
  },
  {
    ageMonths: 18,
    ageLabel: { fr: "18 mois", ar: "18 شهرًا" },
    vaccines: [
      { key: "18m-dtc-4", label: { fr: "Rappel diphtérie-tétanos-coqueluche (DTC)", ar: "جرعة تذكيرية ضد الدفتيريا والكزاز والسعال الديكي (DTC)" } },
      { key: "18m-rr-2", label: { fr: "Rougeole-rubéole — dose 2 (RR)", ar: "الحصبة والحصبة الألمانية — الجرعة 2 (RR)" } },
      { key: "18m-opv-4", label: { fr: "Poliomyélite orale — dose 4 (VPO)", ar: "شلل الأطفال بالفم — الجرعة 4 (VPO)" } },
      { key: "18m-hepa-2", label: { fr: "Hépatite A — dose 2", ar: "التهاب الكبد أ — الجرعة 2" } },
    ],
  },
];

export const TUNISIA_VACCINATION_SOURCES = {
  nationalCalendar:
    "https://santetunisie.rns.tn/fr/toutes-les-actualites/1242-calendrier-national-de-vaccination-novembre-2020",
  latestUpdate:
    "https://santetunisie.rns.tn/fr/toutes-les-actualites/2287-circulaires-n%C2%B048-du-23-12-2025-circulaires-hpv-et-mise-%C3%A0-jour-cnv-hepatite-a",
  updateDocument: "https://santetunisie.rns.tn/images/circ-calendrier-vax2ans-ar.pdf",
} as const;

export const VACCINATION_GUIDANCE_SOURCES = {
  whoImmunization: "https://www.who.int/news-room/fact-sheets/detail/immunization-coverage",
  cdcContraindications:
    "https://www.cdc.gov/vaccines/hcp/imz-best-practices/contraindications-precautions.html",
  cdcSideEffects: "https://www.cdc.gov/vaccines/basics/possible-side-effects.html",
} as const;
