import {NextResponse} from "next/server";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";
import {updateEventSchema} from "@/lib/validation/event";
type Context={params:Promise<{slug:string;eventId:string}>};
export const runtime="nodejs";
export async function PATCH(request:Request,context:Context){
 const {slug,eventId}=await context.params;const access=await getOrganizationAccess(slug,"edit_event");
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const parsed=updateEventSchema.safeParse(await request.json().catch(()=>null));
 if(!parsed.success||Object.keys(parsed.data??{}).length===0)return NextResponse.json({error:"Provide at least one valid event field.",issues:parsed.success?undefined:parsed.error.issues},{status:400});
 const data=parsed.data;
 const result=await db.event.updateMany({where:{id:eventId,organizationId:access.organization.id},data:{
  ...(data.title!==undefined?{title:data.title}:{}),...(data.description!==undefined?{description:data.description}:{}),
  ...(data.deliveryMode!==undefined?{deliveryMode:data.deliveryMode}:{}),...(data.timezone!==undefined?{timezone:data.timezone}:{}),
  ...(data.startsAt!==undefined?{startsAt:data.startsAt?new Date(data.startsAt):null}:{}),
  ...(data.endsAt!==undefined?{endsAt:data.endsAt?new Date(data.endsAt):null}:{}),
  ...(data.capacity!==undefined?{capacity:data.capacity}:{}),...(data.status!==undefined?{status:data.status}:{})
 }});
 if(result.count===0)return NextResponse.json({error:"Event not found."},{status:404});
 const event=await db.event.findFirst({where:{id:eventId,organizationId:access.organization.id}});
 await db.auditLog.create({data:{organizationId:access.organization.id,actorId:access.user.id,action:"event.updated",entityType:"Event",entityId:eventId}});
 return NextResponse.json({event});
}
export async function DELETE(_request:Request,context:Context){
 const {slug,eventId}=await context.params;const access=await getOrganizationAccess(slug,"delete_event");
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const result=await db.event.deleteMany({where:{id:eventId,organizationId:access.organization.id}});
 if(result.count===0)return NextResponse.json({error:"Event not found."},{status:404});
 await db.auditLog.create({data:{organizationId:access.organization.id,actorId:access.user.id,action:"event.deleted",entityType:"Event",entityId:eventId}});
 return NextResponse.json({success:true});
}