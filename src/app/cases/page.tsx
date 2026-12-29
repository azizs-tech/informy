"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import SiteHeader from "@/components/site-header";
import { useLocale } from "@/components/locale-provider";
import { useRouteCopy } from "@/lib/route-copy";

type Item={id:string;slug:string;title:string;summary:string;publishedAt:string|null};
export default function CasesPage() {
  const {locale}=useLocale(); const copy=useRouteCopy().cases;
  const [items,setItems]=useState<Item[]>([]);
  useEffect(()=>{let active=true;fetch(`/api/content/cases?locale=${locale}`,{cache:"no-store"}).then(r=>r.json()).then(d=>{if(active)setItems(d.items??[]);}).catch(()=>{if(active)setItems([]);});return()=>{active=false;};},[locale]);
  return <main className="content-page"><SiteHeader/>
    <section className="content-hero"><span className="eyebrow">{copy.eyebrow}</span><h1>{copy.title}<span className="accent-dot">.</span></h1><p>{copy.description}</p><Link className="solid-link" href="/cases/submit">{copy.submit} ↗</Link></section>
    <section className="content-section">{items.length===0?<div className="empty-state"><span className="empty-icon">◎</span><h2>{copy.emptyTitle}</h2><p>{copy.empty}</p></div>:<div className="content-grid">{items.map(item=><article className="content-card" key={item.id}><span className="category-label">STUDENT EXPERIENCE</span><h2>{item.title}</h2><p>{item.summary}</p><Link href={`/cases/${item.slug}`}>{copy.read} ↗</Link></article>)}</div>}</section>
    <footer className="content-footer">{copy.footer}</footer>
  </main>;
}
