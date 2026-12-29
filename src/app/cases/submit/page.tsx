import Link from "next/link";
import SiteHeader from "@/components/site-header";
import SubmissionForm from "@/components/submission-form";

export default function SubmitCasePage() {
  return <main className="content-page"><SiteHeader/><section className="content-hero"><span className="eyebrow">YOUR EXPERIENCE CAN HELP OTHERS</span><h1>Share your story.</h1><p>Share what happened, what documents or steps helped, and what other students should know.</p><div className="notice-panel"><strong>Privacy and publication</strong><p>Your submission stays private while pending. It is published only after an administrator reviews it, removes identifying details, and confirms your consent.</p></div></section><SubmissionForm type="cases"/><p><Link href="/cases">Back to case studies</Link></p></main>;
}
