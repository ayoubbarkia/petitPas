"use client";
import { useLocale } from "next-intl";
import { Languages } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const next = locale === "fr" ? "ar" : "fr";
  const label = next === "ar" ? "العربية" : "Français";

  function switchLocale() {
    router.replace(`${pathname}${window.location.search}${window.location.hash}`, { locale: next });
  }

  return (
    <button
      type="button"
      onClick={switchLocale}
      className="flex min-h-11 items-center gap-2 rounded-full border border-sapin/30 px-3 text-sm font-semibold transition hover:bg-white/60 sm:px-4"
      aria-label={label}
    >
      <Languages size={18} aria-hidden="true" />
      <span className="hidden min-[400px]:inline">{label}</span>
    </button>
  );
}
