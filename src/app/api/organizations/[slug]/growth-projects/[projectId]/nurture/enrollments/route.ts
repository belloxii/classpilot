import {NextResponse} from "next/server";
import {z} from "zod";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";
type Context={params:Promise<{slug:string;projectId:string}>};
export async function POST(r:Request,c:Context){
 const {slug,projectId}=await c.params;const a=await getOrganizationAccess(slug,"manage_growth");
 if(!a.ok)return NextResponse.json({error:a.message},{status:a.status});
 const p=z.object({sequenceId:z.string(),leadIds:z.array(z.string()).min(1).max(100)}).safeParse(await r.json().catch(()=>null));
 if(!p.success)return NextResponse.json({error:"Select a sequence and at least one lead."},{status:400});
 const sequence=await db.nurtureSequence.findFirst({where:{id:p.data.sequenceId,organizationId:a.organization.id,growthProjectId:projectId,status:"ACTIVE"}});
 if(!sequence)return NextResponse.json({error:"Activate the sequence before enrolling leads."},{status:409});
 const steps=sequence.steps as {channel:string;delayHours:number}[];
 const includesWhatsApp=steps.some(step=>step.channel==="WHATSAPP"),includesEmail=steps.some(step=>step.channel==="EMAIL");
 const leads=await db.lead.findMany({where:{id:{in:p.data.leadIds},organizationId:a.organization.id,growthProjectId:projectId,optedOutAt:null,status:{not:"OPTED_OUT"},...(includesEmail?{marketingConsent:true,consentAt:{not:null}}:{}),...(includesWhatsApp?{whatsappMarketingConsent:true,whatsappConsentAt:{not:null}}:{})},select:{id:true}});
 if(leads.length!==new Set(p.data.leadIds).size)return NextResponse.json({error:"Every selected lead must have the channel-specific consent required by every step in this sequence. No one was enrolled."},{status:400});
 const first=steps[0];
 const nextRunAt=new Date(Date.now()+first.delayHours*60*60*1000);
 const result=await db.nurtureEnrollment.createMany({data:leads.map(lead=>({organizationId:a.organization.id,sequenceId:sequence.id,leadId:lead.id,nextRunAt})),skipDuplicates:true});
 await db.auditLog.create({data:{organizationId:a.organization.id,actorId:a.user.id,action:"nurture_sequence.leads_enrolled",entityType:"NurtureSequence",entityId:sequence.id,metadata:{requested:leads.length,enrolled:result.count}}});
 return NextResponse.json({enrolled:result.count,alreadyEnrolled:leads.length-result.count});
}
export async function PATCH(r:Request,c:Context){
 const {slug,projectId}=await c.params;const a=await getOrganizationAccess(slug,"manage_growth");
 if(!a.ok)return NextResponse.json({error:a.message},{status:a.status});
 const p=z.object({enrollmentId:z.string(),status:z.enum(["PAUSED","ACTIVE","UNSUBSCRIBED"])}).safeParse(await r.json().catch(()=>null));
 if(!p.success)return NextResponse.json({error:"Invalid enrollment update."},{status:400});
 const enrollment=await db.nurtureEnrollment.findFirst({where:{id:p.data.enrollmentId,organizationId:a.organization.id,sequence:{growthProjectId:projectId}},include:{lead:true,sequence:true}});
 if(!enrollment)return NextResponse.json({error:"Enrollment not found."},{status:404});
 if(p.data.status==="ACTIVE"&&(enrollment.lead.optedOutAt||enrollment.lead.status==="OPTED_OUT"||((enrollment.sequence.steps as {channel:string}[]).some(s=>s.channel==="EMAIL")&&(!enrollment.lead.marketingConsent||!enrollment.lead.consentAt))||((enrollment.sequence.steps as {channel:string}[]).some(s=>s.channel==="WHATSAPP")&&(!enrollment.lead.whatsappMarketingConsent||!enrollment.lead.whatsappConsentAt))))return NextResponse.json({error:"This lead no longer has valid marketing consent."},{status:409});
 const updated=await db.nurtureEnrollment.update({where:{id:enrollment.id},data:{status:p.data.status,nextRunAt:p.data.status==="ACTIVE"?new Date():null}});
 if(p.data.status==="UNSUBSCRIBED")await db.lead.update({where:{id:enrollment.leadId},data:{marketingConsent:false,consentAt:null,whatsappMarketingConsent:false,whatsappConsentAt:null,optedOutAt:new Date(),status:"OPTED_OUT"}});
 await db.auditLog.create({data:{organizationId:a.organization.id,actorId:a.user.id,action:"nurture_enrollment.status_updated",entityType:"NurtureEnrollment",entityId:enrollment.id,metadata:{status:p.data.status}}});
 return NextResponse.json({enrollment:updated});
}
