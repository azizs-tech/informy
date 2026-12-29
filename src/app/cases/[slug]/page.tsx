import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedCases } from "@/lib/content";

export default async function CaseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getPublishedCases("en").find((item) => item.slug === slug);
  if (!study) notFound();
  const content = study.translations.en;
  if (!content) notFound();
  return <main className="content-page"><header className="content-header"><Link className="brand" href="/"><span className="brand-mark">i</span><span>informy</span></Link><nav><Link href="/cases">All case studies</Link></nav></header><article className="article-detail"><span className="category-label">STUDENT EXPERIENCE</span><h1>{content.title}</h1><p className="article-summary">{content.summary}</p><div className="article-body">{content.body}</div><p className="disclaimer">This is an individual experience, not legal advice or a guarantee that another application will have the same outcome.</p><Link className="back-link" href="/cases">← Back to case studies</Link></article></main>;
}
