"use client";

import { CalendarClock } from "lucide-react";

type CalendarReminderButtonProps = {
  date: string;
  title: string;
  description: string;
  filename: string;
  eventId: string;
  label: string;
};

function escapeCalendarText(value: string) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

export default function CalendarReminderButton({
  date,
  title,
  description,
  filename,
  eventId,
  label,
}: CalendarReminderButtonProps) {
  function downloadReminder() {
    const end = new Date(`${date}T00:00:00.000Z`);
    end.setUTCDate(end.getUTCDate() + 1);
    const dateStamp = new Date().toISOString().replace(/[-:]|\.\d{3}/g, "");
    const startText = date.replace(/-/g, "");
    const endText = end.toISOString().slice(0, 10).replace(/-/g, "");
    const alarmDescription = escapeCalendarText(title);
    const calendar = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Petit Pas//Vaccination reminder//FR",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      `UID:${eventId}@petitpas.app`,
      `DTSTAMP:${dateStamp}`,
      `DTSTART;VALUE=DATE:${startText}`,
      `DTEND;VALUE=DATE:${endText}`,
      `SUMMARY:${escapeCalendarText(title)}`,
      `DESCRIPTION:${escapeCalendarText(description)}`,
      "BEGIN:VALARM",
      "TRIGGER:-P1D",
      "ACTION:DISPLAY",
      `DESCRIPTION:${alarmDescription}`,
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR",
      "",
    ].join("\r\n");
    const url = URL.createObjectURL(new Blob([calendar], { type: "text/calendar;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <button
      type="button"
      onClick={downloadReminder}
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-sapin px-5 text-sm font-bold text-white transition hover:bg-sapin-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapin"
    >
      <CalendarClock size={18} aria-hidden="true" />
      {label}
    </button>
  );
}
