"use client";

import Link from "next/link";
import SiteHeader from "@/components/site-header";
import { useLocale } from "@/components/locale-provider";
import type { NewsArticle } from "@/lib/content";

const labels = {
  en: { category: "NEWS UPDATE", source: "Source", back: "← Back to news", fallback: "A reviewed translation is not available in your selected language. The English version is shown." },
  fa: { category: "به‌روزرسانی خبری", source: "منبع", back: "← بازگشت به اخبار", fallback: "ترجمه بررسی‌شده‌ای به زبان انتخابی شما موجود نیست. نسخه انگلیسی نمایش داده می‌شود." },
  ru: { category: "НОВОСТНОЕ ОБНОВЛЕНИЕ", source: "Источник", back: "← Назад к новостям", fallback: "Проверенный перевод на выбранный язык недоступен. Показана английская версия." },
  ar: { category: "تحديث إخباري", source: "المصدر", back: "← العودة إلى الأخبار", fallback: "لا تتوفر ترجمة تمت مراجعتها باللغة المحددة. تُعرض النسخة الإنجليزية." },
} as const;

export default function NewsDetailContent({ article }: { article: NewsArticle }) {
  const { locale } = useLocale();
  const copy = labels[locale];
  const localized = article.translations[locale];
  const content = localized?.reviewed ? localized : article.translations.en;
  if (!content) return null;
  return <main className="content-page"><SiteHeader /><article className="article-detail">
    <span className="category-label">{copy.category}</span><h1>{content.title}</h1><p className="article-summary">{content.summary}</p><time>{article.publishedAt}</time>
    {!localized?.reviewed && <p className="notice-panel" role="status">{copy.fallback}</p>}
    <div className="article-body">{content.body}</div>
    {article.sourceUrl && <p className="source-note">{copy.source}: <a href={article.sourceUrl} target="_blank" rel="noreferrer">{article.sourceLabel ?? article.sourceUrl}</a></p>}
    <Link className="back-link" href="/news">{copy.back}</Link>
  </article></main>;
}
