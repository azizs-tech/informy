import Link from "next/link";
import SiteHeader from "@/components/site-header";
import SubmissionForm from "@/components/submission-form";

export default function SubmitNewsPage() {
  return <main className="content-page"><SiteHeader/><section className="content-hero"><span className="eyebrow">SHARE AN UPDATE</span><h1>Suggest news.</h1><p>Send a useful update or announcement for international students in Russia. Include a reliable source whenever possible.</p><div className="notice-panel"><strong>Review before publication</strong><p>Your suggestion remains private until an editor verifies it and approves publication. Sending a suggestion does not guarantee it will be published.</p></div></section><SubmissionForm type="news"/><p><Link href="/news">Back to news</Link></p></main>;
}
