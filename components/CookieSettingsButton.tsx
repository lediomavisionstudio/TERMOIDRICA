"use client";

import { openCookiePreferences } from "@/lib/consent";

/** Link testuale per riaprire le preferenze cookie (usato nel footer). */
export default function CookieSettingsButton({
  className = "",
}: {
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={openCookiePreferences}
      className={className}
    >
      Gestisci cookie
    </button>
  );
}
