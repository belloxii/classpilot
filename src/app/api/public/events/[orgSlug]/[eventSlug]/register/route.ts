import {randomUUID} from "node:crypto";
import {NextResponse} from "next/server";
import {db} from "@/lib/db";
import {registrationSchema} from "@/lib/validation/sales";
import {initializePaystack} from "@/lib/payments/paystack";
import {calculateCouponDiscount} from "@/lib/payments/pricing";
type Context={params:Promise<{orgSlug:string;eventSlug:string}>};
export const runtime="nodejs";
const HOLD_MINUTES=20;
export async function POST(request:Request,context:Context){
 const {orgSlug,eventSlug}=await context.params;
 const parsed=registrationSchema.safeParse(await request.json().catch(()=>null));
 if(!parsed.success)return NextResponse.json({error:"Check your registration details.",issues:parsed.error.issues},{status:400});
 const event=await db.event.findFirst({where:{slug:eventSlug,status:"PUBLISHED",organization:{slug:orgSlug}},select:{id:true,title:true,capacity:true,organizationId:true,organization:{select:{name:true,slug:true}}}});
 if(!event)return NextResponse.json({error:"This event is not available for registration."},{status:404});
 const tier=await db.priceTier.findFirst({where:{id:parsed.data.priceTierId,eventId:event.id,organizationId:event.organizationId,isActive:true}});
 if(!tier)return NextResponse.json({error:"The selected ticket is no longer available."},{status:404});
 const couponCode=parsed.data.couponCode?.toUpperCase()||null;
 const now=new Date();const expiresAt=new Date(now.getTime()+HOLD_MINUTES*60*1000);
 let registration;
 try{
  registration=await db.$transaction(async tx=>{
   await tx.$queryRaw`SELECT pg_advisory_xact_lock(hashtext(${event.id}))`;
   const expired=await tx.registration.findMany({where:{eventId:event.id,status:"PENDING_PAYMENT",expiresAt:{lte:now},couponId:{not:null}},select:{couponId:true,couponReserved:true}});
   for(const item of expired)if(item.couponId&&item.couponReserved)await tx.coupon.updateMany({where:{id:item.couponId,reservedCount:{gt:0}},data:{reservedCount:{decrement:1}}});
   await tx.registration.updateMany({where:{eventId:event.id,status:"PENDING_PAYMENT",expiresAt:{lte:now}},data:{status:"CANCELLED",couponReserved:false}});
   const occupied=await tx.registration.count({where:{eventId:event.id,OR:[{status:"CONFIRMED"},{status:"PENDING_PAYMENT",expiresAt:{gt:now}}]}});
   if(event.capacity!==null&&occupied>=event.capacity)throw Object.assign(new Error("This event is fully booked."),{status:409});
   const tierSold=await tx.registration.count({where:{priceTierId:tier.id,OR:[{status:"CONFIRMED"},{status:"PENDING_PAYMENT",expiresAt:{gt:now}}]}});
   if(tier.capacity!==null&&tierSold>=tier.capacity)throw Object.assign(new Error("This ticket tier is sold out."),{status:409});
   let coupon=null;let discountKobo=0;
   if(couponCode){
    coupon=await tx.coupon.findFirst({where:{organizationId:event.organizationId,eventId:event.id,code:couponCode,isActive:true}});
    if(!coupon)throw Object.assign(new Error("This coupon code is invalid."),{status:400});
    if(coupon.startsAt&&coupon.startsAt>now)throw Object.assign(new Error("This coupon is not active yet."),{status:400});
    if(coupon.expiresAt&&coupon.expiresAt<now)throw Object.assign(new Error("This coupon has expired."),{status:400});
    if(coupon.maxRedemptions!==null&&coupon.redeemedCount+coupon.reservedCount>=coupon.maxRedemptions)throw Object.assign(new Error("This coupon has reached its redemption limit."),{status:409});
    discountKobo=calculateCouponDiscount(tier.amountKobo,coupon.discountType,coupon.discountValue);
    if(coupon.maxRedemptions!==null){
     const reserved=await tx.coupon.updateMany({where:{id:coupon.id,redeemedCount:{lt:coupon.maxRedemptions},reservedCount:{lt:coupon.maxRedemptions-coupon.redeemedCount}},data:{reservedCount:{increment:1}}});
     if(!reserved.count)throw Object.assign(new Error("This coupon has reached its redemption limit."),{status:409});
    }else await tx.coupon.update({where:{id:coupon.id},data:{reservedCount:{increment:1}}});
   }
   const totalKobo=Math.max(0,tier.amountKobo-discountKobo);
   return tx.registration.create({data:{organizationId:event.organizationId,eventId:event.id,priceTierId:tier.id,couponId:coupon?.id??null,couponCode,couponReserved:Boolean(coupon),fullName:parsed.data.fullName,email:parsed.data.email,phone:parsed.data.phone,whatsappConsent:parsed.data.whatsappConsent,amountKobo:tier.amountKobo,discountKobo,totalKobo,currency:"NGN",status:totalKobo===0?"CONFIRMED":"PENDING_PAYMENT",expiresAt:totalKobo===0?null:expiresAt,confirmedAt:totalKobo===0?now:null}});
  });
 }catch(error){
  const e=error as {status?:number;code?:string;message?:string};
  if(e.code==="P2002")return NextResponse.json({error:"This email address has already registered for the event."},{status:409});
  return NextResponse.json({error:e.message??"Registration could not be completed."},{status:e.status??409});
 }
 await db.auditLog.create({data:{organizationId:event.organizationId,action:"registration.created",entityType:"Registration",entityId:registration.id,metadata:{eventId:event.id,status:registration.status,totalKobo:registration.totalKobo}}});
 if(registration.totalKobo===0){
  if(registration.couponId){await db.$transaction(async tx=>{await tx.coupon.update({where:{id:registration.couponId!},data:{reservedCount:{decrement:1},redeemedCount:{increment:1}}});await tx.registration.update({where:{id:registration.id},data:{couponReserved:false}});});}
  return NextResponse.json({success:true,free:true,registrationId:registration.id,message:"Your place is confirmed."},{status:201});
 }
 const reference="CP_"+randomUUID().replaceAll("-","");
 const payment=await db.payment.create({data:{organizationId:event.organizationId,eventId:event.id,registrationId:registration.id,reference,amountKobo:registration.totalKobo,currency:"NGN",status:"INITIATED"}});
 try{
  const base=process.env.NEXT_PUBLIC_APP_URL??new URL(request.url).origin;
  const initialized=await initializePaystack({email:registration.email,amountKobo:registration.totalKobo,reference,callbackUrl:new URL("/payments/callback",base).toString(),metadata:{registrationId:registration.id,eventId:event.id,eventTitle:event.title,organization:event.organization.name}});
  await db.payment.update({where:{id:payment.id},data:{status:"PENDING",authorizationUrl:initialized.authorization_url}});
  return NextResponse.json({success:true,authorizationUrl:initialized.authorization_url,reference},{status:201});
 }catch(error){
  await db.$transaction(async tx=>{
   await tx.payment.update({where:{id:payment.id},data:{status:"FAILED"}});
   await tx.registration.update({where:{id:registration.id},data:{status:"CANCELLED",expiresAt:null,couponReserved:false}});
   if(registration.couponId&&registration.couponReserved)await tx.coupon.updateMany({where:{id:registration.couponId,reservedCount:{gt:0}},data:{reservedCount:{decrement:1}}});
  });
  const e=error as {status?:number;message?:string};
  return NextResponse.json({error:e.message??"Could not start payment. Please try again."},{status:e.status??502});
 }
}
