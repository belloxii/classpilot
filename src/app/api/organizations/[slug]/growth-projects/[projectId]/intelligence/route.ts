import {NextResponse} from "next/server";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";
import {buildGrowthRecommendations} from "@/lib/growth/intelligence";
type C={params:Promise<{slug:string;projectId:string}>};
export const runtime="nodejs";
export async function GET(_request:Request,context:C){
 const {slug,projectId}=await context.params,access=await getOrganizationAccess(slug,"manage_growth");
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const org=access.organization.id,project=await db.growthProject.findFirst({where:{id:projectId,organizationId:org},select:{id:true,primaryObjective:true}});
 if(!project)return NextResponse.json({error:"Growth Project not found."},{status:404});
 const since=new Date(Date.now()-30*86400000);
 const [events,leads,leadStatuses,followUps,posts,assets]=await Promise.all([
  db.growthConversionEvent.groupBy({by:["type"],where:{organizationId:org,growthProjectId:projectId,createdAt:{gte:since}},_count:{_all:true}}),
  db.lead.count({where:{organizationId:org,growthProjectId:projectId,createdAt:{gte:since}}}),
  db.lead.groupBy({by:["status"],where:{organizationId:org,growthProjectId:projectId,createdAt:{gte:since}},_count:{_all:true}}),
  db.followUpTask.count({where:{organizationId:org,status:"OPEN",createdAt:{gte:since},lead:{growthProjectId:projectId}}}),
  db.scheduledPost.groupBy({by:["status"],where:{organizationId:org,growthProjectId:projectId,createdAt:{gte:since}},_count:{_all:true}}),
  db.growthCampaignAsset.count({where:{organizationId:org,status:"APPROVED",createdAt:{gte:since},campaign:{growthProjectId:projectId}}})
 ]);
 const ev=Object.fromEntries(events.map(v=>[v.type,v._count._all])),ls=Object.fromEntries(leadStatuses.map(v=>[v.status,v._count._all])),ps=Object.fromEntries(posts.map(v=>[v.status,v._count._all]));
 const drafts=buildGrowthRecommendations({objective:project.primaryObjective,pageViews:ev.PAGE_VIEW??0,ctaClicks:ev.CTA_CLICK??0,whatsappClicks:ev.WHATSAPP_CLICK??0,leadSubmissions:ev.LEAD_SUBMITTED??0,leads,qualifiedLeads:ls.QUALIFIED??0,openFollowUps:followUps,failedPosts:ps.FAILED??0,approvedAssets:assets,scheduledPosts:ps.SCHEDULED??0,publishedPosts:ps.PUBLISHED??0});
 const ids=drafts.map(d=>projectId+":"+d.code);
 const reviews=ids.length?await db.auditLog.findMany({where:{organizationId:org,action:"growth_recommendation.reviewed",entityType:"GrowthRecommendation",entityId:{in:ids}},orderBy:{createdAt:"desc"},select:{entityId:true,metadata:true,createdAt:true}}):[];
 const latest=new Map<string,{status:string;at:Date}>();for(const row of reviews){if(!row.entityId||latest.has(row.entityId))continue;const meta=row.metadata as {status?:string}|null;if(meta?.status)latest.set(row.entityId,{status:meta.status,at:row.createdAt});}
 const recommendations=drafts.map(d=>{const review=latest.get(projectId+":"+d.code);return {...d,status:review?.status??"OPEN",reviewedAt:review?.at??null};});
 return NextResponse.json({recommendations,generatedAt:new Date().toISOString(),windowDays:30,guardrails:["Recommendations use first-party ClassPilot records from the last 30 days.","Accepting or dismissing a recommendation records a human decision only.","No campaign, message, publishing or spending action is performed automatically."]});
}
export async function PATCH(request:Request,context:C){
 const {slug,projectId}=await context.params,access=await getOrganizationAccess(slug,"manage_growth");
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const body=await request.json().catch(()=>null);
 if(!body||typeof body.code!=="string"||!["ACCEPTED","DISMISSED","COMPLETED"].includes(body.status))return NextResponse.json({error:"Provide a recommendation code and valid review status."},{status:400});
 const project=await db.growthProject.findFirst({where:{id:projectId,organizationId:access.organization.id},select:{id:true}});if(!project)return NextResponse.json({error:"Growth Project not found."},{status:404});
 await db.auditLog.create({data:{organizationId:access.organization.id,actorId:access.user.id,action:"growth_recommendation.reviewed",entityType:"GrowthRecommendation",entityId:projectId+":"+body.code,metadata:{status:body.status}}});
 return NextResponse.json({success:true,status:body.status});
}
