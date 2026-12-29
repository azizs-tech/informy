"use client";

import Link from "next/link";
import { useEffect,useState } from "react";
import { useParams } from "next/navigation";
import SiteHeader from "@/components/site-header";
import { useLocale } from "@/components/locale-provider";

type Item={title:string;summary:string;body:string};
export default function CaseDetailPage() {
  const {slug}=useParams<{slug:string}>(); const {locale}=useLocale();
  const [item,setItem]=useState<Item|null>(null); const [loading,setLoading]=useState(true);
  useEffect(()=>{let active=true;fetch(`/api/content/cases?locale=${locale}&slug=${encodeURIComponent(slug)}`,{cache:"no-store"}).then(r=>r.json()).then(d=>{if(active)setItem(d.items?.[0]??null);}).catch(()=>{if(active)setItem(null);}).finally(()=>{if(active)setLoading(false);});return()=>{active=false;};},[slug,locale]);
  if(loading)return <main className="content-page"><SiteHeader/><p>Loading…</p></main>;
  if(!item)return <main className="content-page"><SiteHeader/><p>Case study not found.</p><Link href="/cases">Back to case studies</Link></main>;
  return <main className="content-page"><SiteHeader/><article className="article-detail"><span className="category-label">STUDENT EXPERIENCE</span><h1>{item.title}</h1><p className="article-summary">{item.summary}</p><div className="article-body">{item.body}</div><p className="disclaimer">This is an individual experience, not legal advice or a guarantee that another application will have the same outcome.</p><Link className="back-link" href="/cases">← Back to case studies</Link></article></main>;
}
