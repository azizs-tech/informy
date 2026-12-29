import SiteHeader from "@/components/site-header";
import AdminSubmissionQueue from "@/components/admin-submission-queue";

export const dynamic = "force-dynamic";
export default function AdminNewsPage() {
  return <main className="content-page"><SiteHeader/><section className="content-hero"><span className="eyebrow">ADMIN · MODERATION</span><h1>News review.</h1><p>Review student-submitted news suggestions, verify sources, edit the text, and publish approved updates.</p></section><AdminSubmissionQueue type="news"/></main>;
}
