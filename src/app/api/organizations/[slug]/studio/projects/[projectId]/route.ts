import {NextResponse} from "next/server";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";
type Context={params:Promise<{slug:string;projectId:string}>};
export const runtime="nodejs";
export async function GET(_request:Request,context:Context){
 const {slug,projectId}=await context.params;const access=await getOrganizationAccess(slug);
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const project=await db.studioProject.findFirst({where:{id:projectId,organizationId:access.organization.id},select:{
  id:true,title:true,topic:true,audience:true,level:true,durationHours:true,objectives:true,createdAt:true,updatedAt:true,
  versions:{orderBy:{version:"desc"},select:{id:true,version:true,contentType:true,title:true,content:true,createdAt:true}}
 }});
 if(!project)return NextResponse.json({error:"Studio project not found."},{status:404});
 return NextResponse.json({project});
}
