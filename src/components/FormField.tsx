"use client";

import type { InputHTMLAttributes, ReactNode } from "react";
import { ui } from "../lib/auth-theme";

type Props = {
  name: string;
  label: string;
  icon: ReactNode;
  /** Message déjà traduit. */
  error?: string;
  trailing?: ReactNode;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "name" | "className">;

/**
 * Champ pilule avec icône. Le libellé reste accessible (sr-only)
 * et sert aussi de placeholder, comme sur la maquette.
 */
export default function FormField({
  name,
  label,
  icon,
  error,
  trailing,
  type = "text",
  ...rest
}: Props) {
  const errorId = `${name}-error`;

  return (
    <div>
      <label htmlFor={name} className="sr-only">
        {label}
      </label>

      <div className="relative">
        <span className={ui.fieldIcon}>{icon}</span>

        <input
          id={name}
          name={name}
          type={type}
          placeholder={label}
          required
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className={`${ui.input} ${trailing ? "pr-12" : "pr-4"}`}
          {...rest}
        />

        {trailing && (
          <span className="absolute inset-y-0 right-2 flex items-center">
            {trailing}
          </span>
        )}
      </div>

      {error && (
        <p id={errorId} role="alert" className={ui.error}>
          {error}
        </p>
      )}
    </div>
  );
}