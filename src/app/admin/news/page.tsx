import SiteHeader from "@/components/site-header";

export const metadata = { title: "News editor | Informy" };

export default function AdminNewsPage() {
  return <main className="content-page"><SiteHeader /><section className="form-page"><span className="eyebrow">CONTENT WORKSPACE · PREVIEW</span><h1>News editor.</h1><p>A place for the Informy team to prepare updates for students.</p><div className="admin-toolbar"><div><strong>News articles</strong><span>0 published · 0 drafts</span></div><span className="status-pill">CMS not connected</span></div><div className="admin-empty"><h2>No news items yet</h2><p>When content management is connected, administrators will be able to create an update, add its source, prepare translations, preview each language, and publish after review.</p></div><div className="workflow-steps"><div><b>01 · Draft</b><span>Write the update and attach a trustworthy source.</span></div><div><b>02 · Translation review</b><span>Prepare English, Persian, Russian, and Arabic versions and review each one.</span></div><div><b>03 · Publish</b><span>Only reviewed, approved content appears on the public news page.</span></div></div><div className="notice-panel"><strong>Preview only</strong><p>This is not a protected admin area yet. It has no login, save, edit, or publish actions. Do not enter confidential information.</p></div></section></main>;
}
