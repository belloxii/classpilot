import { createHmac, timingSafeEqual } from "node:crypto";
import { db } from "@/lib/db";

const PAYSTACK_API="https://api.paystack.co";
function secret(){const key=process.env.PAYSTACK_SECRET_KEY;if(!key)throw Object.assign(new Error("Paystack is not configured."),{status:503});return key;}
async function requestPaystack(path:string,init:RequestInit){
 const response=await fetch(PAYSTACK_API+path,{...init,headers:{Authorization:"Bearer "+secret(),"Content-Type":"application/json",...(init.headers??{})},signal:AbortSignal.timeout(15000)});
 const data=await response.json().catch(()=>null);
 if(!response.ok||!data?.status)throw Object.assign(new Error(data?.message??"Payment provider request failed."),{status:502});
 return data.data;
}
export async function initializePaystack(input:{email:string;amountKobo:number;reference:string;callbackUrl:string;metadata:Record<string,string>}){
 return requestPaystack("/transaction/initialize",{method:"POST",body:JSON.stringify({email:input.email,amount:input.amountKobo,currency:"NGN",reference:input.reference,callback_url:input.callbackUrl,metadata:input.metadata})}) as Promise<{authorization_url:string;access_code:string;reference:string}>;
}
export async function verifyPaystack(reference:string){
 return requestPaystack("/transaction/verify/"+encodeURIComponent(reference),{method:"GET"}) as Promise<{status:string;reference:string;amount:number;currency:string;id:number;paid_at?:string;gateway_response?:string}>;
}
export function verifyPaystackSignature(rawBody:string,signature:string|null){
 const key=process.env.PAYSTACK_SECRET_KEY;if(!key||!signature)return false;
 const expected=createHmac("sha512",key).update(rawBody).digest("hex");
 const a=Buffer.from(expected,"hex"),b=Buffer.from(signature,"hex");
 return a.length===b.length&&timingSafeEqual(a,b);
}
export async function confirmPaystackPayment(reference:string,providerEvent="callback"){
 const verified=await verifyPaystack(reference);
 const payment=await db.payment.findUnique({where:{reference},include:{registration:true}});
 if(!payment)throw Object.assign(new Error("Payment reference not found."),{status:404});
 if(verified.reference!==reference||verified.status!=="success"||verified.amount!==payment.amountKobo||verified.currency!==payment.currency){
  if(payment.status!=="SUCCESS")await db.payment.update({where:{id:payment.id},data:{status:"FAILED",rawResponse:verified as object}});
  throw Object.assign(new Error("Payment could not be verified. Please contact the event organiser if you were charged."),{status:402});
 }
 let registrationConfirmed=true;
 await db.$transaction(async tx=>{
  const current=await tx.payment.findUnique({where:{id:payment.id},include:{registration:true}});
  if(!current||current.status==="SUCCESS")return;
  if(current.registration.status==="CANCELLED"||current.registration.status==="REFUNDED"){
   registrationConfirmed=false;
   if(current.registration.couponId)await tx.coupon.update({where:{id:current.registration.couponId},data:{redeemedCount:{increment:1}}});
  }else if(current.registration.status!=="CONFIRMED"){
   if(current.registration.couponId){
    await tx.coupon.update({where:{id:current.registration.couponId},data:{...(current.registration.couponReserved?{reservedCount:{decrement:1}}:{}),redeemedCount:{increment:1}}});
   }
   await tx.registration.update({where:{id:current.registrationId},data:{status:"CONFIRMED",confirmedAt:new Date(),expiresAt:null,couponReserved:false}});
  }
  await tx.payment.update({where:{id:current.id},data:{status:"SUCCESS",providerId:String(verified.id),paidAt:verified.paid_at?new Date(verified.paid_at):new Date(),rawResponse:verified as object}});
  await tx.auditLog.create({data:{organizationId:current.organizationId,action:registrationConfirmed?"payment.confirmed":"payment.received_after_registration_expired",entityType:"Payment",entityId:current.id,metadata:{reference,providerEvent,registrationConfirmed}}});
 });
 const finalRegistration=await db.registration.findUnique({where:{id:payment.registrationId},select:{status:true}});
 return {success:true,registrationConfirmed:finalRegistration?.status==="CONFIRMED",reference,registrationId:payment.registrationId};
}
