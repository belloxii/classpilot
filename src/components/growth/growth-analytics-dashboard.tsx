"use client";
import Link from "next/link";
import {useCallback,useEffect,useMemo,useState} from "react";

type Metric={key:string;label:string;value:number|null;description:string};
type AnalyticsData={
 project:{id:string;name:string;primaryObjective:string;successMetric:string;targetValue:number|null;targetDate:string|null};
 range:{days:number;since:string;until:string};
 totals:{allTimeConversionEvents:number;allTimeLeads:number;periodLeads:number};
 metrics:Metric[];
 events:Record<string,number>;
 leadStatuses:Record<string,number>;
 nurture:Record<string,number>;
 tasks:Record<string,number>;
 posts:Record<string,number>;
 assets:Record<string,number>;
 publishedByProvider:Record<string,number>;
 campaigns:number;
 sources:{source:string;count:number}[];
 timeline:{date:string;pageViews:number;ctaClicks:number;whatsappClicks:number;leads:number}[];
 trackedAt:string;
 measurementNotes:string[];
};
const number=(v:number)=>v.toLocaleString();
const title=(v:string)=>v.replaceAll("_"," ").toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());
function Bars({items}:{items:{label:string;value:number}[]}){
 const max=Math.max(1,...items.map(x=>x.value));
 return <div className="analytics-bars">{items.length?items.map(item=><div className="analytics-bar-row" key={item.label}><span>{item.label}</span><div className="analytics-bar-track"><div className="analytics-bar-fill" style={{width:(item.value/max*100)+"%"}}/></div><strong className="analytics-bar-value">{number(item.value)}</strong></div>):<p className="design-hint">No records in this period yet.</p>}</div>;
}
export function GrowthAnalyticsDashboard({slug,projectId,projectName}:{slug:string;projectId:string;projectName:string}){
 const [range,setRange]=useState("30"),[data,setData]=useState<AnalyticsData|null>(null),[loading,setLoading]=useState(true),[error,setError]=useState("");
 const endpoint="/api/organizations/"+encodeURIComponent(slug)+"/growth-projects/"+encodeURIComponent(projectId)+"/analytics";
 const refresh=useCallback(async()=>{setLoading(true);setError("");try{const response=await fetch(endpoint+"?range="+range,{cache:"no-store"});const result=await response.json();if(!response.ok)throw new Error(result.error??"Could not load analytics.");setData(result as AnalyticsData);}catch(e){setError(e instanceof Error?e.message:"Could not load analytics.");}finally{setLoading(false);}},[endpoint,range]);
 useEffect(()=>{void refresh();},[refresh]);
 const maxDay=useMemo(()=>Math.max(1,...(data?.timeline??[]).map(x=>x.pageViews+x.ctaClicks+x.whatsappClicks+x.leads)),[data]);
 return <main className="design-shell">
  <header className="dashboard-header"><Link href="/dashboard" className="auth-brand">ClassPilot <span>AI</span></Link><div className="dashboard-user"><Link href="/dashboard">Dashboard</Link><Link href="/dashboard/growth">Growth Projects</Link><Link href="/dashboard/leads">CRM</Link><span>Analytics</span></div></header>
  <div className="design-content">
   <div className="design-heading"><div><p className="auth-kicker">GROWTH ANALYTICS</p><h1>{projectName}</h1><p>Measure the funnel and execution signals that ClassPilot can verify for this Growth Project.</p></div><Link className="design-secondary" href="/dashboard/growth">All Growth Projects</Link></div>
   <div className="analytics-toolbar"><div className="analytics-range" aria-label="Reporting period">{["7","30","90"].map(days=><button key={days} type="button" aria-pressed={range===days} onClick={()=>setRange(days)}>{days} days</button>)}</div><div className="analytics-refresh">{data?"Updated "+new Date(data.trackedAt).toLocaleString():""} {loading?" · Refreshing…":""}</div></div>
   {error&&<p className="analytics-error">{error}</p>}
   {loading&&!data?<p className="design-hint">Loading project analytics…</p>:data&&<>
    <div className="analytics-note"><strong>{title(data.project.primaryObjective)}</strong> · Reporting the last {data.range.days} days. Lifetime totals: {number(data.totals.allTimeLeads)} CRM leads and {number(data.totals.allTimeConversionEvents)} first-party conversion events.</div>
    <section className="analytics-kpi-grid">{data.metrics.map(metric=><article className={"analytics-kpi"+(metric.value===null?" unavailable":"")} key={metric.key}><small>{metric.label}</small><strong>{metric.value===null?"Not tracked":number(metric.value)}</strong><p>{metric.description}</p></article>)}</section>
    <div className="analytics-grid-two">
     <section className="analytics-panel"><h2>Conversion funnel</h2><p>First-party public page and CTA events recorded during the selected period.</p><Bars items={[{label:"Page views",value:data.events.PAGE_VIEW??0},{label:"Primary CTA clicks",value:data.events.CTA_CLICK??0},{label:"WhatsApp clicks",value:data.events.WHATSAPP_CLICK??0},{label:"Lead submissions",value:data.events.LEAD_SUBMITTED??0}]}/></section>
     <section className="analytics-panel"><h2>CRM pipeline</h2><p>Leads created during this period, grouped by their current CRM status.</p><Bars items={Object.entries(data.leadStatuses).map(([label,value])=>({label:title(label),value}))}/></section>
    </div>
    <section className="analytics-panel"><h2>Activity trend</h2><p>Daily first-party events and CRM leads. Bars combine the four series; this is activity volume, not unique people.</p><div className="analytics-timeline">{data.timeline.map(day=>{const total=day.pageViews+day.ctaClicks+day.whatsappClicks+day.leads;return <div className="analytics-day" key={day.date} title={day.date+": "+total+" tracked actions"}><div className="analytics-day-bar" style={{height:Math.max(2,total/maxDay*100)+"%"}}/><small>{day.date.slice(5)}</small></div>;})}</div></section>
    <div className="analytics-grid-two">
     <section className="analytics-panel"><h2>Lead sources</h2><p>UTM source where available; otherwise the CRM source field.</p><div className="analytics-source-list">{data.sources.length?data.sources.map(item=><div className="analytics-source-row" key={item.source}><span>{item.source}</span><strong>{number(item.count)}</strong></div>):<p className="design-hint">No attributed leads in this period yet.</p>}</div></section>
     <section className="analytics-panel"><h2>Execution health</h2><p>Campaign, nurture, follow-up and publishing activity recorded during this period.</p><Bars items={[{label:"Campaigns created",value:data.campaigns},{label:"Assets approved",value:data.assets.APPROVED??0},{label:"Posts published",value:data.posts.PUBLISHED??0},{label:"Posts scheduled",value:data.posts.SCHEDULED??0},{label:"Active nurture",value:data.nurture.ACTIVE??0},{label:"Open follow-ups",value:data.tasks.OPEN??0}]}/><div className="analytics-source-list">{Object.entries(data.publishedByProvider).map(([provider,count])=><div className="analytics-source-row" key={provider}><span>{title(provider)} posts published</span><strong>{number(count)}</strong></div>)}</div></section>
    </div>
    <section className="analytics-panel"><h2>Reporting boundaries</h2><p>These distinctions prevent ClassPilot from overstating what the current integrations can verify.</p>{data.measurementNotes.map(note=><div className="analytics-note" key={note}>{note}</div>)}</section>
    <div className="campaign-header-actions"><Link className="design-secondary" href={"/dashboard/growth/"+projectId+"/intelligence"}>Growth Intelligence →</Link><Link className="design-secondary" href={"/dashboard/growth/"+projectId+"/campaigns"}>Campaign Studio →</Link><Link className="design-secondary" href={"/dashboard/growth/"+projectId+"/nurture"}>Lead nurturing →</Link><Link className="design-secondary" href={"/dashboard/growth/"+projectId+"/publishing"}>Social publishing →</Link></div>
   </>}
  </div>
 </main>;
}
