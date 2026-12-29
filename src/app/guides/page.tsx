"use client";

import Link from "next/link";
import SiteHeader from "@/components/site-header";
import { useRouteCopy } from "@/lib/route-copy";
import { useLocale } from "@/components/locale-provider";
import { getGuideTranslation } from "@/lib/guide-translations";
import { migrationGuides } from "@/lib/guides";

export default function GuidesPage() {
  const copy = useRouteCopy().guides;
  const { locale } = useLocale();
  return <main className="content-page">
    <SiteHeader />
    <section className="content-hero"><span className="eyebrow">{copy.eyebrow}</span><h1>{copy.title}<span className="accent-dot">.</span></h1><p>{copy.description}</p></section>
    <section className="content-section">
      <div className="notice-panel"><strong>{copy.noticeTitle}</strong><p>{copy.notice}</p></div>
      <div className="content-grid">{migrationGuides.map((guide) => {
        const content = getGuideTranslation(guide, locale);
        return <article className="content-card" key={guide.slug}>
          <span className="category-label">{copy.category}</span><h2>{content.title}</h2><p>{content.summary}</p>
          <small>{copy.reviewed}: {guide.reviewedAt} · {copy.pending}</small>
          <Link href={`/guides/${guide.slug}`}>{copy.read} ↗</Link>
        </article>;
      })}</div>
    </section>
    <footer className="content-footer">{copy.footer}</footer>
  </main>;
}
