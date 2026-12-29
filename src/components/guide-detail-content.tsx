"use client";

import Link from "next/link";
import SiteHeader from "@/components/site-header";
import { useLocale } from "@/components/locale-provider";
import { getGuideTranslation } from "@/lib/guide-translations";
import type { MigrationGuide } from "@/lib/guides";

const labels = {
  en: { back: "← All migration guides", category: "GENERAL MIGRATION INFORMATION", status: "Translation and editorial review pending", date: "Source review date", warning: "This is an introductory summary, not an official checklist or legal advice. Verify the current law and local procedure before applying.", sources: "Legal references and sources", legal: "Legal references", explore: "Explore other guides ↗", footer: "Informy · Information, not legal advice" },
  fa: { back: "← همه راهنماهای مهاجرت", category: "اطلاعات عمومی مهاجرت", status: "ترجمه و بررسی ویرایشی در انتظار است", date: "تاریخ بررسی منابع", warning: "این متن خلاصه‌ای مقدماتی است، نه فهرست رسمی اسناد یا مشاوره حقوقی. پیش از درخواست، قانون جاری و روند محلی را بررسی کنید.", sources: "مراجع قانونی و منابع", legal: "مراجع قانونی", explore: "مشاهده راهنماهای دیگر ↗", footer: "Informy · اطلاعات عمومی، نه مشاوره حقوقی" },
  ru: { back: "← Все миграционные руководства", category: "ОБЩАЯ МИГРАЦИОННАЯ ИНФОРМАЦИЯ", status: "Перевод и редакционная проверка ожидаются", date: "Дата проверки источников", warning: "Это вводное изложение, а не официальный перечень документов и не юридическая консультация. До подачи заявления проверьте действующее законодательство и местный порядок.", sources: "Правовые ссылки и источники", legal: "Правовые основания", explore: "Другие руководства ↗", footer: "Informy · Информация, не юридическая консультация" },
  ar: { back: "← جميع أدلة الهجرة", category: "معلومات الهجرة العامة", status: "الترجمة والمراجعة التحريرية قيد الانتظار", date: "تاريخ مراجعة المصادر", warning: "هذا ملخص تمهيدي وليس قائمة وثائق رسمية أو استشارة قانونية. تحقق من القانون الساري والإجراءات المحلية قبل التقديم.", sources: "المراجع القانونية والمصادر", legal: "المراجع القانونية", explore: "استكشف أدلة أخرى ↗", footer: "Informy · معلومات وليست استشارة قانونية" },
} as const;

export default function GuideDetailContent({ guide }: { guide: MigrationGuide }) {
  const { locale } = useLocale();
  const copy = labels[locale];
  const content = getGuideTranslation(guide, locale);

  return (
    <main className="content-page">
      <SiteHeader />
      <article className="article-content">
        <Link className="back-link" href="/guides">{copy.back}</Link>
        <span className="eyebrow">{copy.category}</span>
        <h1>{content.title}</h1>
        <p className="article-lead">{content.summary}</p>
        <div className="notice-panel">
          <strong>{copy.status}</strong>
          <p>{copy.date}: {guide.reviewedAt}. {copy.warning}</p>
        </div>
        {content.sections.map((section) => (
          <section className="article-section" key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.bullets && <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
          </section>
        ))}
        <section className="article-section source-list">
          <h2>{copy.sources}</h2>
          <ul>{guide.sources.map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noreferrer">{source.label}</a>
              <small>{source.legalReference}</small>
            </li>
          ))}</ul>
          <p><strong>{copy.legal}:</strong> {guide.legalReferences.join("; ")}</p>
        </section>
        <Link className="solid-link" href="/guides">{copy.explore}</Link>
      </article>
      <footer className="content-footer">{copy.footer}</footer>
    </main>
  );
}
