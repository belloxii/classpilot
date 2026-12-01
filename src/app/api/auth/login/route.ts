import {NextResponse} from "next/server";
import {db} from "@/lib/db";
import {verifyPassword} from "@/lib/auth/password";
import {createSession,SESSION_COOKIE,sessionCookieOptions} from "@/lib/auth/session";
import {loginSchema} from "@/lib/validation/auth";
export const runtime="nodejs";
export async function POST(request:Request){
 const parsed=loginSchema.safeParse(await request.json().catch(()=>null));
 if(!parsed.success)return NextResponse.json({error:"Enter a valid email and password."},{status:400});
 const user=await db.user.findUnique({where:{email:parsed.data.email.toLowerCase()},select:{id:true,name:true,email:true,passwordHash:true}});
 if(!user||!(await verifyPassword(parsed.data.password,user.passwordHash)))return NextResponse.json({error:"Invalid email or password."},{status:401});
 const token=await createSession(user.id);const response=NextResponse.json({user:{id:user.id,name:user.name,email:user.email}});
 response.cookies.set(SESSION_COOKIE,token,sessionCookieOptions());return response;
}