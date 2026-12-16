import {NextResponse} from "next/server";
import {z} from "zod";
import {Prisma} from "@prisma/client";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";

type Context={params:Promise<{slug:string}>};
export const runtime="nodejs";
const createLeadSchema=z.object({
 fullName:z.string().trim().min(2).max(120),
 email:z.email().trim().toLowerCase(),
 phone:z.string().trim().max(40).optional().nullable(),
 company:z.string().trim().max(160).optional().nullable(),
 eventId:z.string().min(1).optional().nullable(),
 source:z.enum(["MANUAL","WEBSITE","WHATSAPP","REFERRAL","SOCIAL","PARTNER","OTHER"]).default("MANUAL"),
 sourceDetails:z.string().trim().max(500).optional().nullable(),
 notes:z.string().trim().max(5000).optional().nullable(),
 marketingConsent:z.boolean().default(false),
 whatsappMarketingConsent:z.boolean().default(false)
});

export async function GET(request:Request,context:Context){
 const {slug}=await context.params;
 const access=await getOrganizationAccess(slug,"manage_leads");
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const url=new URL(request.url),status=url.searchParams.get("status"),query=url.searchParams.get("q")?.trim(),growthProjectId=url.searchParams.get("growthProjectId");
 if(growthProjectId){const project=await db.growthProject.findFirst({where:{id:growthProjectId,organizationId:access.organization.id},select:{id:true}});if(!project)return NextResponse.json({error:"Growth Project not found."},{status:404});}
 const leads=await db.lead.findMany({
  where:{organizationId:access.organization.id,...(growthProjectId?{growthProjectId}:{}),
   ...(status&&["NEW","CONTACTED","QUALIFIED","REGISTRATION_STARTED","REGISTERED","DISQUALIFIED","OPTED_OUT"].includes(status)?{status:status as never}:{}),
   ...(query?{OR:[{fullName:{contains:query,mode:"insensitive"}},{email:{contains:query,mode:"insensitive"}},{company:{contains:query,mode:"insensitive"}}]}:{})
  },
  orderBy:{updatedAt:"desc"},take:300,
  include:{event:{select:{id:true,title:true}}}
 });
 const summary=await db.lead.groupBy({by:["status"],where:{organizationId:access.organization.id},_count:{_all:true}});
 return NextResponse.json({leads,summary});
}

export async function POST(request:Request,context:Context){
 const {slug}=await context.params;
 const access=await getOrganizationAccess(slug,"manage_leads");
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const parsed=createLeadSchema.safeParse(await request.json().catch(()=>null));
 if(!parsed.success)return NextResponse.json({error:"Check the prospective learner details.",issues:parsed.error.issues},{status:400});
 const input=parsed.data;
 if(input.eventId){
  const event=await db.event.findFirst({where:{id:input.eventId,organizationId:access.organization.id},select:{id:true}});
  if(!event)return NextResponse.json({error:"The selected programme was not found in this workspace."},{status:404});
 }
 try{
  const lead=await db.$transaction(async tx=>{
   const created=await tx.lead.create({data:{
    organizationId:access.organization.id,eventId:input.eventId??null,fullName:input.fullName,email:input.email,
    phone:input.phone||null,company:input.company||null,source:input.source,sourceDetails:input.sourceDetails||null,
    notes:input.notes||null,marketingConsent:input.marketingConsent,consentAt:input.marketingConsent?new Date():null,whatsappMarketingConsent:input.whatsappMarketingConsent,whatsappConsentAt:input.whatsappMarketingConsent?new Date():null
   }});
   await tx.auditLog.create({data:{organizationId:access.organization.id,actorId:access.user.id,action:"lead.created",entityType:"Lead",entityId:created.id}});
   return created;
  });
  return NextResponse.json({lead},{status:201});
 }catch(error){
  if(error instanceof Prisma.PrismaClientKnownRequestError&&error.code==="P2002")return NextResponse.json({error:"A prospective learner with this email already exists in your workspace."},{status:409});
  throw error;
 }
}
