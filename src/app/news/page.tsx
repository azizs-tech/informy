"use client";

import Link from "next/link";
import SiteHeader from "@/components/site-header";
import { getPublishedNews } from "@/lib/content";
import { useLocale } from "@/components/locale-provider";
import { useRouteCopy } from "@/lib/route-copy";

export default function NewsPage() {
  const { locale } = useLocale();
  const copy = useRouteCopy().news;
  const articles = getPublishedNews(locale);
  return <main className="content-page">
    <SiteHeader />
    <section className="content-hero"><span className="eyebrow">{copy.eyebrow}</span><h1>{copy.title}<span className="accent-dot">.</span></h1><p>{copy.description}</p><Link className="solid-link" href="/news/submit">Suggest news ↗</Link></section>
    <section className="content-section">
      {articles.length === 0 ? <div className="empty-state"><span className="empty-icon">✳</span><h2>{copy.emptyTitle}</h2><p>{copy.empty}</p></div> :
        <div className="content-grid">{articles.map((article) => { const item = article.translations[locale]; return item ? <article className="content-card" key={article.id}><span className="category-label">{article.category.replace("-", " ")}</span><h2>{item.title}</h2><p>{item.summary}</p><time>{article.publishedAt}</time><Link href={`/news/${article.slug}`}>{copy.read} ↗</Link></article> : null; })}</div>}
    </section>
    <footer className="content-footer">{copy.footer}</footer>
  </main>;
}
