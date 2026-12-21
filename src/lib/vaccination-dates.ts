import {
  TUNISIA_VACCINATION_CALENDAR,
  type ScheduledVaccine,
} from "@/data/vaccination-calendar";

export type DoseTimingStatus =
  | "upcoming"
  | "recommended"
  | "tolerated-delay"
  | "exceeded-delay"
  | "needs-clinical-review";

export function getMilestoneDueDate(birthDate: Date, ageMonths: number) {
  const targetMonth = new Date(
    Date.UTC(birthDate.getUTCFullYear(), birthDate.getUTCMonth() + ageMonths, 1),
  );
  const lastDay = new Date(
    Date.UTC(targetMonth.getUTCFullYear(), targetMonth.getUTCMonth() + 1, 0),
  ).getUTCDate();

  return new Date(
    Date.UTC(
      targetMonth.getUTCFullYear(),
      targetMonth.getUTCMonth(),
      Math.min(birthDate.getUTCDate(), lastDay),
    ),
  );
}

export function getMilestoneDateRange(
  birthDate: Date,
  ageMonths: number,
  nextAgeMonths?: number,
) {
  const startDate = getMilestoneDueDate(birthDate, ageMonths);
  if (nextAgeMonths === undefined) return { startDate, endDate: null };
  if (nextAgeMonths <= ageMonths) {
    throw new Error("The next vaccination milestone must be later than the current milestone");
  }

  const endDate = getMilestoneDueDate(birthDate, nextAgeMonths);
  endDate.setUTCDate(endDate.getUTCDate() - 1);
  return { startDate, endDate };
}

function validateCatchUpPolicy(vaccine: ScheduledVaccine, recommendedAgeMonths: number) {
  const policy = vaccine.catchUpPolicy;
  if (!policy) return;
  if (!policy.source.title || !policy.source.url || !policy.source.verifiedAt) {
    throw new Error(`Catch-up policy for ${vaccine.key} is missing its official source`);
  }
  if (
    !Number.isInteger(policy.latestAgeMonths) ||
    policy.latestAgeMonths < recommendedAgeMonths
  ) {
    throw new Error(`Catch-up policy for ${vaccine.key} has an invalid age limit`);
  }
  const sourceUrl = new URL(policy.source.url);
  const isOfficialMinistryHost =
    sourceUrl.hostname === "santetunisie.rns.tn" ||
    sourceUrl.hostname.endsWith(".santetunisie.rns.tn");
  const verifiedAt = Date.parse(policy.source.verifiedAt);
  if (
    sourceUrl.protocol !== "https:" ||
    !isOfficialMinistryHost ||
    !Number.isFinite(verifiedAt) ||
    verifiedAt > Date.now()
  ) {
    throw new Error(`Catch-up policy for ${vaccine.key} has invalid source metadata`);
  }
  if (
    policy.minimumInterval &&
    (!Number.isInteger(policy.minimumInterval.days) ||
      policy.minimumInterval.days < 1 ||
      !policy.minimumInterval.vaccineKey ||
      policy.minimumInterval.vaccineKey === vaccine.key)
  ) {
    throw new Error(`Catch-up policy for ${vaccine.key} has an invalid minimum interval`);
  }
  if (policy.minimumInterval) {
    const previousDoseAge = TUNISIA_VACCINATION_CALENDAR.find((milestone) =>
      milestone.vaccines.some(
        (scheduledDose) => scheduledDose.key === policy.minimumInterval?.vaccineKey,
      ),
    )?.ageMonths;
    if (previousDoseAge === undefined || previousDoseAge >= recommendedAgeMonths) {
      throw new Error(`Catch-up policy for ${vaccine.key} must reference an earlier scheduled dose`);
    }
  }
}

export function getEarliestEligibleDoseDate({
  vaccine,
  birthDate,
  recommendedAgeMonths,
  dueDate,
  previousDoseDate,
}: {
  vaccine: ScheduledVaccine;
  birthDate: Date;
  recommendedAgeMonths: number;
  dueDate?: Date;
  previousDoseDate: Date | null;
}) {
  const scheduledDate = dueDate ?? getMilestoneDueDate(birthDate, recommendedAgeMonths);
  validateCatchUpPolicy(vaccine, recommendedAgeMonths);
  const minimumInterval = vaccine.catchUpPolicy?.minimumInterval;
  if (!minimumInterval) return scheduledDate;
  if (!previousDoseDate) return null;

  const intervalDate = new Date(previousDoseDate);
  intervalDate.setUTCDate(intervalDate.getUTCDate() + minimumInterval.days);
  return intervalDate > scheduledDate ? intervalDate : scheduledDate;
}

export function getDoseTimingStatus({
  vaccine,
  birthDate,
  dueDate,
  recommendedAgeMonths,
  today,
  previousDoseDate,
}: {
  vaccine: ScheduledVaccine;
  birthDate: Date;
  dueDate: Date;
  recommendedAgeMonths: number;
  today: Date;
  previousDoseDate: Date | null;
}): DoseTimingStatus {
  const todayKey = toDateKey(today);
  const dueDateKey = toDateKey(dueDate);
  const policy = vaccine.catchUpPolicy;
  if (!policy) {
    if (todayKey < dueDateKey) return "upcoming";
    return todayKey === dueDateKey ? "recommended" : "needs-clinical-review";
  }

  const eligibleDate = getEarliestEligibleDoseDate({
    vaccine,
    birthDate,
    recommendedAgeMonths,
    dueDate,
    previousDoseDate,
  });
  const latestAllowedDate = getMilestoneDueDate(birthDate, policy.latestAgeMonths);
  const latestAllowedKey = toDateKey(latestAllowedDate);
  const eligibleKey = eligibleDate ? toDateKey(eligibleDate) : null;
  if (eligibleKey && eligibleKey > latestAllowedKey) return "needs-clinical-review";
  if (todayKey > latestAllowedKey) return "exceeded-delay";
  if (todayKey < dueDateKey) return "upcoming";
  if (!eligibleKey) return "needs-clinical-review";
  if (todayKey < eligibleKey) return "upcoming";
  if (todayKey === dueDateKey) return "recommended";

  return "tolerated-delay";
}

export function toDateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function getDateKeyInTimeZone(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const part = (type: "year" | "month" | "day") =>
    parts.find((item) => item.type === type)?.value;
  const year = part("year");
  const month = part("month");
  const day = part("day");
  if (!year || !month || !day) throw new Error("Unable to determine local calendar date");
  return `${year}-${month}-${day}`;
}

export function getDateTimeInTimeZone(dateKey: string, time: string, timeZone: string) {
  const dateMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
  const timeMatch = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time);
  if (!dateMatch || !timeMatch) throw new RangeError("Invalid local date or time");

  const [, yearText, monthText, dayText] = dateMatch;
  const [, hourText, minuteText] = timeMatch;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  const hour = Number(hourText);
  const minute = Number(minuteText);
  const localTimestamp = Date.UTC(year, month - 1, day, hour, minute);
  const normalizedDate = new Date(Date.UTC(year, month - 1, day));
  if (
    normalizedDate.toISOString().slice(0, 10) !== dateKey ||
    normalizedDate.getUTCFullYear() !== year ||
    normalizedDate.getUTCMonth() + 1 !== month ||
    normalizedDate.getUTCDate() !== day
  ) {
    throw new RangeError("Invalid local date or time");
  }

  const formatter = new Intl.DateTimeFormat("en", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });
  let timestamp = localTimestamp;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const parts = formatter.formatToParts(new Date(timestamp));
    const part = (type: Intl.DateTimeFormatPartTypes) =>
      Number(parts.find((item) => item.type === type)?.value);
    const representedAsUtc = Date.UTC(
      part("year"),
      part("month") - 1,
      part("day"),
      part("hour"),
      part("minute"),
      part("second"),
    );
    const adjusted = localTimestamp - (representedAsUtc - timestamp);
    if (adjusted === timestamp) break;
    timestamp = adjusted;
  }

  const result = new Date(timestamp);
  const roundTripDate = getDateKeyInTimeZone(result, timeZone);
  const roundTripTime = formatter
    .formatToParts(result)
    .filter((part) => part.type === "hour" || part.type === "minute")
    .map((part) => part.value)
    .join(":");
  if (roundTripDate !== dateKey || roundTripTime !== time) {
    throw new RangeError("Local date and time do not exist in the specified time zone");
  }
  return result;
}

export function addCalendarDays(dateKey: string, days: number) {
  const date = new Date(`${dateKey}T00:00:00.000Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return toDateKey(date);
}

