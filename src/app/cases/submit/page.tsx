"use client";

import Link from "next/link";
import SiteHeader from "@/components/site-header";
import { useRouteCopy } from "@/lib/route-copy";

export default function SubmitCasePage() {
  const copy = useRouteCopy().submit;
  return <main className="content-page"><SiteHeader /><section className="form-page">
    <span className="eyebrow">{copy.eyebrow}</span><h1>{copy.title}.</h1><p>{copy.description}</p>
    <div className="notice-panel"><strong>{copy.noticeTitle}</strong><p>{copy.notice}</p></div>
    <Link className="solid-link" href="/cases">{copy.back}</Link>
  </section></main>;
}
