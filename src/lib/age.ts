export interface BabyAge {
  totalDays: number;
  totalMonths: number; // mois révolus
  unit: "days" | "weeks" | "months" | "years";
  value: number;
}

/** Calcule l'âge du bébé à partir de sa date de naissance. */
export function computeAge(birthDate: Date, now = new Date()): BabyAge {
  const totalDays = Math.max(0, Math.floor((now.getTime() - birthDate.getTime()) / 86_400_000));
  let totalMonths =
    (now.getFullYear() - birthDate.getFullYear()) * 12 + (now.getMonth() - birthDate.getMonth());
  if (now.getDate() < birthDate.getDate()) totalMonths -= 1;
  totalMonths = Math.max(0, totalMonths);

  if (totalDays < 14) return { totalDays, totalMonths, unit: "days", value: totalDays };
  if (totalMonths < 2 && totalDays < 56) return { totalDays, totalMonths, unit: "weeks", value: Math.floor(totalDays / 7) };
  if (totalMonths < 24) return { totalDays, totalMonths, unit: "months", value: totalMonths };
  return { totalDays, totalMonths, unit: "years", value: Math.floor(totalMonths / 12) };
}
