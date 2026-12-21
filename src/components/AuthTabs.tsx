"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { PencilIcon, UserIcon } from "./icons";

export default function AuthTabs({ mode }: { mode: "register" | "login" }) {
  const t = useTranslations("auth");

  const tabs = [
    { key: "login", href: "/login", label: t("tabLogin"), icon: <UserIcon className="size-5" /> },
    { key: "register", href: "/register", label: t("tabRegister"), icon: <PencilIcon className="size-5" /> },
  ] as const;

  return (
    // CHANGÉ : `relative isolate` — la pastille (-z-10) restait DERRIÈRE le fond de la barre,
    // donc le texte blanc de l'onglet actif était invisible.
    <nav
      aria-label={t("tabsLabel")}
      className="relative isolate grid grid-cols-2 rounded-full bg-[#eef6f5] p-1"
    >
      {tabs.map((tab) => {
        const active = tab.key === mode;

        return (
          <Link
            key={tab.key}
            href={tab.href}
            aria-current={active ? "page" : undefined}
            className={`relative flex h-11 items-center justify-center gap-2 rounded-full text-[15px] font-bold transition-colors ${
              active ? "text-white" : "text-[#5d706d] hover:text-[#1db3ae]"
            }`}
          >
            {active && (
              <motion.span
                layoutId="auth-tab-pill"
                className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#3fd0c4] to-[#1db3ae] shadow-md shadow-[#55bdb3]/30"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            {tab.icon}
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}