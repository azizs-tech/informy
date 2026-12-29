import Link from "next/link";
import SiteHeader from "@/components/site-header";
import AdminActivityLog from "@/components/admin-activity-log";

export const dynamic = "force-dynamic";
export default function AdminDashboardPage() {
  return <main className="content-page"><SiteHeader/><section className="content-hero"><span className="eyebrow">INFORMY · ADMIN WORKSPACE</span><h1>Editorial dashboard.</h1><p>Review student contributions before anything appears publicly. Case studies require publication consent and privacy review; news suggestions require source verification.</p></section><section className="content-section"><div className="content-grid"><article className="content-card"><span className="category-label">STUDENT EXPERIENCES</span><h2>Case studies</h2><p>Read, anonymise, edit, approve, or reject submitted student experiences.</p><Link href="/admin/cases">Open case review ↗</Link></article><article className="content-card"><span className="category-label">NEWS AND UPDATES</span><h2>News suggestions</h2><p>Verify sources, edit student-submitted updates, approve, or reject them.</p><Link href="/admin/news">Open news review ↗</Link></article></div></section><AdminActivityLog/></main>;
}
