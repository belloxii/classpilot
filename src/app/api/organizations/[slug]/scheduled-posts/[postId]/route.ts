import {NextResponse} from "next/server";
import {z} from "zod";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";
const schema=z.object({action:z.enum(["CANCEL","RESCHEDULE"]),scheduledAt:z.iso.datetime().optional(),timezone:z.string().min(1).max(80).optional()});
type Context={params:Promise<{slug:string;postId:string}>};
export async function PATCH(request:Request,context:Context){
 const {slug,postId}=await context.params,access=await getOrganizationAccess(slug,"manage_growth");if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const parsed=schema.safeParse(await request.json().catch(()=>null));if(!parsed.success)return NextResponse.json({error:"Provide a valid cancellation or reschedule action."},{status:400});
 const post=await db.scheduledPost.findFirst({where:{id:postId,organizationId:access.organization.id}});
 if(!post)return NextResponse.json({error:"Scheduled post not found."},{status:404});
 if(!["SCHEDULED","FAILED"].includes(post.status))return NextResponse.json({error:"Only scheduled or failed posts can be changed."},{status:409});
 let updated;
 if(parsed.data.action==="CANCEL"){
  updated=await db.scheduledPost.update({where:{id:post.id},data:{status:"CANCELLED",lastError:null}});
 }else{
  if(!parsed.data.scheduledAt||!parsed.data.timezone)return NextResponse.json({error:"A new schedule time and timezone are required."},{status:400});
  const when=new Date(parsed.data.scheduledAt);try{new Intl.DateTimeFormat("en-US",{timeZone:parsed.data.timezone});}catch{return NextResponse.json({error:"Choose a valid IANA timezone."},{status:400});}
  if(!Number.isFinite(when.getTime())||when.getTime()<Date.now()+2*60*1000||when.getTime()>Date.now()+90*86400000)return NextResponse.json({error:"Choose a time at least two minutes and no more than 90 days ahead."},{status:400});
  updated=await db.scheduledPost.update({where:{id:post.id},data:{status:"SCHEDULED",scheduledAt:when,timezone:parsed.data.timezone,attempts:0,lastError:null,lockedAt:null}});
 }
 await db.auditLog.create({data:{organizationId:access.organization.id,actorId:access.user.id,action:parsed.data.action==="CANCEL"?"social_post.cancelled":"social_post.rescheduled",entityType:"ScheduledPost",entityId:post.id}});
 return NextResponse.json({post:updated});
}
