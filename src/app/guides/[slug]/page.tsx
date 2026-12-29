import Link from "next/link";
import { notFound } from "next/navigation";
import { getGuide, migrationGuides } from "@/lib/guides";

export function generateStaticParams() {
  return migrationGuides.map((guide) => ({ slug: guide.slug }));
}

export default async function GuideDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  return (
    <main className="content-page">
      <header className="content-header">
        <Link className="brand" href="/"><span className="brand-mark">i</span><span>informy</span></Link>
        <nav><Link href="/guides">All guides</Link><Link href="/news">Latest news</Link><Link href="/">Home</Link></nav>
      </header>
      <article className="article-content">
        <Link className="back-link" href="/guides">← All migration guides</Link>
        <span className="eyebrow">GENERAL MIGRATION INFORMATION</span>
        <h1>{guide.title}</h1>
        <p className="article-lead">{guide.summary}</p>
        <div className="notice-panel">
          <strong>Editorial status: needs review</strong>
          <p>Source review date: {guide.reviewedAt}. This page is an introductory summary, not an official checklist or legal advice. Verify the current law and local procedure before applying.</p>
        </div>
        {guide.sections.map((section) => (
          <section className="article-section" key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.bullets && <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
          </section>
        ))}
        <section className="article-section source-list">
          <h2>Legal references and sources</h2>
          <ul>{guide.sources.map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noreferrer">{source.label}</a>
              <small>{source.legalReference}</small>
            </li>
          ))}</ul>
          <p><strong>Legal references:</strong> {guide.legalReferences.join("; ")}</p>
        </section>
        <Link className="solid-link" href="/guides">Explore other guides ↗</Link>
      </article>
      <footer className="content-footer">Informy · Information, not legal advice</footer>
    </main>
  );
}
