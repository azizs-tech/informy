import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedNews } from "@/lib/content";
import SiteHeader from "@/components/site-header";

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getPublishedNews("en").find((item) => item.slug === slug);
  if (!article) notFound();
  const content = article.translations.en;
  if (!content) notFound();
  return <main className="content-page"><SiteHeader /><article className="article-detail"><span className="category-label">{article.category.replace("-", " ")}</span><h1>{content.title}</h1><p className="article-summary">{content.summary}</p><time>{article.publishedAt}</time><div className="article-body">{content.body}</div>{article.sourceUrl && <p className="source-note">Source: <a href={article.sourceUrl} target="_blank" rel="noreferrer">{article.sourceLabel ?? article.sourceUrl}</a></p>}<Link className="back-link" href="/news">← Back to news</Link></article></main>;
}
