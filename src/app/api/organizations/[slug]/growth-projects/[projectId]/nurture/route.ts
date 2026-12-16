import {NextResponse} from "next/server";
import {z} from "zod";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";

type Context={params:Promise<{slug:string;projectId:string}>};
const stepSchema=z.object({
  channel:z.enum(["EMAIL","WHATSAPP"]),
  delayHours:z.number().int().min(0).max(720),
  subject:z.string().trim().max(180).optional(),
  body:z.string().trim().max(5000).optional(),
  templateId:z.string().optional()
}).superRefine((step,ctx)=>{
  if(step.channel==="EMAIL"&&(!step.subject||step.subject.length<2||!step.body||step.body.length<5))ctx.addIssue({code:"custom",message:"Email steps need a subject and message.",path:["body"]});
  if(step.channel==="WHATSAPP"&&!step.templateId)ctx.addIssue({code:"custom",message:"WhatsApp steps must use an approved template.",path:["templateId"]});
});
const createSchema=z.object({name:z.string().trim().min(3).max(120),description:z.string().trim().max(1000).optional().nullable(),steps:z.array(stepSchema).min(1).max(10)});
export async function GET(_:Request,c:Context){
 const {slug,projectId}=await c.params;const a=await getOrganizationAccess(slug);
 if(!a.ok)return NextResponse.json({error:a.message},{status:a.status});
 const project=await db.growthProject.findFirst({where:{id:projectId,organizationId:a.organization.id},select:{id:true}});
 if(!project)return NextResponse.json({error:"Growth Project not found."},{status:404});
 const [sequences,enrollments]=await Promise.all([
  db.nurtureSequence.findMany({where:{organizationId:a.organization.id,growthProjectId:projectId},include:{_count:{select:{enrollments:true}}},orderBy:{updatedAt:"desc"}}),
  db.nurtureEnrollment.findMany({where:{organizationId:a.organization.id,sequence:{growthProjectId:projectId}},include:{lead:{select:{id:true,fullName:true,email:true,marketingConsent:true,optedOutAt:true}},sequence:{select:{id:true,name:true}}},orderBy:{updatedAt:"desc"},take:100})
 ]);
 return NextResponse.json({sequences,enrollments});
}
export async function POST(r:Request,c:Context){
 const {slug,projectId}=await c.params;const a=await getOrganizationAccess(slug,"manage_growth");
 if(!a.ok)return NextResponse.json({error:a.message},{status:a.status});
 const p=createSchema.safeParse(await r.json().catch(()=>null));
 if(!p.success)return NextResponse.json({error:"Provide a name and at least one valid follow-up step.",issues:p.error.issues},{status:400});
 const project=await db.growthProject.findFirst({where:{id:projectId,organizationId:a.organization.id},select:{id:true}});
 if(!project)return NextResponse.json({error:"Growth Project not found."},{status:404});
 const templateIds=p.data.steps.filter(x=>x.channel==="WHATSAPP").map(x=>x.templateId!);
 if(templateIds.length){
  const templates=await db.messageTemplate.findMany({where:{id:{in:templateIds},organizationId:a.organization.id,channel:"WHATSAPP",category:"MARKETING",approved:true,providerTemplateName:{not:null}},select:{id:true}});
  if(templates.length!==new Set(templateIds).size)return NextResponse.json({error:"Every WhatsApp step must use an approved marketing template from this workspace."},{status:400});
 }
 const sequence=await db.nurtureSequence.create({data:{organizationId:a.organization.id,growthProjectId:projectId,createdById:a.user.id,name:p.data.name,description:p.data.description||null,steps:p.data.steps,status:"DRAFT"}});
 await db.auditLog.create({data:{organizationId:a.organization.id,actorId:a.user.id,action:"nurture_sequence.created",entityType:"NurtureSequence",entityId:sequence.id}});
 return NextResponse.json({sequence},{status:201});
}
export async function PATCH(r:Request,c:Context){
 const {slug,projectId}=await c.params;const a=await getOrganizationAccess(slug,"manage_growth");
 if(!a.ok)return NextResponse.json({error:a.message},{status:a.status});
 const p=z.object({sequenceId:z.string(),status:z.enum(["DRAFT","ACTIVE","PAUSED","ARCHIVED"])}).safeParse(await r.json().catch(()=>null));
 if(!p.success)return NextResponse.json({error:"Invalid sequence status."},{status:400});
 const sequence=await db.nurtureSequence.findFirst({where:{id:p.data.sequenceId,organizationId:a.organization.id,growthProjectId:projectId}});
 if(!sequence)return NextResponse.json({error:"Sequence not found."},{status:404});
 const updated=await db.nurtureSequence.update({where:{id:sequence.id},data:{status:p.data.status}});
 await db.auditLog.create({data:{organizationId:a.organization.id,actorId:a.user.id,action:"nurture_sequence.status_updated",entityType:"NurtureSequence",entityId:sequence.id,metadata:{status:p.data.status}}});
 return NextResponse.json({sequence:updated});
}
