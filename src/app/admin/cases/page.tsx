import SiteHeader from "@/components/site-header";
import AdminSubmissionQueue from "@/components/admin-submission-queue";

export const dynamic = "force-dynamic";
export default function AdminCasesPage() {
  return <main className="content-page"><SiteHeader/><section className="content-hero"><span className="eyebrow">ADMIN · MODERATION</span><h1>Case study review.</h1><p>Review consent, edit the student’s text, remove identifying details, and publish only after privacy checks.</p></section><AdminSubmissionQueue type="cases"/></main>;
}
