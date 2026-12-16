import {NextResponse} from "next/server";
import {z} from "zod";
import {Prisma} from "@prisma/client";
import {db} from "@/lib/db";

type Context={params:Promise<{projectId:string}>};
export const runtime="nodejs";

const payloadSchema=z.discriminatedUnion("action",[
 z.object({action:z.literal("event"),type:z.enum(["PAGE_VIEW","CTA_CLICK","WHATSAPP_CLICK"]),visitorId:z.string().max(80).optional(),utmSource:z.string().max(160).optional(),utmMedium:z.string().max(160).optional(),utmCampaign:z.string().max(160).optional(),utmContent:z.string().max(160).optional(),referrer:z.string().max(1000).optional(),landingPath:z.string().max(1000).optional()}),
 z.object({action:z.literal("lead"),fullName:z.string().trim().min(2).max(120),email:z.email().trim().toLowerCase(),phone:z.string().trim().max(40).optional().nullable(),marketingConsent:z.boolean().default(false),whatsappMarketingConsent:z.boolean().default(false),visitorId:z.string().max(80).optional(),utmSource:z.string().max(160).optional(),utmMedium:z.string().max(160).optional(),utmCampaign:z.string().max(160).optional(),utmContent:z.string().max(160).optional(),referrer:z.string().max(1000).optional(),landingPath:z.string().max(1000).optional()})
]);

export async function POST(request:Request,context:Context){
 const {projectId}=await context.params;
 const parsed=payloadSchema.safeParse(await request.json().catch(()=>null));
 if(!parsed.success)return NextResponse.json({error:"Please check the submitted details."},{status:400});
 const input=parsed.data;
 const project=await db.growthProject.findFirst({where:{id:projectId,publicPageEnabled:true,status:"ACTIVE"},select:{id:true,organizationId:true,name:true,primaryObjective:true,whatsappJoinUrl:true}});
 if(!project)return NextResponse.json({error:"This growth page is unavailable."},{status:404});
 const attribution={source:input.utmSource||null,medium:input.utmMedium||null,campaign:input.utmCampaign||null,content:input.utmContent||null,referrer:input.referrer||null,landingPath:input.landingPath||null};
 if(input.action==="event"){
  await db.growthConversionEvent.create({data:{organizationId:project.organizationId,growthProjectId:project.id,type:input.type,visitorId:input.visitorId||null,...attribution}});
  return NextResponse.json({ok:true});
 }
 let duplicate=false;
 try{
  await db.$transaction(async tx=>{
   const lead=await tx.lead.create({data:{
    organizationId:project.organizationId,growthProjectId:project.id,fullName:input.fullName,email:input.email,
    phone:input.phone||null,source:"WEBSITE",
    sourceDetails:input.utmCampaign?("Campaign: "+input.utmCampaign):"Growth Project: "+project.name,
    marketingConsent:input.marketingConsent,consentAt:input.marketingConsent?new Date():null,whatsappMarketingConsent:input.whatsappMarketingConsent&&Boolean(input.phone),whatsappConsentAt:input.whatsappMarketingConsent&&input.phone?new Date():null,
    utmSource:input.utmSource||null,utmMedium:input.utmMedium||null,utmCampaign:input.utmCampaign||null,utmContent:input.utmContent||null,landingPath:input.landingPath||null
   }});
   await tx.growthConversionEvent.create({data:{organizationId:project.organizationId,growthProjectId:project.id,type:"LEAD_SUBMITTED",visitorId:input.visitorId||null,...attribution,metadata:{leadId:lead.id}}});
  });
 }catch(error){
  if(error instanceof Prisma.PrismaClientKnownRequestError&&error.code==="P2002"){
   duplicate=true;
   await db.growthConversionEvent.create({data:{organizationId:project.organizationId,growthProjectId:project.id,type:"LEAD_SUBMITTED",visitorId:input.visitorId||null,...attribution,metadata:{duplicate:true}}});
  }else throw error;
 }
 return NextResponse.json({ok:true,duplicate,message:duplicate?"You are already on the list.":"Thanks. Your details have been received."},{status:duplicate?200:201});
}
