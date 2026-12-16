import {NextResponse} from "next/server";
import {z} from "zod";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";

type Context={params:Promise<{slug:string;leadId:string}>};
export const runtime="nodejs";
const updateSchema=z.object({
 status:z.enum(["NEW","CONTACTED","QUALIFIED","REGISTRATION_STARTED","REGISTERED","DISQUALIFIED","OPTED_OUT"]).optional(),
 notes:z.string().trim().max(5000).nullable().optional(),
 marketingConsent:z.boolean().optional(),
 whatsappMarketingConsent:z.boolean().optional(),
 eventId:z.string().min(1).nullable().optional()
}).refine(value=>Object.keys(value).length>0);

export async function PATCH(request:Request,context:Context){
 const {slug,leadId}=await context.params;
 const access=await getOrganizationAccess(slug,"manage_leads");
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const parsed=updateSchema.safeParse(await request.json().catch(()=>null));
 if(!parsed.success)return NextResponse.json({error:"Provide valid lead updates.",issues:parsed.error.issues},{status:400});
 const input=parsed.data;
 if(input.eventId){
  const event=await db.event.findFirst({where:{id:input.eventId,organizationId:access.organization.id},select:{id:true}});
  if(!event)return NextResponse.json({error:"The selected programme was not found in this workspace."},{status:404});
 }
 const consentUpdate=input.marketingConsent===undefined?{}:{
  marketingConsent:input.marketingConsent,
  consentAt:input.marketingConsent?new Date():null,
  ...(input.marketingConsent?{optedOutAt:null}:{})
 };
 const whatsappConsentUpdate=input.whatsappMarketingConsent===undefined?{}:{
  whatsappMarketingConsent:input.whatsappMarketingConsent,
  whatsappConsentAt:input.whatsappMarketingConsent?new Date():null
 };
 const result=await db.lead.updateMany({where:{id:leadId,organizationId:access.organization.id},data:{
  ...(input.status!==undefined?{status:input.status}:{}),
  ...(input.notes!==undefined?{notes:input.notes}:{}),
  ...(input.eventId!==undefined?{eventId:input.eventId}:{}),
  ...consentUpdate,
  ...whatsappConsentUpdate,
  ...(input.status==="OPTED_OUT"?{marketingConsent:false,consentAt:null,whatsappMarketingConsent:false,whatsappConsentAt:null,optedOutAt:new Date()}: {})
 }});
 if(!result.count)return NextResponse.json({error:"Prospective learner not found."},{status:404});
 await db.auditLog.create({data:{organizationId:access.organization.id,actorId:access.user.id,action:"lead.updated",entityType:"Lead",entityId:leadId}});
 const lead=await db.lead.findFirst({where:{id:leadId,organizationId:access.organization.id},include:{event:{select:{id:true,title:true}}}});
 return NextResponse.json({lead});
}
