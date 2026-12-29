"use client";

import { useEffect, useState } from "react";

type Item = { id:string; status:string; submitted_at:string; submitter_contact:string|null; locale:string; title:string; summary?:string; body:string; consent_to_publish?:boolean; source_url?:string|null; category?:string };
export default function AdminSubmissionQueue({ type }: { type:"cases"|"news" }) {
  const [items,setItems] = useState<Item[]>([]);
  const [busy,setBusy] = useState(true);
  const [message,setMessage] = useState("");
  const [drafts,setDrafts] = useState<Record<string,Partial<Item>&{anonymized?:boolean;sourceUrl?:string|null}>>({});
  async function load() {
    setBusy(true);
    try {
      const response = await fetch(`/api/admin/submissions/${type}`,{cache:"no-store"});
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Could not load submissions.");
      setItems(result.items ?? []);
      setDrafts(Object.fromEntries((result.items ?? []).map((item:Item)=>[item.id,{title:item.title,summary:item.summary??"",body:item.body,category:item.category??"immigration",anonymized:false,sourceUrl:item.source_url??""}])));
      setMessage("");
    } catch(e) { setMessage(e instanceof Error?e.message:"Could not load submissions."); }
    finally { setBusy(false); }
  }
  useEffect(()=>{void load();},[type]);
  function update(id:string,key:string,value:string|boolean){setDrafts(current=>({...current,[id]:{...current[id],[key]:value}}));}
  async function act(item:Item,action:"save"|"approve"|"reject") {
    const draft=drafts[item.id]??{};
    if(action==="approve" && type==="cases" && draft.anonymized!==true){setMessage("First confirm that identifying details have been removed.");return;}
    setMessage("");
    try {
      const response=await fetch(`/api/admin/submissions/${type}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:item.id,action,...draft,locale:item.locale})});
      const result=await response.json();
      if(!response.ok) throw new Error(result.error??"Action failed.");
      setMessage(action==="approve"?"Published successfully.":action==="reject"?"Submission rejected.":"Saved for further review.");
      await load();
    } catch(e){setMessage(e instanceof Error?e.message:"Action failed.");}
  }
  return <section className="form-page">
    <div className="admin-toolbar"><strong>{type==="cases"?"Student case submissions":"Student news submissions"}</strong><button type="button" onClick={()=>void load()}>Refresh</button></div>
    {message&&<p role="status">{message}</p>}
    {busy?<p>Loading submissions…</p>:items.length===0?<div className="admin-empty"><h2>Queue is clear</h2><p>New submissions will appear here after students send them.</p></div>:
      items.map(item=>{const draft=drafts[item.id]??{};return <article className="content-card" key={item.id}>
        <div className="admin-toolbar"><span className="status-pill">{item.status}</span><time>{new Date(item.submitted_at).toLocaleString()}</time></div>
        <p><strong>Language:</strong> {item.locale} · <strong>Contact:</strong> {item.submitter_contact??"Not provided"}</p>
        {item.source_url&&<p><a href={item.source_url} target="_blank" rel="noreferrer">Submitted source link</a></p>}
        <label>Title<input value={draft.title??""} onChange={e=>update(item.id,"title",e.target.value)} maxLength={160}/></label>
        {type==="news"&&<><label>Source URL<input value={draft.sourceUrl??""} onChange={e=>update(item.id,"sourceUrl",e.target.value)} placeholder="https://"/></label><label>Summary<textarea value={draft.summary??""} onChange={e=>update(item.id,"summary",e.target.value)} maxLength={400}/></label><label>Category<select value={draft.category??"immigration"} onChange={e=>update(item.id,"category",e.target.value)}><option value="immigration">Immigration</option><option value="education">Education</option><option value="announcements">Announcements</option><option value="student-life">Student life</option></select></label></>}
        <label>Submission text<textarea rows={8} value={draft.body??""} onChange={e=>update(item.id,"body",e.target.value)} maxLength={12000}/></label>
        {type==="cases"&&<label className="checkbox-row"><input type="checkbox" checked={draft.anonymized===true} onChange={e=>update(item.id,"anonymized",e.target.checked)}/>I have removed identifying details and checked privacy.</label>}
        <div className="admin-toolbar"><button type="button" onClick={()=>void act(item,"save")}>Save edits</button><button type="button" onClick={()=>void act(item,"reject")}>Reject</button><button className="solid-link" type="button" onClick={()=>void act(item,"approve")}>Approve and publish</button></div>
      </article>;})}
    }
  </section>;
}
