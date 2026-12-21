"use client";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link } from "@/i18n/navigation";

const LINKS = [
  { href: "/", key: "home" },
  { href: "/#features", key: "features" },
  { href: "/#how", key: "how" },
  { href: "/#benefits", key: "benefits" },
  { href: "/#faq", key: "faq" },
] as const;

export default function MobileMenu() {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="menu-mobile"
        aria-label={open ? t("close") : t("menu")}
        className="flex size-11 items-center justify-center rounded-full border border-sapin/30 text-sapin hover:bg-white/60"
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {open && (
        <nav id="menu-mobile" className="absolute inset-x-0 top-full border-b border-sapin/10 bg-creme p-4 shadow-doux">
          <ul className="mx-auto flex max-w-md flex-col gap-1">
            {LINKS.map((l) => (
              <li key={l.key}>
                <Link href={l.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center rounded-xl px-4 text-lg font-semibold hover:bg-white/70">
                  {t(l.key)}
                </Link>
              </li>
            ))}
            <li className="mt-2 grid gap-2 sm:grid-cols-2">
              <Link href="/login" onClick={() => setOpen(false)} className="flex min-h-12 items-center justify-center rounded-full border border-sapin px-6 font-semibold text-sapin">
                {t("login")}
              </Link>
              <Link href="/register" onClick={() => setOpen(false)} className="bouton">
                {t("register")}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
