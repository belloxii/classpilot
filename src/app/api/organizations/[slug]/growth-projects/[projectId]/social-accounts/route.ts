import {NextResponse} from "next/server";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";
type Context={params:Promise<{slug:string;projectId:string}>};
export async function GET(_request:Request,context:Context){
 const {slug,projectId}=await context.params,access=await getOrganizationAccess(slug);if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const project=await db.growthProject.findFirst({where:{id:projectId,organizationId:access.organization.id},select:{id:true}});if(!project)return NextResponse.json({error:"Growth Project not found."},{status:404});
 const accounts=await db.socialAccount.findMany({where:{organizationId:access.organization.id},select:{id:true,provider:true,handle:true,displayName:true,status:true,scopes:true,expiresAt:true,lastError:true,createdAt:true},orderBy:{createdAt:"desc"}});
 return NextResponse.json({accounts});
}
