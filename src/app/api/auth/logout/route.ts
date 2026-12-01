import {NextResponse} from "next/server";
import {revokeCurrentSession,SESSION_COOKIE} from "@/lib/auth/session";
export const runtime="nodejs";
export async function POST(){
 await revokeCurrentSession();const response=NextResponse.json({success:true});
 response.cookies.set(SESSION_COOKIE,"",{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:0});
 return response;
}