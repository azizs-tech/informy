"use client";

import Link from "next/link";
import { useEffect,useState } from "react";
import SiteHeader from "@/components/site-header";
import { useLocale } from "@/components/locale-provider";
import { useRouteCopy } from "@/lib/route-copy";

type Item={id:string;slug:string;category:string;title:string;summary:string;publishedAt:string|null};
export default function NewsPage() {
  const {locale}=useLocale(); const copy=useRouteCopy().news;
  const [items,setItems]=useState<Item[]>([]);
  useEffect(()=>{let active=true;fetch(`/api/content/news?locale=${locale}`,{cache:"no-store"}).then(r=>r.json()).then(d=>{if(active)setItems(d.items??[]);}).catch(()=>{if(active)setItems([]);});return()=>{active=false;};},[locale]);
  return <main className="content-page"><SiteHeader/>
    <section className="content-hero"><span className="eyebrow">{copy.eyebrow}</span><h1>{copy.title}<span className="accent-dot">.</span></h1><p>{copy.description}</p><Link className="solid-link" href="/news/submit">Suggest news ↗</Link></section>
    <section className="content-section">{items.length===0?<div className="empty-state"><span className="empty-icon">✳</span><h2>{copy.emptyTitle}</h2><p>{copy.empty}</p></div>:<div className="content-grid">{items.map(item=><article className="content-card" key={item.id}><span className="category-label">{item.category.replace("-"," ")}</span><h2>{item.title}</h2><p>{item.summary}</p><time>{item.publishedAt}</time><Link href={`/news/${item.slug}`}>{copy.read} ↗</Link></article>)}</div>}</section>
    <footer className="content-footer">{copy.footer}</footer>
  </main>;
}
