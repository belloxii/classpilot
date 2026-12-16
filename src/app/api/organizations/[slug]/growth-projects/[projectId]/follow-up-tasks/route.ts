import {NextResponse} from "next/server";
import {z} from "zod";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";
type Context={params:Promise<{slug:string;projectId:string}>};
export async function GET(_:Request,c:Context){
 const {slug,projectId}=await c.params;const a=await getOrganizationAccess(slug);
 if(!a.ok)return NextResponse.json({error:a.message},{status:a.status});
 const tasks=await db.followUpTask.findMany({where:{organizationId:a.organization.id,lead:{growthProjectId:projectId}},include:{lead:{select:{id:true,fullName:true,email:true}},assignedTo:{select:{id:true,name:true,email:true}}},orderBy:[{status:"asc"},{dueAt:"asc"},{createdAt:"desc"}],take:200});
 return NextResponse.json({tasks});
}
export async function POST(r:Request,c:Context){
 const {slug,projectId}=await c.params;const a=await getOrganizationAccess(slug,"manage_growth");
 if(!a.ok)return NextResponse.json({error:a.message},{status:a.status});
 const p=z.object({leadId:z.string(),title:z.string().trim().min(3).max(160),notes:z.string().trim().max(3000).optional().nullable(),dueAt:z.iso.datetime().optional().nullable(),assignedToId:z.string().optional().nullable()}).safeParse(await r.json().catch(()=>null));
 if(!p.success)return NextResponse.json({error:"Provide a lead and valid follow-up task."},{status:400});
 const lead=await db.lead.findFirst({where:{id:p.data.leadId,organizationId:a.organization.id,growthProjectId:projectId},select:{id:true}});
 if(!lead)return NextResponse.json({error:"Lead not found in this Growth Project."},{status:404});
 if(p.data.assignedToId){const member=await db.membership.findFirst({where:{userId:p.data.assignedToId,organizationId:a.organization.id}});if(!member)return NextResponse.json({error:"Assignee must belong to this organization."},{status:400});}
 const task=await db.followUpTask.create({data:{organizationId:a.organization.id,leadId:lead.id,createdById:a.user.id,assignedToId:p.data.assignedToId??a.user.id,title:p.data.title,notes:p.data.notes||null,dueAt:p.data.dueAt?new Date(p.data.dueAt):null}});
 await db.auditLog.create({data:{organizationId:a.organization.id,actorId:a.user.id,action:"follow_up_task.created",entityType:"FollowUpTask",entityId:task.id}});
 return NextResponse.json({task},{status:201});
}
export async function PATCH(r:Request,c:Context){
 const {slug,projectId}=await c.params;const a=await getOrganizationAccess(slug,"manage_growth");
 if(!a.ok)return NextResponse.json({error:a.message},{status:a.status});
 const p=z.object({taskId:z.string(),status:z.enum(["OPEN","COMPLETED","CANCELLED"])}).safeParse(await r.json().catch(()=>null));
 if(!p.success)return NextResponse.json({error:"Invalid task update."},{status:400});
 const task=await db.followUpTask.findFirst({where:{id:p.data.taskId,organizationId:a.organization.id,lead:{growthProjectId:projectId}}});
 if(!task)return NextResponse.json({error:"Follow-up task not found."},{status:404});
 const updated=await db.followUpTask.update({where:{id:task.id},data:{status:p.data.status,completedAt:p.data.status==="COMPLETED"?new Date():null}});
 await db.auditLog.create({data:{organizationId:a.organization.id,actorId:a.user.id,action:"follow_up_task.status_updated",entityType:"FollowUpTask",entityId:task.id,metadata:{status:p.data.status}}});
 return NextResponse.json({task:updated});
}
