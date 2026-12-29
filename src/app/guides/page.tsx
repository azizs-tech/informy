import Link from "next/link";
import { migrationGuides } from "@/lib/guides";
import LanguageSwitcher from "@/components/language-switcher";

export const metadata = {
  title: "Migration guides | Informy",
  description: "General migration information for international students in Russia, with legal references and review dates.",
};

export default function GuidesPage() {
  return (
    <main className="content-page">
      <header className="content-header">
        <Link className="brand" href="/"><span className="brand-mark">i</span><span>informy</span></Link>
        <nav><Link href="/news">Latest news</Link><Link href="/cases">Case studies</Link><Link href="/">Home</Link></nav><LanguageSwitcher />
      </header>
      <section className="content-hero">
        <span className="eyebrow">START WITH THE RULES</span>
        <h1>Migration guides<span className="accent-dot">.</span></h1>
        <p>Plain-language introductions to migration status and residence-permit routes for international students in Russia.</p>
      </section>
      <section className="content-section">
        <div className="notice-panel">
          <strong>Important — information, not legal advice</strong>
          <p>Rules and administrative procedures can change. These introductory guides are marked for editorial/legal review and should not be treated as a final checklist. Always confirm your situation with the competent МВД office and current legislation.</p>
        </div>
        <div className="content-grid">
          {migrationGuides.map((guide) => (
            <article className="content-card" key={guide.slug}>
              <span className="category-label">GENERAL MIGRATION INFORMATION</span>
              <h2>{guide.title}</h2>
              <p>{guide.summary}</p>
              <small>Reviewed for source updates: {guide.reviewedAt} · Editorial review pending</small>
              <Link href={`/guides/${guide.slug}`}>Read guide ↗</Link>
            </article>
          ))}
        </div>
      </section>
      <footer className="content-footer">Informy · Always check the current official requirements.</footer>
    </main>
  );
}
