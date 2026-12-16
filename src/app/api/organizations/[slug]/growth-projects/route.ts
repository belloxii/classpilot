import {NextResponse} from "next/server";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";
import {createGrowthProjectSchema} from "@/lib/validation/growth";
type Context={params:Promise<{slug:string}>};
export const runtime="nodejs";

export async function GET(_request:Request,context:Context){
 const {slug}=await context.params;
 const access=await getOrganizationAccess(slug);
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const projects=await db.growthProject.findMany({where:{organizationId:access.organization.id},orderBy:{updatedAt:"desc"}});
 return NextResponse.json({projects});
}

export async function POST(request:Request,context:Context){
 const {slug}=await context.params;
 const access=await getOrganizationAccess(slug,"manage_growth");
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const parsed=createGrowthProjectSchema.safeParse(await request.json().catch(()=>null));
 if(!parsed.success)return NextResponse.json({error:"Check the Growth Project details.",issues:parsed.error.issues},{status:400});
 const input=parsed.data;
 const project=await db.$transaction(async tx=>{
  const created=await tx.growthProject.create({data:{
   organizationId:access.organization.id,createdById:access.user.id,name:input.name,
   description:input.description||null,primaryObjective:input.primaryObjective,
   secondaryObjectives:input.secondaryObjectives.filter(x=>x!==input.primaryObjective),
   audience:input.audience,offer:input.offer||null,successMetric:input.successMetric,
   targetValue:input.targetValue??null,targetDate:input.targetDate?new Date(input.targetDate):null,
   whatsappJoinUrl:input.whatsappJoinUrl||null,
   conversionUrl:input.conversionUrl||null
  }});
  await tx.auditLog.create({data:{organizationId:access.organization.id,actorId:access.user.id,action:"growth_project.created",entityType:"GrowthProject",entityId:created.id,metadata:{primaryObjective:created.primaryObjective}}});
  return created;
 });
 return NextResponse.json({project},{status:201});
}
