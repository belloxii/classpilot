import {randomUUID} from "node:crypto";
import {NextResponse} from "next/server";
import {z} from "zod";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";
const schema=z.object({assetId:z.string().min(1),socialAccountId:z.string().min(1),scheduledAt:z.iso.datetime(),timezone:z.string().min(1).max(80)});
type Context={params:Promise<{slug:string;projectId:string;campaignId:string}>};
function validTimezone(value:string){try{new Intl.DateTimeFormat("en-US",{timeZone:value});return true;}catch{return false;}}
export async function GET(_request:Request,context:Context){
 const {slug,projectId,campaignId}=await context.params,access=await getOrganizationAccess(slug);if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const campaign=await db.growthCampaign.findFirst({where:{id:campaignId,growthProjectId:projectId,organizationId:access.organization.id},select:{id:true}});if(!campaign)return NextResponse.json({error:"Campaign not found."},{status:404});
 const posts=await db.scheduledPost.findMany({where:{organizationId:access.organization.id,campaignId},include:{asset:{select:{title:true,channel:true}},socialAccount:{select:{provider:true,handle:true}}},orderBy:{scheduledAt:"desc"},take:100});
 return NextResponse.json({posts});
}
export async function POST(request:Request,context:Context){
 const {slug,projectId,campaignId}=await context.params,access=await getOrganizationAccess(slug,"manage_growth");if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const parsed=schema.safeParse(await request.json().catch(()=>null));if(!parsed.success)return NextResponse.json({error:"Provide an approved asset, connected account, schedule time and timezone."},{status:400});
 const {assetId,socialAccountId,scheduledAt,timezone}=parsed.data,when=new Date(scheduledAt);
 if(!validTimezone(timezone))return NextResponse.json({error:"Choose a valid IANA timezone."},{status:400});
 if(!Number.isFinite(when.getTime())||when.getTime()<Date.now()+2*60*1000||when.getTime()>Date.now()+90*86400000)return NextResponse.json({error:"Schedule posts at least two minutes and no more than 90 days ahead."},{status:400});
 const [campaign,asset,account]=await Promise.all([
  db.growthCampaign.findFirst({where:{id:campaignId,growthProjectId:projectId,organizationId:access.organization.id},select:{id:true}}),
  db.growthCampaignAsset.findFirst({where:{id:assetId,campaignId,organizationId:access.organization.id},select:{id:true,title:true,content:true,callToAction:true,channel:true,status:true}}),
  db.socialAccount.findFirst({where:{id:socialAccountId,organizationId:access.organization.id},select:{id:true,provider:true,status:true,expiresAt:true}})
 ]);
 if(!campaign)return NextResponse.json({error:"Campaign not found."},{status:404});
 if(!asset||asset.status!=="APPROVED")return NextResponse.json({error:"Only approved campaign assets can be scheduled."},{status:400});
 const expectedChannel=account?.provider==="LINKEDIN"?"LINKEDIN":account?.provider==="X"?"X":null;
 if(!account||account.status!=="CONNECTED"||account.expiresAt&&account.expiresAt<=new Date())return NextResponse.json({error:"Connect or reconnect the social account before scheduling."},{status:400});
 if(asset.channel!==expectedChannel)return NextResponse.json({error:"The asset channel must match the connected social account."},{status:400});
 const content=asset.content+(asset.callToAction?"\n\n"+asset.callToAction:"");
 const length=Array.from(content).length,limit=account.provider==="X"?280:3000;
 if(length>limit)return NextResponse.json({error:account.provider+" text is too long ("+length+" characters; maximum "+limit+"). Edit the approved asset before scheduling."},{status:400});
 const post=await db.scheduledPost.create({data:{organizationId:access.organization.id,growthProjectId:projectId,campaignId,assetId,socialAccountId,createdById:access.user.id,provider:account.provider,content,scheduledAt:when,timezone,status:"SCHEDULED",idempotencyKey:randomUUID()}});
 await db.auditLog.create({data:{organizationId:access.organization.id,actorId:access.user.id,action:"social_post.scheduled",entityType:"ScheduledPost",entityId:post.id,metadata:{provider:post.provider,scheduledAt:post.scheduledAt.toISOString(),timezone}}});
 return NextResponse.json({post},{status:201});
}
