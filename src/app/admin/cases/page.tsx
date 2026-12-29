"use client";

import SiteHeader from "@/components/site-header";
import { useRouteCopy } from "@/lib/route-copy";

export default function AdminCasesPage() {
  const copy = useRouteCopy().adminCases;
  return <main className="content-page"><SiteHeader /><section className="form-page">
    <span className="eyebrow">{copy.eyebrow}</span><h1>{copy.title}.</h1><p>{copy.description}</p>
    <div className="admin-empty"><h2>{copy.emptyTitle}</h2><p>{copy.empty}</p></div>
    <div className="workflow-steps">{copy.steps.map((step, index) => <div key={step}><b>{step}</b><span>{copy.stepText[index]}</span></div>)}</div>
    <div className="notice-panel"><strong>{copy.noticeTitle}</strong><p>{copy.notice}</p></div>
  </section></main>;
}
