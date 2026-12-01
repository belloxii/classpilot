"use client";
import {useState,type FormEvent} from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";
export default function LoginPage(){
 const router=useRouter();const [error,setError]=useState("");const [busy,setBusy]=useState(false);
 async function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();setBusy(true);setError("");const form=new FormData(event.currentTarget);
  const response=await fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:form.get("email"),password:form.get("password")})});
  const data=await response.json();setBusy(false);if(!response.ok)return setError(data.error??"Unable to sign in.");
  router.push("/dashboard");router.refresh();
 }
 return <main className="auth-shell"><section className="auth-card"><Link href="/" className="auth-brand">ClassPilot <span>AI</span></Link><p className="auth-kicker">WELCOME BACK</p><h1>Sign in to your workspace</h1><p className="auth-muted">Pick up where you left off and keep your next class moving.</p><form onSubmit={submit} className="auth-form"><label>Email address<input name="email" type="email" autoComplete="email" required /></label><label>Password<input name="password" type="password" autoComplete="current-password" required /></label>{error&&<p className="form-error" role="alert">{error}</p>}<button disabled={busy}>{busy?"Signing in…":"Sign in"}</button></form><p className="auth-footer">New to ClassPilot? <Link href="/signup">Create an account</Link></p></section></main>;
}