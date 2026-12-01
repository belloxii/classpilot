"use client";
import {useState,type FormEvent} from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";
export default function SignupPage(){
 const router=useRouter();const [error,setError]=useState("");const [busy,setBusy]=useState(false);
 async function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();setBusy(true);setError("");const form=new FormData(event.currentTarget);
  const response=await fetch("/api/auth/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:form.get("name"),email:form.get("email"),password:form.get("password"),organizationName:form.get("organizationName")})});
  const data=await response.json();setBusy(false);if(!response.ok)return setError(data.error??"Unable to create your account.");
  router.push("/dashboard");router.refresh();
 }
 return <main className="auth-shell"><section className="auth-card"><Link href="/" className="auth-brand">ClassPilot <span>AI</span></Link><p className="auth-kicker">GET STARTED</p><h1>Create your instructor account</h1><p className="auth-muted">Your account comes with a private workspace to manage your classes.</p><form onSubmit={submit} className="auth-form"><label>Your name<input name="name" autoComplete="name" minLength={2} maxLength={80} required /></label><label>Email address<input name="email" type="email" autoComplete="email" required /></label><label>Workspace name<input name="organizationName" minLength={2} maxLength={80} placeholder="e.g. Bello Learning Studio" required /></label><label>Password<input name="password" type="password" autoComplete="new-password" minLength={12} maxLength={128} required /><small>Use at least 12 characters.</small></label>{error&&<p className="form-error" role="alert">{error}</p>}<button disabled={busy}>{busy?"Creating account…":"Create account"}</button></form><p className="auth-footer">Already registered? <Link href="/login">Sign in</Link></p></section></main>;
}