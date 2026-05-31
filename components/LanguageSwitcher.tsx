"use client";

import type { Locale } from "@/context/LanguageContext";
import { useLanguage } from "@/context/LanguageContext";

const OPTIONS: Array<{ locale: Locale; label: string }> = [
  { locale: "en", label: "EN" },
  { locale: "zh", label: "中" },
  { locale: "fr", label: "FR" },
  { locale: "ja", label: "JA" },
];

export default function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      aria-label="Language switcher"
      className="inline-flex rounded-md border border-slate-300 bg-white p-1 shadow-sm"
      role="group"
    >
      {OPTIONS.map((option) => {
        const isActive = locale === option.locale;

        return (
          <button
            aria-pressed={isActive}
            className={
              isActive
                ? "h-8 rounded px-3 text-xs font-semibold text-white bg-accent"
                : "h-8 rounded px-3 text-xs font-semibold text-muted transition hover:bg-slate-100 hover:text-ink"
            }
            key={option.locale}
            onClick={() => setLocale(option.locale)}
            type="button"
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
