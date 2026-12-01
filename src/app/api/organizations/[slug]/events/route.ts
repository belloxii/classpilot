import {randomUUID} from "node:crypto";
import {NextResponse} from "next/server";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";
import {toSlug} from "@/lib/slug";
import {createEventSchema} from "@/lib/validation/event";
type Context={params:Promise<{slug:string}>};
export const runtime="nodejs";
export async function GET(_request:Request,context:Context){
 const {slug}=await context.params;const access=await getOrganizationAccess(slug);
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const events=await db.event.findMany({where:{organizationId:access.organization.id},orderBy:[{startsAt:"asc"},{updatedAt:"desc"}],select:{id:true,title:true,slug:true,description:true,status:true,deliveryMode:true,timezone:true,startsAt:true,endsAt:true,capacity:true,createdAt:true,updatedAt:true}});
 return NextResponse.json({events});
}
export async function POST(request:Request,context:Context){
 const {slug}=await context.params;const access=await getOrganizationAccess(slug,"create_event");
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const parsed=createEventSchema.safeParse(await request.json().catch(()=>null));
 if(!parsed.success)return NextResponse.json({error:"Check the event details.",issues:parsed.error.issues},{status:400});
 const baseSlug=toSlug(parsed.data.title)||"masterclass";
 const event=await db.$transaction(async tx=>{
  const created=await tx.event.create({data:{organizationId:access.organization.id,title:parsed.data.title,slug:`${baseSlug}-${randomUUID().slice(0,6)}`,description:parsed.data.description,deliveryMode:parsed.data.deliveryMode,timezone:parsed.data.timezone,startsAt:parsed.data.startsAt?new Date(parsed.data.startsAt):null,endsAt:parsed.data.endsAt?new Date(parsed.data.endsAt):null,capacity:parsed.data.capacity}});
  await tx.auditLog.create({data:{organizationId:access.organization.id,actorId:access.user.id,action:"event.created",entityType:"Event",entityId:created.id}});return created;
 });
 return NextResponse.json({event},{status:201});
}