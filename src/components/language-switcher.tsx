"use client";

import { localeNames, locales } from "@/lib/i18n";
import { useLocale } from "@/components/locale-provider";

export default function LanguageSwitcher() {
  const { locale, setLocale, copy } = useLocale();

  return (
    <label className="language-switcher">
      <span className="sr-only">{copy.languageLabel}</span>
      <select value={locale} onChange={(event) => setLocale(event.target.value as typeof locale)} aria-label={copy.languageLabel}>
        {locales.map((item) => <option value={item} key={item}>{localeNames[item]}</option>)}
      </select>
    </label>
  );
}
