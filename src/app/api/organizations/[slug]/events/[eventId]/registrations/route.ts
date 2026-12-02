import {NextResponse} from "next/server";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";
type Context={params:Promise<{slug:string;eventId:string}>};
export const runtime="nodejs";
export async function GET(request:Request,context:Context){
 const {slug,eventId}=await context.params;const access=await getOrganizationAccess(slug);
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const event=await db.event.findFirst({where:{id:eventId,organizationId:access.organization.id},select:{id:true}});
 if(!event)return NextResponse.json({error:"Event not found."},{status:404});
 const url=new URL(request.url);const status=url.searchParams.get("status");
 const registrations=await db.registration.findMany({where:{organizationId:access.organization.id,eventId,...(status&&["PENDING_PAYMENT","CONFIRMED","CANCELLED","REFUNDED"].includes(status)?{status:status as never}:{})},orderBy:{createdAt:"desc"},take:500,include:{priceTier:{select:{name:true}},payments:{orderBy:{createdAt:"desc"},take:1,select:{reference:true,status:true,amountKobo:true}}}});
 const summary=await db.registration.groupBy({by:["status"],where:{organizationId:access.organization.id,eventId},_count:{_all:true},_sum:{totalKobo:true}});
 return NextResponse.json({registrations,summary});
}
