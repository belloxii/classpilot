import {NextResponse} from "next/server";
import {confirmPaystackPayment} from "@/lib/payments/paystack";
export const runtime="nodejs";
export async function GET(request:Request){
 const reference=new URL(request.url).searchParams.get("reference");
 if(!reference||reference.length>100)return NextResponse.json({error:"A valid payment reference is required."},{status:400});
 try{return NextResponse.json(await confirmPaystackPayment(reference));}
 catch(error){const e=error as {status?:number;message?:string};return NextResponse.json({error:e.message??"Payment verification failed."},{status:e.status??502});}
}
