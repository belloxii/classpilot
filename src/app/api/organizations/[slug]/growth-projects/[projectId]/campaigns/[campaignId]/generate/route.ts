import {NextResponse} from "next/server";
import {z} from "zod";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";
import {generateWithAI,AIProviderError} from "@/lib/ai/provider";
import {growthObjectiveLabels} from "@/lib/validation/growth";
import {hasCompleteAidaCoverage} from "@/lib/growth/aida";
type Context={params:Promise<{slug:string;projectId:string;campaignId:string}>};
const outputSchema=z.object({campaignSummary:z.string().min(20).max(1200),assets:z.array(z.object({
 aidaStage:z.enum(["ATTENTION","INTEREST","DESIRE","ACTION"]),
 channel:z.enum(["WHATSAPP","EMAIL","INSTAGRAM","FACEBOOK","LINKEDIN","X","TIKTOK","WEBSITE","OFFLINE"]),
 format:z.string().min(2).max(80),title:z.string().min(2).max(160),content:z.string().min(20).max(5000),
 callToAction:z.string().max(250).nullable(),dayOffset:z.number().int().min(0).max(90)
})).min(3).max(12)});
export async function POST(_request:Request,context:Context){
 const {slug,projectId,campaignId}=await context.params;
 const access=await getOrganizationAccess(slug,"manage_growth");
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const campaign=await db.growthCampaign.findFirst({where:{id:campaignId,growthProjectId:projectId,organizationId:access.organization.id},include:{growthProject:true}});
 if(!campaign)return NextResponse.json({error:"Campaign not found."},{status:404});
 const dayStart=new Date();dayStart.setHours(0,0,0,0);
 const count=await db.auditLog.count({where:{organizationId:access.organization.id,actorId:access.user.id,action:"growth_campaign.generated",createdAt:{gte:dayStart}}});
 if(count>=20)return NextResponse.json({error:"Daily campaign generation limit reached. Try again tomorrow."},{status:429});
 const project=campaign.growthProject;
 const strategy=project.strategy?JSON.stringify(project.strategy):"No saved strategy. Use only the brief below and clearly avoid inventing research.";
 const prompt=[
 "You are ClassPilot AI Campaign Studio. Generate practical, on-brand draft marketing assets using the AIDA framework. Return strict JSON matching {campaignSummary:string,assets:[{aidaStage,channel,format,title,content,callToAction,dayOffset}]}.",
 "Allowed aidaStage values: ATTENTION, INTEREST, DESIRE, ACTION. Create 4-8 distinct assets and include at least one useful asset for EACH of the four stages. ATTENTION earns relevant awareness; INTEREST educates and engages; DESIRE builds credible preference using only supplied proof and real benefits; ACTION asks for one clear measurable next step. Keep the message and CTA appropriate to its stage. Allowed channel values: WHATSAPP, EMAIL, INSTAGRAM, FACEBOOK, LINKEDIN, X, TIKTOK, WEBSITE, OFFLINE. Each content item must be ready for human editing, specific and useful, with one clear CTA. dayOffset is a whole number from 0 to 90.",
 "Respect the project's primary objective and existing conversion destinations. Do not invent prices, dates, testimonials, customer results, market statistics, scarcity, guarantees or product capabilities. Use placeholders like [date] or [price] when missing. Do not claim an external action occurred. Never send, publish or schedule anything; all outputs are drafts for review.",
 "For WhatsApp, write respectful opt-in community copy, not unsolicited bulk outreach. For email, include a subject line in title and body copy in content. Do not include fabricated tracking URLs.",
 "Project: "+project.name,"Description: "+(project.description||"Not supplied"),"Primary objective: "+growthObjectiveLabels[project.primaryObjective],"Audience: "+project.audience,"Offer: "+(project.offer||"Not supplied"),"Success metric: "+project.successMetric,"Primary destination: "+(project.conversionUrl||"Use the configured public project page"),"WhatsApp invite: "+(project.whatsappJoinUrl||"Not configured"),"Approved strategy context: "+strategy,"Campaign name: "+campaign.name,"Campaign objective: "+campaign.objective,"Campaign start date: "+(campaign.startsAt?.toISOString()||"Not specified")
 ].join("\n\n");
 try{
  const generated=await generateWithAI(prompt);let raw:unknown;
  try{raw=JSON.parse(generated.content);}catch{return NextResponse.json({error:"The AI returned an invalid campaign format. Please try again."},{status:502});}
  const parsed=outputSchema.safeParse(raw);
  if(!parsed.success)return NextResponse.json({error:"The generated campaign did not meet the required structure. Please try again."},{status:502});
  if(!hasCompleteAidaCoverage(parsed.data.assets))return NextResponse.json({error:"The generated campaign must include at least one asset for Attention, Interest, Desire and Action. Please try again."},{status:502});
  const base=campaign.startsAt||new Date();
  const saved=await db.$transaction(async tx=>{
   const assets=await Promise.all(parsed.data.assets.map(asset=>tx.growthCampaignAsset.create({data:{
    organizationId:access.organization.id,campaignId:campaign.id,createdById:access.user.id,channel:asset.channel,format:asset.format,aidaStage:asset.aidaStage,title:asset.title,content:asset.content,callToAction:asset.callToAction,
    scheduledFor:new Date(base.getTime()+asset.dayOffset*86400000)
   }})));
   await tx.growthCampaign.update({where:{id:campaign.id},data:{strategy:{campaignSummary:parsed.data.campaignSummary,provider:generated.provider,model:generated.model}}});
   await tx.auditLog.create({data:{organizationId:access.organization.id,actorId:access.user.id,action:"growth_campaign.generated",entityType:"GrowthCampaign",entityId:campaign.id,metadata:{assetCount:assets.length,provider:generated.provider,model:generated.model}}});
   return assets;
  });
  return NextResponse.json({campaignSummary:parsed.data.campaignSummary,assets:saved},{status:201});
 }catch(error){if(error instanceof AIProviderError)return NextResponse.json({error:error.message},{status:error.status});throw error;}
}
