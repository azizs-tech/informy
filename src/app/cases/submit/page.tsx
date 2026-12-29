import Link from "next/link";
import SiteHeader from "@/components/site-header";

export const metadata = { title: "Share your experience | Informy" };

export default function SubmitCasePage() {
  return <main className="content-page"><SiteHeader /><section className="form-page"><span className="eyebrow">YOUR EXPERIENCE CAN HELP OTHERS</span><h1>Share your story.</h1><p>We are preparing the case-study submission form. Submissions will be reviewed before anything is published.</p><div className="notice-panel"><strong>Submission is not active yet</strong><p>This preview does not send or save information. Please do not enter personal details, passport numbers, addresses, or upload identity documents. The secure submission process will be added with the database and administrator review system.</p></div><Link className="solid-link" href="/cases">Back to case studies</Link></section></main>;
}
