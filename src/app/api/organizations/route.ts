import {randomUUID} from "node:crypto";
import {NextResponse} from "next/server";
import {z} from "zod";
import {db} from "@/lib/db";
import {getCurrentUser} from "@/lib/auth/session";
import {toSlug} from "@/lib/slug";
const schema=z.object({name:z.string().trim().min(2).max(80)});
export const runtime="nodejs";
export async function POST(request:Request){
 const user=await getCurrentUser();if(!user)return NextResponse.json({error:"Authentication required."},{status:401});
 const parsed=schema.safeParse(await request.json().catch(()=>null));
 if(!parsed.success)return NextResponse.json({error:"Enter a valid workspace name."},{status:400});
 const baseSlug=toSlug(parsed.data.name);if(!baseSlug)return NextResponse.json({error:"Workspace name must contain letters or numbers."},{status:400});
 const organization=await db.$transaction(async tx=>{
  const created=await tx.organization.create({data:{name:parsed.data.name,slug:`${baseSlug}-${randomUUID().slice(0,6)}`}});
  await tx.membership.create({data:{userId:user.id,organizationId:created.id,role:"OWNER"}});return created;
 });
 return NextResponse.json({organization},{status:201});
}