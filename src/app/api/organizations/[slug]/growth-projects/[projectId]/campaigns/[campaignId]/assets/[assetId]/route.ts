import {NextResponse} from "next/server";
import {z} from "zod";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";
type Context={params:Promise<{slug:string;projectId:string;campaignId:string;assetId:string}>};
const schema=z.object({title:z.string().trim().min(2).max(160).optional(),content:z.string().trim().min(20).max(5000).optional(),callToAction:z.string().trim().max(250).nullable().optional(),status:z.enum(["DRAFT","IN_REVIEW","APPROVED","ARCHIVED"]).optional()}).refine(v=>Object.keys(v).length>0);
export async function PATCH(request:Request,context:Context){
 const {slug,projectId,campaignId,assetId}=await context.params;
 const access=await getOrganizationAccess(slug,"manage_growth");
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const parsed=schema.safeParse(await request.json().catch(()=>null));
 if(!parsed.success)return NextResponse.json({error:"Provide valid asset updates."},{status:400});
 const asset=await db.growthCampaignAsset.findFirst({where:{id:assetId,campaignId,organizationId:access.organization.id,campaign:{growthProjectId:projectId}}});
 if(!asset)return NextResponse.json({error:"Campaign asset not found."},{status:404});
 const contentChanged=parsed.data.content!==undefined&&parsed.data.content!==asset.content;
 const status=parsed.data.status;
 const effectiveStatus=contentChanged?"DRAFT":status;
 const updated=await db.growthCampaignAsset.update({where:{id:asset.id},data:{
  ...parsed.data,
  ...(contentChanged?{version:{increment:1}}:{}),
  ...(effectiveStatus==="APPROVED"?{approvedAt:new Date(),approvedById:access.user.id}:{}),
  ...(effectiveStatus&&effectiveStatus!=="APPROVED"?{approvedAt:null,approvedById:null}:{})
 }});
 await db.auditLog.create({data:{organizationId:access.organization.id,actorId:access.user.id,action:status==="APPROVED"?"growth_campaign_asset.approved":"growth_campaign_asset.updated",entityType:"GrowthCampaignAsset",entityId:asset.id,metadata:{version:updated.version,status:updated.status}}});
 return NextResponse.json({asset:updated});
}
