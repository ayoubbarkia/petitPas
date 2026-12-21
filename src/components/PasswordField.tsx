"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import FormField from "./FormField";
import { EyeIcon, EyeOffIcon, LockIcon } from "./icons";

export default function PasswordField({
  name,
  label,
  error,
  autoComplete,
}: {
  name: string;
  label: string;
  /** Message déjà traduit. */
  error?: string;
  autoComplete?: string;
}) {
  const t = useTranslations("auth");
  const [visible, setVisible] = useState(false);

  return (
    <FormField
      name={name}
      label={label}
      error={error}
      autoComplete={autoComplete}
      type={visible ? "text" : "password"}
      icon={<LockIcon />}
      trailing={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={t(visible ? "hidePassword" : "showPassword")}
          aria-pressed={visible}
          className="flex size-9 items-center justify-center rounded-full text-[#6f8582] transition-colors hover:text-[#1db3ae] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#55bdb3]/20"
        >
          {visible ? <EyeIcon /> : <EyeOffIcon />}
        </button>
      }
    />
  );
}