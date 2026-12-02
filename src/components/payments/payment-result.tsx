"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
export function PaymentResult({reference,free}:{reference:string|null;free:boolean}){
 const [state,setState]=useState<"checking"|"success"|"failed">(free?"success":"checking");
 const [message,setMessage]=useState(free?"Your free registration is confirmed.":"Verifying your payment securely with Paystack…");
 useEffect(()=>{let active=true;if(free)return()=>{active=false;};if(!reference){setState("failed");setMessage("No payment reference was provided.");return()=>{active=false;};}
 fetch("/api/payments/verify?reference="+encodeURIComponent(reference)).then(async r=>{const data=await r.json();if(!r.ok)throw new Error(data.error??"Payment could not be verified.");return data;}).then(data=>{if(active){if(data.registrationConfirmed===false){setState("failed");setMessage("Paystack received your payment after the registration hold expired. Your registration is not confirmed. Contact the event organiser with this reference to arrange a refund.");}else{setState("success");setMessage("Your registration is confirmed. Keep your payment reference for your records.");}}}).catch(e=>{if(active){setState("failed");setMessage(e.message??"Payment verification failed. Contact the event organiser if you were charged.");}});
 return()=>{active=false;};},[reference,free]);
 return <main className="payment-result"><section><p className="auth-kicker">CLASS PILOT AI · CHECKOUT</p><div className={"payment-result-icon "+state}>{state==="checking"?"…":state==="success"?"✓":"!"}</div><h1>{state==="checking"?"Confirming payment":state==="success"?"You’re registered":"Payment not confirmed"}</h1><p>{message}</p>{reference&&<small>Reference: {reference}</small>}<Link href="/">Return to ClassPilot</Link></section></main>;
}
