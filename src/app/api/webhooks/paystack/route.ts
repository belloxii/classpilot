import {NextResponse} from "next/server";
import {db} from "@/lib/db";
import {confirmPaystackPayment,verifyPaystackSignature} from "@/lib/payments/paystack";
export const runtime="nodejs";
export async function POST(request:Request){
 const raw=await request.text();
 if(!verifyPaystackSignature(raw,request.headers.get("x-paystack-signature")))return NextResponse.json({error:"Invalid signature."},{status:401});
 let payload:{event?:string;data?:{reference?:string}};
 try{payload=JSON.parse(raw);}catch{return NextResponse.json({error:"Invalid JSON."},{status:400});}
 const reference=payload.data?.reference;
 if(!reference)return NextResponse.json({received:true});
 if(payload.event!=="charge.success")return NextResponse.json({received:true});
 try{
  await db.paymentWebhookEvent.create({data:{reference:reference+":charge.success",event:"charge.success"}});
 }catch(error){if((error as {code?:string})?.code==="P2002")return NextResponse.json({received:true,duplicate:true});throw error;}
 try{await confirmPaystackPayment(reference,"webhook");}
 catch(error){
  await db.paymentWebhookEvent.deleteMany({where:{reference:reference+":charge.success"}});
  const e=error as {message?:string};return NextResponse.json({error:e.message??"Payment verification failed."},{status:502});
 }
 return NextResponse.json({received:true});
}
