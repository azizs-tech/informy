import Link from "next/link";
import { getPublishedNews } from "@/lib/content";
import LanguageSwitcher from "@/components/language-switcher";

export const metadata = { title: "Latest news | Informy", description: "Updates and announcements for international students in Russia." };

export default function NewsPage() {
  const articles = getPublishedNews("en");
  return <main className="content-page">
    <header className="content-header"><Link className="brand" href="/"><span className="brand-mark">i</span><span>informy</span></Link><nav><Link href="/cases">Case studies</Link><Link href="/">Home</Link></nav><LanguageSwitcher /></header>
    <section className="content-hero"><span className="eyebrow">STAY INFORMED</span><h1>Latest news<span className="accent-dot">.</span></h1><p>Updates, announcements, and useful information for international students in Russia.</p></section>
    <section className="content-section">
      {articles.length === 0 ? <div className="empty-state"><span className="empty-icon">✳</span><h2>News is coming soon</h2><p>There are no published updates yet. When the Informy team adds and reviews a news item, it will appear here.</p></div> :
        <div className="content-grid">{articles.map((article) => { const item = article.translations.en; return item ? <article className="content-card" key={article.id}><span className="category-label">{article.category.replace("-", " ")}</span><h2>{item.title}</h2><p>{item.summary}</p><time>{article.publishedAt}</time><Link href={`/news/${article.slug}`}>Read update ↗</Link></article> : null; })}</div>}
    </section>
    <footer className="content-footer">Informy · Information, not legal advice</footer>
  </main>;
}
