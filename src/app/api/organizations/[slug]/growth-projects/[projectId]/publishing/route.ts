import {NextResponse} from "next/server";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";
type Context={params:Promise<{slug:string;projectId:string}>};
export async function GET(_request:Request,context:Context){
 const {slug,projectId}=await context.params,access=await getOrganizationAccess(slug);if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const project=await db.growthProject.findFirst({where:{id:projectId,organizationId:access.organization.id},select:{id:true}});if(!project)return NextResponse.json({error:"Growth Project not found."},{status:404});
 const [accounts,assets,posts]=await Promise.all([
  db.socialAccount.findMany({where:{organizationId:access.organization.id},select:{id:true,provider:true,handle:true,displayName:true,status:true,scopes:true,expiresAt:true,lastError:true},orderBy:{createdAt:"desc"}}),
  db.growthCampaignAsset.findMany({where:{organizationId:access.organization.id,status:"APPROVED",channel:{in:["LINKEDIN","X"]},campaign:{growthProjectId:projectId}},include:{campaign:{select:{id:true,name:true}}},orderBy:{updatedAt:"desc"}}),
  db.scheduledPost.findMany({where:{organizationId:access.organization.id,growthProjectId:projectId},include:{asset:{select:{title:true}},campaign:{select:{name:true}},socialAccount:{select:{handle:true,provider:true}}},orderBy:{scheduledAt:"desc"},take:100})
 ]);
 return NextResponse.json({accounts,assets,posts});
}
