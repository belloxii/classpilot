import {NextResponse} from "next/server";
import {db} from "@/lib/db";
import {escapeHtml,renderTemplate,sendEmail,sendWhatsApp} from "@/lib/communications/core";
export const runtime="nodejs";
type Step={channel:"EMAIL"|"WHATSAPP";delayHours:number;subject?:string;body?:string;templateId?:string};
export async function POST(request:Request){
 const secret=process.env.NURTURE_CRON_SECRET;
 if(!secret||request.headers.get("authorization")!==`Bearer ${secret}`)return NextResponse.json({error:"Unauthorized."},{status:401});
 const now=new Date();
 const due=await db.nurtureEnrollment.findMany({where:{status:"ACTIVE",nextRunAt:{lte:now},sequence:{status:"ACTIVE"}},include:{sequence:{include:{growthProject:true}},lead:true},orderBy:{nextRunAt:"asc"},take:50});
 let processed=0,failed=0,skipped=0;
 for(const enrollment of due){
  const claimed=await db.nurtureEnrollment.updateMany({where:{id:enrollment.id,status:"ACTIVE",nextRunAt:enrollment.nextRunAt},data:{nextRunAt:new Date(now.getTime()+15*60*1000)}});
  if(!claimed.count)continue;
  const activeSequence=await db.nurtureSequence.findFirst({where:{id:enrollment.sequenceId,status:"ACTIVE"},select:{id:true}});
  if(!activeSequence){await db.nurtureEnrollment.update({where:{id:enrollment.id},data:{nextRunAt:new Date(Date.now()+60*60*1000)}});continue;}
  const lead=enrollment.lead;
  if(lead.optedOutAt||lead.status==="OPTED_OUT"){
   await db.nurtureEnrollment.update({where:{id:enrollment.id},data:{status:"UNSUBSCRIBED",nextRunAt:null}});
   skipped++;continue;
  }
  const steps=enrollment.sequence.steps as Step[];
  const step=steps[enrollment.currentStep];
  if(!step){await db.nurtureEnrollment.update({where:{id:enrollment.id},data:{status:"COMPLETED",completedAt:new Date(),nextRunAt:null}});continue;}
  const lacksConsent=step.channel==="EMAIL"?(!lead.marketingConsent||!lead.consentAt):(!lead.phone||!lead.whatsappMarketingConsent||!lead.whatsappConsentAt);
  if(lacksConsent){
   const nextIndex=enrollment.currentStep+1,next=steps[nextIndex];
   await db.nurtureEnrollment.update({where:{id:enrollment.id},data:{currentStep:nextIndex,lastRunAt:new Date(),status:next?"ACTIVE":"COMPLETED",completedAt:next?null:new Date(),nextRunAt:next?new Date(Date.now()+next.delayHours*60*60*1000):null}});
   skipped++;continue;
  }
  if(step.channel==="WHATSAPP"&&(!lead.phone||!lead.whatsappMarketingConsent||!lead.whatsappConsentAt)){
   const nextIndex=enrollment.currentStep+1,next=steps[nextIndex];
   await db.nurtureEnrollment.update({where:{id:enrollment.id},data:{currentStep:nextIndex,lastRunAt:new Date(),status:next?"ACTIVE":"COMPLETED",completedAt:next?null:new Date(),nextRunAt:next?new Date(Date.now()+next.delayHours*60*60*1000):null}});
   skipped++;continue;
  }
  const vars={fullName:lead.fullName,firstName:lead.fullName.split(/\s+/)[0],email:lead.email,projectName:enrollment.sequence.growthProject.name,conversionUrl:enrollment.sequence.growthProject.conversionUrl??"",whatsappJoinUrl:enrollment.sequence.growthProject.whatsappJoinUrl??""};
  const log=await db.messageLog.create({data:{organizationId:enrollment.organizationId,channel:step.channel, destination:step.channel==="EMAIL"?lead.email:(lead.phone??""),status:"QUEUED",subject:step.channel==="EMAIL"?renderTemplate(step.subject??"An update for you",vars):null,content:step.channel==="EMAIL"?renderTemplate(step.body??"",vars):"Approved WhatsApp template: "+(step.templateId??"")}});
  try{
   let providerId:string;
   if(step.channel==="EMAIL"){
    if(!step.subject||!step.body)throw new Error("Email step is missing its subject or body.");
    const subject=renderTemplate(step.subject,vars),body=renderTemplate(step.body,vars);
    providerId=await sendEmail(lead.email,subject,`<p>Hello ${escapeHtml(vars.firstName)},</p><div>${escapeHtml(body).replace(/\n/g,"<br>")}</div><p><small>You are receiving this because you opted in to updates from this project.</small></p>`);
   }else{
    if(!lead.phone)throw new Error("Lead has no phone number for WhatsApp.");
    const template=await db.messageTemplate.findFirst({where:{id:step.templateId,organizationId:enrollment.organizationId,channel:"WHATSAPP",category:"MARKETING",approved:true,providerTemplateName:{not:null}}});
    if(!template?.providerTemplateName)throw new Error("The WhatsApp marketing template is no longer approved.");
    providerId=await sendWhatsApp(lead.phone,template.providerTemplateName);
   }
   await db.messageLog.update({where:{id:log.id},data:{status:"SENT",providerMessageId:providerId,sentAt:new Date()}});
   const nextIndex=enrollment.currentStep+1,next=steps[nextIndex];
   await db.nurtureEnrollment.update({where:{id:enrollment.id},data:{currentStep:nextIndex,lastRunAt:new Date(),status:next?"ACTIVE":"COMPLETED",completedAt:next?null:new Date(),nextRunAt:next?new Date(Date.now()+next.delayHours*60*60*1000):null}});
   processed++;
  }catch(error){
   await db.messageLog.update({where:{id:log.id},data:{status:"FAILED",error:error instanceof Error?error.message:"Provider delivery failed."}});
   await db.nurtureEnrollment.update({where:{id:enrollment.id},data:{status:"FAILED",lastRunAt:new Date(),nextRunAt:null}});
   await db.auditLog.create({data:{organizationId:enrollment.organizationId,action:"nurture_delivery.failed",entityType:"NurtureEnrollment",entityId:enrollment.id,metadata:{step:enrollment.currentStep,reason:error instanceof Error?error.message:"Provider delivery failed."}}});
   failed++;
  }
 }
 return NextResponse.json({processed,failed,skipped,checked:due.length});
}
