import {NextResponse} from "next/server";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";
import {getObjectiveMetrics} from "@/lib/growth/analytics";

type Context={params:Promise<{slug:string;projectId:string}>};
export const runtime="nodejs";

const statusCounts=(rows:{status:string;_count:{_all:number}}[])=>Object.fromEntries(rows.map(row=>[row.status,row._count._all]));
const eventCounts=(rows:{type:string;_count:{_all:number}}[])=>Object.fromEntries(rows.map(row=>[row.type,row._count._all]));

export async function GET(request:Request,context:Context){
 const {slug,projectId}=await context.params;
 const access=await getOrganizationAccess(slug,"manage_growth");
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const project=await db.growthProject.findFirst({where:{id:projectId,organizationId:access.organization.id},select:{
  id:true,name:true,primaryObjective:true,successMetric:true,targetValue:true,targetDate:true
 }});
 if(!project)return NextResponse.json({error:"Growth Project not found."},{status:404});

 const requestedRange=new URL(request.url).searchParams.get("range")??"30";
 const days=requestedRange==="7"?7:requestedRange==="90"?90:30;
 const since=new Date(Date.now()-days*24*60*60*1000);
 const orgId=access.organization.id;
 const projectLeadWhere={organizationId:orgId,growthProjectId:projectId};
 const [
  eventTotals,allEventCount,allLeadCount,leadStatusRows,leadRows,
  nurtureRows,taskRows,postRows,publishedProviderRows,campaignCount,assetRows,
  eventRows
 ]=await Promise.all([
  db.growthConversionEvent.groupBy({by:["type"],where:{organizationId:orgId,growthProjectId:projectId,createdAt:{gte:since}},_count:{_all:true}}),
  db.growthConversionEvent.count({where:{organizationId:orgId,growthProjectId:projectId}}),
  db.lead.count({where:projectLeadWhere}),
  db.lead.groupBy({by:["status"],where:{...projectLeadWhere,createdAt:{gte:since}},_count:{_all:true}}),
  db.lead.findMany({where:{...projectLeadWhere,createdAt:{gte:since}},select:{status:true,createdAt:true,source:true,utmSource:true,utmMedium:true,utmCampaign:true,whatsappMarketingConsent:true},orderBy:{createdAt:"desc"},take:10000}),
  db.nurtureEnrollment.groupBy({by:["status"],where:{organizationId:orgId,createdAt:{gte:since},lead:{growthProjectId:projectId}},_count:{_all:true}}),
  db.followUpTask.groupBy({by:["status"],where:{organizationId:orgId,createdAt:{gte:since},lead:{growthProjectId:projectId}},_count:{_all:true}}),
  db.scheduledPost.groupBy({by:["status"],where:{organizationId:orgId,growthProjectId:projectId,createdAt:{gte:since}},_count:{_all:true}}),
  db.scheduledPost.groupBy({by:["provider"],where:{organizationId:orgId,growthProjectId:projectId,status:"PUBLISHED",publishedAt:{gte:since}},_count:{_all:true}}),
  db.growthCampaign.count({where:{organizationId:orgId,growthProjectId:projectId,createdAt:{gte:since}}}),
  db.growthCampaignAsset.groupBy({by:["status"],where:{organizationId:orgId,createdAt:{gte:since},campaign:{growthProjectId:projectId}},_count:{_all:true}}),
  db.growthConversionEvent.findMany({where:{organizationId:orgId,growthProjectId:projectId,createdAt:{gte:since}},select:{type:true,createdAt:true,source:true,medium:true,campaign:true},orderBy:{createdAt:"desc"},take:10000})
 ]);

 const events=eventCounts(eventTotals);
 const leadStatuses=statusCounts(leadStatusRows);
 const nurture=statusCounts(nurtureRows);
 const tasks=statusCounts(taskRows);
 const posts=statusCounts(postRows);
 const assets=statusCounts(assetRows);
 const whatsappOptIns=leadRows.filter(lead=>lead.whatsappMarketingConsent).length;
 const objectiveInput={
  pageViews:events.PAGE_VIEW??0,ctaClicks:events.CTA_CLICK??0,whatsappClicks:events.WHATSAPP_CLICK??0,
  leads:leadRows.length,qualifiedLeads:leadStatuses.QUALIFIED??0,contactedLeads:leadStatuses.CONTACTED??0,
  whatsappOptIns,registeredLeads:leadStatuses.REGISTERED??0,activeNurture:nurture.ACTIVE??0
 };
 const metrics=getObjectiveMetrics(project.primaryObjective,objectiveInput);
 const timelineMap=new Map<string,{date:string;pageViews:number;ctaClicks:number;whatsappClicks:number;leads:number}>();
 for(let offset=days-1;offset>=0;offset--){
  const day=new Date(Date.now()-offset*24*60*60*1000).toISOString().slice(0,10);
  timelineMap.set(day,{date:day,pageViews:0,ctaClicks:0,whatsappClicks:0,leads:0});
 }
 for(const event of eventRows){
  const day=event.createdAt.toISOString().slice(0,10),entry=timelineMap.get(day);if(!entry)continue;
  if(event.type==="PAGE_VIEW")entry.pageViews++;
  if(event.type==="CTA_CLICK")entry.ctaClicks++;
  if(event.type==="WHATSAPP_CLICK")entry.whatsappClicks++;
 }
 for(const lead of leadRows){
  const day=lead.createdAt.toISOString().slice(0,10),entry=timelineMap.get(day);if(entry)entry.leads++;
 }
 const sourceMap=new Map<string,number>();
 for(const lead of leadRows){const source=lead.utmSource||lead.source||"Unknown";sourceMap.set(source,(sourceMap.get(source)??0)+1);}
 const sources=[...sourceMap.entries()].map(([source,count])=>({source,count})).sort((a,b)=>b.count-a.count).slice(0,8);
 const publishedByProvider=Object.fromEntries(publishedProviderRows.map(row=>[row.provider,row._count._all]));
 return NextResponse.json({
  project,range:{days,since:since.toISOString(),until:new Date().toISOString()},
  totals:{allTimeConversionEvents:allEventCount,allTimeLeads:allLeadCount,periodLeads:leadRows.length},
  metrics,events,leadStatuses,nurture,tasks,posts,assets,publishedByProvider,campaigns:campaignCount,
  sources,timeline:[...timelineMap.values()],trackedAt:new Date().toISOString(),
  measurementNotes:[
   "First-party page views are not unique reach or social impressions.",
   "WhatsApp invite clicks and opt-ins do not prove group membership.",
   "Purchases and revenue are not attributed until project-to-payment references exist.",
   "Training registrations and attendance are not attributed until the project is linked to a canonical event."
  ]
 });
}
