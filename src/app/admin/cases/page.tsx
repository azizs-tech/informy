import SiteHeader from "@/components/site-header";

export const metadata = { title: "Case review | Informy" };

export default function AdminCasesPage() {
  return <main className="content-page"><SiteHeader /><section className="form-page"><span className="eyebrow">CONTENT WORKSPACE · PREVIEW</span><h1>Case review.</h1><p>Student stories remain private and unpublished until they are reviewed and approved.</p><div className="admin-empty"><h2>No submissions available</h2><p>The moderation queue will show pending submissions after secure submission and administrator access are implemented.</p></div><div className="workflow-steps"><div><b>01 · Check consent</b><span>Confirm the student agreed to publication.</span></div><div><b>02 · Protect privacy</b><span>Remove names, document numbers, contact details, and other identifying information.</span></div><div><b>03 · Review and publish</b><span>Approve only suitable cases; published cases become searchable.</span></div></div><div className="notice-panel"><strong>Preview only</strong><p>This page is not protected by authentication and cannot approve or publish submissions yet.</p></div></section></main>;
}
