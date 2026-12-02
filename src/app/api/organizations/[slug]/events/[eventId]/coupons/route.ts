import {NextResponse} from "next/server";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";
import {couponSchema} from "@/lib/validation/sales";
type Context={params:Promise<{slug:string;eventId:string}>};
export const runtime="nodejs";
export async function GET(_request:Request,context:Context){
 const {slug,eventId}=await context.params;const access=await getOrganizationAccess(slug);
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const coupons=await db.coupon.findMany({where:{organizationId:access.organization.id,eventId},orderBy:{createdAt:"desc"}});
 return NextResponse.json({coupons});
}
export async function POST(request:Request,context:Context){
 const {slug,eventId}=await context.params;const access=await getOrganizationAccess(slug,"manage_sales");
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const parsed=couponSchema.safeParse(await request.json().catch(()=>null));
 if(!parsed.success)return NextResponse.json({error:"Invalid coupon.",issues:parsed.error.issues},{status:400});
 const event=await db.event.findFirst({where:{id:eventId,organizationId:access.organization.id},select:{id:true}});
 if(!event)return NextResponse.json({error:"Event not found."},{status:404});
 try{
  const coupon=await db.coupon.create({data:{...parsed.data,code:parsed.data.code.toUpperCase(),organizationId:access.organization.id,eventId,startsAt:parsed.data.startsAt?new Date(parsed.data.startsAt):null,expiresAt:parsed.data.expiresAt?new Date(parsed.data.expiresAt):null}});
  await db.auditLog.create({data:{organizationId:access.organization.id,actorId:access.user.id,action:"coupon.created",entityType:"Coupon",entityId:coupon.id}});
  return NextResponse.json({coupon},{status:201});
 }catch(error){if((error as {code?:string})?.code==="P2002")return NextResponse.json({error:"That coupon code already exists for this event."},{status:409});throw error;}
}
