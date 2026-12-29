import Link from "next/link";
import { getPublishedCases } from "@/lib/content";
import LanguageSwitcher from "@/components/language-switcher";

export const metadata = { title: "Student case studies | Informy", description: "Reviewed and anonymized student experiences." };

export default function CasesPage() {
  const cases = getPublishedCases("en");
  return <main className="content-page"><header className="content-header"><Link className="brand" href="/"><span className="brand-mark">i</span><span>informy</span></Link><nav><Link href="/news">Latest news</Link><Link href="/">Home</Link></nav><LanguageSwitcher /></header>
    <section className="content-hero"><span className="eyebrow">LEARN FROM EXPERIENCES</span><h1>Student case studies<span className="accent-dot">.</span></h1><p>Personal experiences can help you prepare, but they are not official legal guidance or a guarantee of an outcome.</p><Link className="solid-link" href="/cases/submit">Share your experience ↗</Link></section>
    <section className="content-section">{cases.length === 0 ? <div className="empty-state"><span className="empty-icon">◎</span><h2>No published stories yet</h2><p>Student submissions will appear after an administrator reviews consent, removes identifying details, and approves the content.</p></div> : <div className="content-grid">{cases.map((study) => { const item = study.translations.en; return item ? <article className="content-card" key={study.id}><span className="category-label">STUDENT EXPERIENCE</span><h2>{item.title}</h2><p>{item.summary}</p><Link href={`/cases/${study.slug}`}>Read case ↗</Link></article> : null; })}</div>}</section>
    <footer className="content-footer">Experiences are personal and do not replace official requirements.</footer>
  </main>;
}
