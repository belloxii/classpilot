import {NextResponse} from "next/server";
import {z} from "zod";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";
type Context={params:Promise<{slug:string;projectId:string}>};
const createSchema=z.object({name:z.string().trim().min(3).max(120),objective:z.string().trim().min(10).max(500),startsAt:z.iso.datetime().nullable().optional(),endsAt:z.iso.datetime().nullable().optional()});
export async function GET(_request:Request,context:Context){
 const {slug,projectId}=await context.params;const access=await getOrganizationAccess(slug);
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const project=await db.growthProject.findFirst({where:{id:projectId,organizationId:access.organization.id},select:{id:true}});
 if(!project)return NextResponse.json({error:"Growth Project not found."},{status:404});
 const campaigns=await db.growthCampaign.findMany({where:{organizationId:access.organization.id,growthProjectId:projectId},include:{assets:{orderBy:{createdAt:"asc"}}},orderBy:{updatedAt:"desc"}});
 return NextResponse.json({campaigns});
}
export async function POST(request:Request,context:Context){
 const {slug,projectId}=await context.params;const access=await getOrganizationAccess(slug,"manage_growth");
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const parsed=createSchema.safeParse(await request.json().catch(()=>null));
 if(!parsed.success)return NextResponse.json({error:"Provide a valid campaign name and objective."},{status:400});
 const project=await db.growthProject.findFirst({where:{id:projectId,organizationId:access.organization.id},select:{id:true}});
 if(!project)return NextResponse.json({error:"Growth Project not found."},{status:404});
 const campaign=await db.growthCampaign.create({data:{organizationId:access.organization.id,growthProjectId:projectId,createdById:access.user.id,name:parsed.data.name,objective:parsed.data.objective,startsAt:parsed.data.startsAt?new Date(parsed.data.startsAt):null,endsAt:parsed.data.endsAt?new Date(parsed.data.endsAt):null}});
 await db.auditLog.create({data:{organizationId:access.organization.id,actorId:access.user.id,action:"growth_campaign.created",entityType:"GrowthCampaign",entityId:campaign.id}});
 return NextResponse.json({campaign}, {status:201});
}
