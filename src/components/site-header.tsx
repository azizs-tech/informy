"use client";

import Link from "next/link";
import LanguageSwitcher from "@/components/language-switcher";
import { useLocale } from "@/components/locale-provider";

const labels = {
  en: { guides: "Migration guides", news: "Latest news", cases: "Case studies", home: "Home" },
  fa: { guides: "راهنمای مهاجرت", news: "آخرین اخبار", cases: "تجربه‌های دانشجویان", home: "خانه" },
  ru: { guides: "Руководства", news: "Последние новости", cases: "Истории студентов", home: "Главная" },
  ar: { guides: "أدلة الهجرة", news: "آخر الأخبار", cases: "تجارب الطلاب", home: "الرئيسية" },
} as const;

export default function SiteHeader() {
  const { locale } = useLocale();
  const copy = labels[locale];
  return (
    <header className="content-header">
      <Link className="brand" href="/"><span className="brand-mark">i</span><span>informy</span></Link>
      <nav aria-label="Main navigation">
        <Link href="/guides">{copy.guides}</Link>
        <Link href="/news">{copy.news}</Link>
        <Link href="/cases">{copy.cases}</Link>
        <Link href="/">{copy.home}</Link>
      </nav>
      <LanguageSwitcher />
    </header>
  );
}
