"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {useSearchParams} from "next/navigation";
export default function PaymentCallbackPage(){
 const params=useSearchParams();const reference=params.get("reference");const [state,setState]=useState<"checking"|"success"|"failed">("checking");const [message,setMessage]=useState("Verifying your payment securely with Paystack…");
 useEffect(()=>{let active=true;if(!reference){setState("failed");setMessage("No payment reference was provided.");return;}
 fetch("/api/payments/verify?reference="+encodeURIComponent(reference)).then(async r=>{const data=await r.json();if(!r.ok)throw new Error(data.error??"Payment could not be verified.");return data;}).then(()=>{if(active){setState("success");setMessage("Your registration is confirmed. A payment receipt will be sent by the payment provider.");}}).catch(e=>{if(active){setState("failed");setMessage(e.message??"Payment verification failed. Contact the event organiser if you were charged.");}});
 return()=>{active=false;};},[reference]);
 return <main className="payment-result"><section><p className="auth-kicker">CLASS PILOT AI · CHECKOUT</p><div className={"payment-result-icon "+state}>{state==="checking"?"…":state==="success"?"✓":"!"}</div><h1>{state==="checking"?"Confirming payment":state==="success"?"You’re registered":"Payment not confirmed"}</h1><p>{message}</p>{reference&&<small>Reference: {reference}</small>}<Link href="/dashboard">Return to ClassPilot</Link></section></main>;
}
