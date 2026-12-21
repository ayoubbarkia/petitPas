"use client";

import { useActionState } from "react";
import { useLocale } from "next-intl";
import { Check, RotateCcw, Save } from "lucide-react";
import { saveVaccineRecordAction, type VaccineRecordState } from "@/app/[locale]/(app)/modules/[module]/progress/actions";

type VaccineDoseFormProps = {
  vaccineKey: string;
  administeredAt: string | null;
  birthDate: string;
  today: string;
  labels: {
    date: string;
    save: string;
    update: string;
    remove: string;
    confirmRemove: string;
    saving: string;
    saved: string;
    invalidDate: string;
    futureDate: string;
    invalidVaccine: string;
    babyMissing: string;
    invalidRequest: string;
  };
};

const ERROR_KEYS = [
  "invalidDate",
  "futureDate",
  "invalidVaccine",
  "babyMissing",
  "invalidRequest",
] as const;

export default function VaccineDoseForm({
  vaccineKey,
  administeredAt,
  birthDate,
  today,
  labels,
}: VaccineDoseFormProps) {
  const locale = useLocale();
  const [state, formAction, pending] = useActionState(
    saveVaccineRecordAction.bind(null, locale),
    undefined as VaccineRecordState,
  );
  const error = ERROR_KEYS.find((key) => state?.error === key);

  return (
    <form action={formAction} className="mt-3 flex flex-wrap items-end gap-2">
      <input type="hidden" name="vaccineKey" value={vaccineKey} />
      <label className="min-w-36 flex-1 text-xs font-semibold text-encre/65">
        {labels.date}
        <input
          type="date"
          name="administeredAt"
          required
          min={birthDate}
          max={today}
          defaultValue={administeredAt ?? today}
          aria-label={labels.date}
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
        {administeredAt ? <Save size={15} aria-hidden="true" /> : <Check size={15} aria-hidden="true" />}
        {pending ? labels.saving : administeredAt ? labels.update : labels.save}
      </button>
      {administeredAt && (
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
      {error && <p role="alert" className="w-full text-xs font-medium text-rose">{labels[error]}</p>}
      {state?.success && <p role="status" className="w-full text-xs font-semibold text-emerald-700">{labels.saved}</p>}
    </form>
  );
}
