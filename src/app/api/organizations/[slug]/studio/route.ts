import {NextResponse} from "next/server";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";
type Context={params:Promise<{slug:string}>};
export const runtime="nodejs";
export async function GET(_request:Request,context:Context){
 const {slug}=await context.params;const access=await getOrganizationAccess(slug);
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const projects=await db.studioProject.findMany({where:{organizationId:access.organization.id},orderBy:{updatedAt:"desc"},take:30,select:{
  id:true,title:true,topic:true,audience:true,level:true,durationHours:true,updatedAt:true,
  versions:{orderBy:{version:"desc"},take:1,select:{id:true,version:true,contentType:true,title:true,createdAt:true}}
 }});
 return NextResponse.json({projects});
}
