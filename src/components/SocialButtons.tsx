"use client";

import { useTranslations } from "next-intl";
import { ui } from "../lib/auth-theme";
import { AppleIcon, FacebookIcon, GoogleIcon } from "./icons";

export type SocialProvider = "google" | "apple" | "facebook";

const PROVIDERS: {
  id: SocialProvider;
  name: string;
  icon: React.ReactNode;
}[] = [
  { id: "google", name: "Google", icon: <GoogleIcon /> },
  { id: "apple", name: "Apple", icon: <AppleIcon /> },
  { id: "facebook", name: "Facebook", icon: <FacebookIcon /> },
];

export default function SocialButtons({
  onSelect,
}: {
  onSelect: (provider: SocialProvider) => void;
}) {
  const t = useTranslations("auth");

  return (
    <div>
      <div className="flex items-center gap-3 text-sm text-[#6f8582]">
        <span className="h-px flex-1 bg-[#e3efed]" />
        {t("or")}
        <span className="h-px flex-1 bg-[#e3efed]" />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        {PROVIDERS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => onSelect(p.id)}
            aria-label={t("socialWith", { provider: p.name })}
            className={ui.socialButton}
          >
            {p.icon}
          </button>
        ))}
      </div>
    </div>
  );
}
