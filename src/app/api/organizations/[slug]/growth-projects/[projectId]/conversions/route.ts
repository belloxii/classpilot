import {NextResponse} from "next/server";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";
type Context={params:Promise<{slug:string;projectId:string}>};
export const runtime="nodejs";
export async function GET(_request:Request,context:Context){
 const {slug,projectId}=await context.params;
 const access=await getOrganizationAccess(slug,"manage_growth");
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const project=await db.growthProject.findFirst({where:{id:projectId,organizationId:access.organization.id},select:{id:true,name:true}});
 if(!project)return NextResponse.json({error:"Growth Project not found."},{status:404});
 const [events,leads]=await Promise.all([
  db.growthConversionEvent.groupBy({by:["type"],where:{organizationId:access.organization.id,growthProjectId:projectId},_count:{_all:true}}),
  db.lead.count({where:{organizationId:access.organization.id,growthProjectId:projectId}})
 ]);
 const counts={PAGE_VIEW:0,CTA_CLICK:0,WHATSAPP_CLICK:0,LEAD_SUBMITTED:0};
 for(const item of events)counts[item.type]=item._count._all;
 return NextResponse.json({project,conversions:counts,leads,trackedAt:new Date().toISOString()});
}
