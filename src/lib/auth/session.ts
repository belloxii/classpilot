import { createHash,randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { db } from "@/lib/db";
export const SESSION_COOKIE="classpilot_session";
const SESSION_DURATION_MS=30*24*60*60*1000;
export function hashSessionToken(token:string){return createHash("sha256").update(token).digest("hex");}
export async function createSession(userId:string){
 const token=randomBytes(32).toString("base64url");
 await db.session.create({data:{tokenHash:hashSessionToken(token),userId,expiresAt:new Date(Date.now()+SESSION_DURATION_MS)}});
 return token;
}
export async function getCurrentUser(){
 const token=(await cookies()).get(SESSION_COOKIE)?.value;if(!token)return null;
 const session=await db.session.findUnique({where:{tokenHash:hashSessionToken(token)},select:{id:true,expiresAt:true,user:{select:{
 id:true,name:true,email:true,memberships:{select:{role:true,organization:{select:{id:true,name:true,slug:true}}},orderBy:{createdAt:"asc"}}
 } } }});
 if(!session)return null;
 if(session.expiresAt<=new Date()){await db.session.delete({where:{id:session.id}}).catch(()=>undefined);return null;}
 return {sessionId:session.id,...session.user};
}
export async function revokeCurrentSession(){
 const token=(await cookies()).get(SESSION_COOKIE)?.value;
 if(token)await db.session.deleteMany({where:{tokenHash:hashSessionToken(token)}});
}
export function sessionCookieOptions(){return {httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax" as const,path:"/",maxAge:SESSION_DURATION_MS/1000};}