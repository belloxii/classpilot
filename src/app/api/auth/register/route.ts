import {randomUUID} from "node:crypto";
import {NextResponse} from "next/server";
import {Prisma} from "@prisma/client";
import {db} from "@/lib/db";
import {hashPassword} from "@/lib/auth/password";
import {createSession,SESSION_COOKIE,sessionCookieOptions} from "@/lib/auth/session";
import {toSlug} from "@/lib/slug";
import {registerSchema} from "@/lib/validation/auth";
export const runtime="nodejs";
export async function POST(request:Request){
 const parsed=registerSchema.safeParse(await request.json().catch(()=>null));
 if(!parsed.success)return NextResponse.json({error:"Provide a valid name, email, password (at least 12 characters) and workspace name."},{status:400});
 const {name,email,password,organizationName}=parsed.data;const baseSlug=toSlug(organizationName);
 if(!baseSlug)return NextResponse.json({error:"Choose a workspace name containing letters or numbers."},{status:400});
 const passwordHash=await hashPassword(password);
 try{
  const user=await db.$transaction(async tx=>{
   const created=await tx.user.create({data:{name,email:email.toLowerCase(),passwordHash},select:{id:true,name:true,email:true}});
   const organization=await tx.organization.create({data:{name:organizationName,slug:`${baseSlug}-${randomUUID().slice(0,6)}`}});
   await tx.membership.create({data:{userId:created.id,organizationId:organization.id,role:"OWNER"}});
   return created;
  });
  const token=await createSession(user.id);const response=NextResponse.json({user},{status:201});
  response.cookies.set(SESSION_COOKIE,token,sessionCookieOptions());return response;
 }catch(error){
  if(error instanceof Prisma.PrismaClientKnownRequestError&&error.code==="P2002")return NextResponse.json({error:"An account with this email already exists."},{status:409});
  console.error("Registration failed",error);return NextResponse.json({error:"Unable to create your account right now."},{status:500});
 }
}