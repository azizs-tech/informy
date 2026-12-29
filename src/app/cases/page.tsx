"use client";

import Link from "next/link";
import SiteHeader from "@/components/site-header";
import { getPublishedCases } from "@/lib/content";
import { useLocale } from "@/components/locale-provider";
import { useRouteCopy } from "@/lib/route-copy";

export default function CasesPage() {
  const { locale } = useLocale();
  const copy = useRouteCopy().cases;
  const cases = getPublishedCases(locale);
  return <main className="content-page"><SiteHeader />
    <section className="content-hero"><span className="eyebrow">{copy.eyebrow}</span><h1>{copy.title}<span className="accent-dot">.</span></h1><p>{copy.description}</p><Link className="solid-link" href="/cases/submit">{copy.submit} ↗</Link> <Link className="solid-link" href="/cases/notes">Practical notes from student reports ↗</Link></section>
    <section className="content-section">{cases.length === 0 ? <div className="empty-state"><span className="empty-icon">◎</span><h2>{copy.emptyTitle}</h2><p>{copy.empty}</p></div> :
      <div className="content-grid">{cases.map((study) => { const item = study.translations[locale]; return item ? <article className="content-card" key={study.id}><span className="category-label">STUDENT EXPERIENCE</span><h2>{item.title}</h2><p>{item.summary}</p><Link href={`/cases/${study.slug}`}>{copy.read} ↗</Link></article> : null; })}</div>}</section>
    <footer className="content-footer">{copy.footer}</footer>
  </main>;
}
