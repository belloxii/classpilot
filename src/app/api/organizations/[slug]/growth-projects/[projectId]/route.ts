import {NextResponse} from "next/server";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";
import {updateGrowthProjectSchema} from "@/lib/validation/growth";
type Context={params:Promise<{slug:string;projectId:string}>};
export const runtime="nodejs";

export async function GET(_request:Request,context:Context){
 const {slug,projectId}=await context.params;
 const access=await getOrganizationAccess(slug);
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const project=await db.growthProject.findFirst({where:{id:projectId,organizationId:access.organization.id}});
 if(!project)return NextResponse.json({error:"Growth Project not found."},{status:404});
 return NextResponse.json({project});
}

export async function PATCH(request:Request,context:Context){
 const {slug,projectId}=await context.params;
 const access=await getOrganizationAccess(slug,"manage_growth");
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const parsed=updateGrowthProjectSchema.safeParse(await request.json().catch(()=>null));
 if(!parsed.success)return NextResponse.json({error:"Provide valid Growth Project updates.",issues:parsed.error.issues},{status:400});
 const input=parsed.data;
 const updated=await db.growthProject.updateMany({where:{id:projectId,organizationId:access.organization.id},data:{
  ...input,
  ...(input.targetDate!==undefined?{targetDate:input.targetDate?new Date(input.targetDate):null}:{})
 }});
 if(!updated.count)return NextResponse.json({error:"Growth Project not found."},{status:404});
 await db.auditLog.create({data:{organizationId:access.organization.id,actorId:access.user.id,action:"growth_project.updated",entityType:"GrowthProject",entityId:projectId}});
 const project=await db.growthProject.findFirst({where:{id:projectId,organizationId:access.organization.id}});
 return NextResponse.json({project});
}
