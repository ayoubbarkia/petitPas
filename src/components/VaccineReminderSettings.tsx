"use client";

import { useState } from "react";
import { Bell, BellOff, Mail } from "lucide-react";

type VaccineReminderSettingsProps = {
  email: string;
  emailAvailable: boolean;
  schedulerConfigured: boolean;
  emailEnabled: boolean;
  pushEnabled: boolean;
  vapidPublicKey: string | null;
  labels: {
    title: string;
    description: string;
    email: string;
    push: string;
    enable: string;
    disable: string;
    working: string;
    unavailable: string;
    denied: string;
    failed: string;
    saved: string;
    schedule: string;
    emailUnavailable: string;
    pushUnavailable: string;
  };
};

function decodeVapidKey(value: string) {
  const padding = "=".repeat((4 - (value.length % 4)) % 4);
  const base64 = (value + padding).replace(/-/g, "+").replace(/_/g, "/");
  return Uint8Array.from(atob(base64), (character) => character.charCodeAt(0));
}

export default function VaccineReminderSettings({
  email,
  emailAvailable,
  schedulerConfigured,
  emailEnabled: initialEmailEnabled,
  pushEnabled: initialPushEnabled,
  vapidPublicKey,
  labels,
}: VaccineReminderSettingsProps) {
  const [emailEnabled, setEmailEnabled] = useState(initialEmailEnabled);
  const [pushEnabled, setPushEnabled] = useState(initialPushEnabled);
  const [busy, setBusy] = useState<"email" | "push" | null>(null);
  const [message, setMessage] = useState("");

  async function saveEmailPreference() {
    setBusy("email");
    setMessage("");
    try {
      const response = await fetch("/api/vaccine-reminders/preferences", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emailEnabled: !emailEnabled }),
      });
      if (!response.ok) throw new Error("Preference update failed");
      const result = (await response.json()) as { emailEnabled: boolean };
      setEmailEnabled(result.emailEnabled);
      setMessage(labels.saved);
    } catch {
      setMessage(labels.failed);
    } finally {
      setBusy(null);
    }
  }

  async function togglePushPreference() {
    setBusy("push");
    setMessage("");
    try {
      const registration =
        "serviceWorker" in navigator
          ? await navigator.serviceWorker.getRegistration()
          : undefined;
      const subscription = registration ? await registration.pushManager.getSubscription() : null;

      if (pushEnabled) {
        const response = await fetch("/api/vaccine-reminders/preferences", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pushEnabled: false }),
        });
        if (!response.ok) throw new Error("Preference update failed");
        await subscription?.unsubscribe();
        setPushEnabled(false);
        setMessage(labels.saved);
        return;
      }

      if (
        !vapidPublicKey ||
        !("Notification" in window) ||
        !("serviceWorker" in navigator) ||
        !("PushManager" in window)
      ) {
        setMessage(labels.unavailable);
        return;
      }
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        setMessage(labels.denied);
        return;
      }

      const serviceWorker =
        registration ?? (await navigator.serviceWorker.register("/sw.js"));
      const activeSubscription =
        subscription ??
        (await serviceWorker.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: decodeVapidKey(vapidPublicKey),
        }));
      const response = await fetch("/api/vaccine-reminders/preferences", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pushEnabled: true,
          subscription: activeSubscription.toJSON(),
        }),
      });
      if (!response.ok) throw new Error("Preference update failed");
      setPushEnabled(true);
      setMessage(labels.saved);
    } catch {
      setMessage(labels.failed);
    } finally {
      setBusy(null);
    }
  }

  return (
    <section aria-labelledby="vaccine-reminders-title" className="mt-5 rounded-3xl border border-sapin/10 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-aqua-soft text-sapin">
          <Bell size={20} aria-hidden="true" />
        </span>
        <div>
          <h2 id="vaccine-reminders-title" className="font-serif text-xl font-semibold text-sapin">{labels.title}</h2>
          <p className="mt-1 text-sm leading-6 text-encre/70">{labels.description}</p>
        </div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="flex flex-col justify-between gap-3 rounded-2xl bg-aqua-soft/40 p-4">
          <div className="flex items-start gap-2">
            <Mail size={18} className="mt-0.5 shrink-0 text-sapin" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-sm font-bold text-encre">{labels.email}</p>
              <p className="mt-1 break-all text-xs text-encre/60">{email}</p>
            </div>
          </div>
          <button
            type="button"
            disabled={busy !== null || (!emailAvailable && !emailEnabled)}
            onClick={saveEmailPreference}
            className="min-h-10 rounded-full border border-sapin/15 bg-white px-4 text-sm font-bold text-sapin hover:bg-aqua-soft disabled:opacity-60"
          >
            {busy === "email" ? labels.working : emailEnabled ? labels.disable : labels.enable}
          </button>
        </div>
        <div className="flex flex-col justify-between gap-3 rounded-2xl bg-aqua-soft/40 p-4">
          <div className="flex items-start gap-2">
            {pushEnabled ? <BellOff size={18} className="mt-0.5 shrink-0 text-sapin" aria-hidden="true" /> : <Bell size={18} className="mt-0.5 shrink-0 text-sapin" aria-hidden="true" />}
            <p className="text-sm font-bold text-encre">{labels.push}</p>
          </div>
          <button
            type="button"
            disabled={busy !== null || (!vapidPublicKey && !pushEnabled)}
            onClick={togglePushPreference}
            className="min-h-10 rounded-full border border-sapin/15 bg-white px-4 text-sm font-bold text-sapin hover:bg-aqua-soft disabled:opacity-60"
          >
            {busy === "push" ? labels.working : pushEnabled ? labels.disable : labels.enable}
          </button>
        </div>
      </div>
      {message && <p role="status" className="mt-3 text-sm font-semibold text-sapin">{message}</p>}
      {!emailAvailable && !emailEnabled && <p className="mt-2 text-xs text-amber-800">{labels.emailUnavailable}</p>}
      {!vapidPublicKey && !pushEnabled && <p className="mt-2 text-xs text-amber-800">{labels.pushUnavailable}</p>}
      {!schedulerConfigured && (
        <p className="mt-3 text-xs leading-5 text-amber-800">{labels.schedule}</p>
      )}
    </section>
  );
}
