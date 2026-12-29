"use client";

import Link from "next/link";
import { useEffect,useState } from "react";
import { useParams } from "next/navigation";
import SiteHeader from "@/components/site-header";
import { useLocale } from "@/components/locale-provider";

type Item={title:string;summary:string;body:string;category:string;publishedAt:string|null;sourceUrl?:string|null};
export default function NewsDetailPage() {
  const {slug}=useParams<{slug:string}>(); const {locale}=useLocale();
  const [item,setItem]=useState<Item|null>(null); const [loading,setLoading]=useState(true);
  useEffect(()=>{let active=true;fetch(`/api/content/news?locale=${locale}&slug=${encodeURIComponent(slug)}`,{cache:"no-store"}).then(r=>r.json()).then(d=>{if(active)setItem(d.items?.[0]??null);}).catch(()=>{if(active)setItem(null);}).finally(()=>{if(active)setLoading(false);});return()=>{active=false;};},[slug,locale]);
  if(loading)return <main className="content-page"><SiteHeader/><p>Loading…</p></main>;
  if(!item)return <main className="content-page"><SiteHeader/><p>News item not found.</p><Link href="/news">Back to news</Link></main>;
  return <main className="content-page"><SiteHeader/><article className="article-detail"><span className="category-label">{item.category.replace("-"," ")}</span><h1>{item.title}</h1><p className="article-summary">{item.summary}</p><time>{item.publishedAt}</time><div className="article-body">{item.body}</div>{item.sourceUrl&&<p className="source-note">Source: <a href={item.sourceUrl} target="_blank" rel="noreferrer">{item.sourceUrl}</a></p>}<Link className="back-link" href="/news">← Back to news</Link></article></main>;
}
