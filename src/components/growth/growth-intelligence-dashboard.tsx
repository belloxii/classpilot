"use client";
import Link from "next/link";
import {useCallback,useEffect,useState} from "react";
type Rec={code:string;title:string;rationale:string;suggestedAction:string;priority:"LOW"|"MEDIUM"|"HIGH";evidence:Record<string,number|string>;status:string};
type Data={recommendations:Rec[];generatedAt:string;windowDays:number;guardrails:string[]};
const pretty=(s:string)=>s.replaceAll("_"," ").toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());
export function GrowthIntelligenceDashboard({slug,projectId,projectName}:{slug:string;projectId:string;projectName:string}){
 const [data,setData]=useState<Data|null>(null),[loading,setLoading]=useState(true),[error,setError]=useState(""),[busy,setBusy]=useState("");
 const endpoint="/api/organizations/"+encodeURIComponent(slug)+"/growth-projects/"+encodeURIComponent(projectId)+"/intelligence";
 const refresh=useCallback(async()=>{setLoading(true);setError("");try{const r=await fetch(endpoint,{cache:"no-store"}),d=await r.json();if(!r.ok)throw new Error(d.error??"Could not load insights.");setData(d as Data);}catch(e){setError(e instanceof Error?e.message:"Could not load insights.");}finally{setLoading(false);}},[endpoint]);
 useEffect(()=>{void refresh();},[refresh]);
 const review=async(code:string,status:string)=>{setBusy(code);try{const r=await fetch(endpoint,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({code,status})}),d=await r.json();if(!r.ok)throw new Error(d.error??"Could not update recommendation.");await refresh();}catch(e){setError(e instanceof Error?e.message:"Could not update recommendation.");}finally{setBusy("");}};
 return <main className="design-shell"><header className="dashboard-header"><Link href="/dashboard" className="auth-brand">ClassPilot <span>AI</span></Link><div className="dashboard-user"><Link href="/dashboard">Dashboard</Link><Link href="/dashboard/growth">Growth Projects</Link><span>Intelligence</span></div></header><div className="design-content">
 <div className="design-heading"><div><p className="auth-kicker">GROWTH INTELLIGENCE</p><h1>{projectName}</h1><p>Practical recommendations grounded in your recent project activity.</p></div><Link className="design-secondary" href={"/dashboard/growth/"+projectId+"/analytics"}>View analytics →</Link></div>
 <div className="analytics-toolbar"><span className="analytics-refresh">{data?"Last "+data.windowDays+" days · Updated "+new Date(data.generatedAt).toLocaleString():""}</span><button className="design-secondary" disabled={loading} onClick={()=>void refresh()}>Refresh insights</button></div>
 {error&&<p className="analytics-error">{error}</p>}
 {loading&&!data?<p className="design-hint">Analysing project activity…</p>:data&&<>{data.recommendations.length===0?<section className="analytics-panel"><h2>No recommendations yet</h2><p>There is not enough activity to trigger a current diagnostic. Refresh after more project activity is recorded.</p></section>:<div className="intelligence-list">{data.recommendations.map(item=><article className="intelligence-card" key={item.code}>
 <div className="intelligence-card-top"><span className={"intelligence-priority "+item.priority.toLowerCase()}>{item.priority} priority</span><span className="intelligence-status">{pretty(item.status)}</span></div><h2>{item.title}</h2><p>{item.rationale}</p>
 <div className="intelligence-evidence"><strong>Evidence</strong>{Object.entries(item.evidence).map(([k,v])=><span key={k}>{pretty(k)}: {typeof v==="number"?v.toLocaleString():v}</span>)}</div>
 <div className="intelligence-action"><strong>Suggested next step</strong><p>{item.suggestedAction}</p></div>
 {item.status==="OPEN"?<div className="intelligence-actions"><button disabled={busy===item.code} onClick={()=>void review(item.code,"ACCEPTED")}>Accept recommendation</button><button className="quiet" disabled={busy===item.code} onClick={()=>void review(item.code,"DISMISSED")}>Dismiss</button></div>:item.status==="ACCEPTED"?<div className="intelligence-actions"><button disabled={busy===item.code} onClick={()=>void review(item.code,"COMPLETED")}>Mark completed</button><button className="quiet" disabled={busy===item.code} onClick={()=>void review(item.code,"DISMISSED")}>Dismiss</button></div>:null}
 </article>)}</div>}<section className="analytics-panel"><h2>Safety boundaries</h2>{data.guardrails.map(g=><div className="analytics-note" key={g}>{g}</div>)}</section></>}
 <div className="campaign-header-actions"><Link className="design-secondary" href={"/dashboard/growth/"+projectId+"/campaigns"}>Campaign Studio →</Link><Link className="design-secondary" href={"/dashboard/growth/"+projectId+"/nurture"}>Lead nurturing →</Link><Link className="design-secondary" href={"/dashboard/growth/"+projectId+"/publishing"}>Social publishing →</Link></div>
 </div></main>;
}
