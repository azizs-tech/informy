"use client";

import { useEffect,useState } from "react";
type Entry={id:string;entity_type:string;entity_id:string;action:string;created_at:string;actor:string};
export default function AdminActivityLog(){
 const [items,setItems]=useState<Entry[]>([]);
 useEffect(()=>{let active=true;fetch("/api/admin/audit",{cache:"no-store"}).then(r=>r.json()).then(d=>{if(active)setItems(d.items??[]);}).catch(()=>{});return()=>{active=false;};},[]);
 return <section className="content-section"><h2>Recent editorial activity</h2>{items.length===0?<p>No moderation actions recorded yet.</p>:<div className="content-grid">{items.map(item=><article className="content-card" key={item.id}><strong>{item.action.replaceAll("_"," ")}</strong><p>{item.entity_type} · {item.actor}</p><time>{new Date(item.created_at).toLocaleString()}</time></article>)}</div>}</section>;
}
