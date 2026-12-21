"use client";

import { useActionState } from "react";
import { useLocale } from "next-intl";
import { CalendarDays, RotateCcw, Save } from "lucide-react";
import {
  saveNextVaccineAppointmentAction,
  type VaccineAppointmentState,
} from "@/app/[locale]/(app)/modules/[module]/progress/actions";

type VaccineAppointmentFormProps = {
  vaccineKey: string;
  suggestedDate: string;
  scheduledDate: string | null;
  scheduledTime: string | null;
  today: string;
  labels: {
    date: string;
    time: string;
    description: string;
    save: string;
    update: string;
    remove: string;
    confirmRemove: string;
    saving: string;
    saved: string;
    invalidDate: string;
    pastDate: string;
    invalidVaccine: string;
    notNextDose: string;
    babyMissing: string;
    invalidRequest: string;
  };
};

const ERROR_KEYS = [
  "invalidDate",
  "pastDate",
  "invalidVaccine",
  "notNextDose",
  "babyMissing",
  "invalidRequest",
] as const;

export default function VaccineAppointmentForm({
  vaccineKey,
  suggestedDate,
  scheduledDate,
  scheduledTime,
  today,
  labels,
}: VaccineAppointmentFormProps) {
  const locale = useLocale();
  const [state, formAction, pending] = useActionState(
    saveNextVaccineAppointmentAction.bind(null, locale),
    undefined as VaccineAppointmentState,
  );
  const error = ERROR_KEYS.find((key) => state?.error === key);

  return (
    <form action={formAction} className="mt-4 rounded-2xl bg-aqua-soft/50 p-4">
      <input type="hidden" name="vaccineKey" value={vaccineKey} />
      <p className="text-xs leading-5 text-encre/65">{labels.description}</p>
      <div className="mt-3 flex flex-wrap items-end gap-2">
        <label className="min-w-40 flex-1 text-xs font-semibold text-encre/70">
          {labels.date}
          <input
            type="date"
            name="scheduledAt"
            required
            min={today}
            defaultValue={scheduledDate ?? suggestedDate}
            aria-label={labels.date}
            aria-invalid={Boolean(error)}
            className="mt-1 min-h-10 w-full rounded-xl border border-sapin/15 bg-white px-3 text-sm text-encre outline-none focus:border-sapin focus:ring-4 focus:ring-sapin/10 aria-[invalid=true]:border-rose"
          />
        </label>
        <label className="min-w-32 flex-1 text-xs font-semibold text-encre/70">
          {labels.time}
          <input
            type="time"
            name="scheduledTime"
            required
            defaultValue={scheduledTime ?? "09:00"}
            aria-label={labels.time}
            aria-invalid={Boolean(error)}
            className="mt-1 min-h-10 w-full rounded-xl border border-sapin/15 bg-white px-3 text-sm text-encre outline-none focus:border-sapin focus:ring-4 focus:ring-sapin/10 aria-[invalid=true]:border-rose"
          />
        </label>
        <button
          type="submit"
          name="intent"
          value="save"
          disabled={pending}
          className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-sapin px-4 text-xs font-bold text-white transition hover:bg-sapin-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin disabled:cursor-wait disabled:opacity-60"
        >
          {scheduledDate ? <Save size={15} aria-hidden="true" /> : <CalendarDays size={15} aria-hidden="true" />}
          {pending ? labels.saving : scheduledDate ? labels.update : labels.save}
        </button>
        {scheduledDate && (
          <button
            type="submit"
            name="intent"
            value="remove"
            disabled={pending}
            onClick={(event) => {
              if (!window.confirm(labels.confirmRemove)) event.preventDefault();
            }}
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-sapin/15 bg-white px-3 text-xs font-semibold text-encre/70 transition hover:bg-rose-soft/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin disabled:cursor-wait disabled:opacity-60"
          >
            <RotateCcw size={14} aria-hidden="true" />
            {labels.remove}
          </button>
        )}
      </div>
      {error && <p role="alert" className="mt-2 text-xs font-medium text-rose">{labels[error]}</p>}
      {state?.success && <p role="status" className="mt-2 text-xs font-semibold text-emerald-700">{labels.saved}</p>}
    </form>
  );
}
