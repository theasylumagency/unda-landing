"use client";

import type { Locale } from "@/lib/i18n";

export function LocaleSwitch({
  targetLocale,
  ariaLabel,
}: {
  targetLocale: Locale;
  ariaLabel: string;
}) {
  function persistLocale() {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `unda_locale=${targetLocale}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
  }

  return (
    <a
      className="locale-link"
      href={`/${targetLocale}`}
      hrefLang={targetLocale}
      lang={targetLocale}
      aria-label={ariaLabel}
      onClick={persistLocale}
    >
      {targetLocale.toUpperCase()}
    </a>
  );
}
