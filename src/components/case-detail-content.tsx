"use client";

import Link from "next/link";
import SiteHeader from "@/components/site-header";
import { useLocale } from "@/components/locale-provider";
import type { CaseStudy } from "@/lib/content";

const labels = {
  en: { category: "STUDENT EXPERIENCE", disclaimer: "This is an individual experience, not legal advice or a guarantee that another application will have the same outcome.", back: "← Back to case studies", fallback: "A reviewed translation is not available in your selected language. The English version is shown." },
  fa: { category: "تجربه دانشجو", disclaimer: "این تجربه‌ای فردی است و مشاوره حقوقی یا تضمینی برای نتیجه مشابه در درخواست دیگران نیست.", back: "← بازگشت به تجربه‌های دانشجویان", fallback: "ترجمه بررسی‌شده‌ای به زبان انتخابی شما موجود نیست. نسخه انگلیسی نمایش داده می‌شود." },
  ru: { category: "ОПЫТ СТУДЕНТА", disclaimer: "Это индивидуальный опыт, а не юридическая консультация и не гарантия такого же результата для другого заявления.", back: "← Назад к историям студентов", fallback: "Проверенный перевод на выбранный язык недоступен. Показана английская версия." },
  ar: { category: "تجربة طالب", disclaimer: "هذه تجربة فردية وليست استشارة قانونية أو ضماناً لتحقيق النتيجة نفسها في طلب آخر.", back: "← العودة إلى تجارب الطلاب", fallback: "لا تتوفر ترجمة تمت مراجعتها باللغة المحددة. تُعرض النسخة الإنجليزية." },
} as const;

export default function CaseDetailContent({ study }: { study: CaseStudy }) {
  const { locale } = useLocale();
  const copy = labels[locale];
  const localized = study.translations[locale];
  const content = localized?.reviewed ? localized : study.translations.en;
  if (!content) return null;
  return <main className="content-page"><SiteHeader /><article className="article-detail">
    <span className="category-label">{copy.category}</span><h1>{content.title}</h1><p className="article-summary">{content.summary}</p>
    {!localized?.reviewed && <p className="notice-panel" role="status">{copy.fallback}</p>}
    <div className="article-body">{content.body}</div>
    <p className="disclaimer">{copy.disclaimer}</p><Link className="back-link" href="/cases">{copy.back}</Link>
  </article></main>;
}
