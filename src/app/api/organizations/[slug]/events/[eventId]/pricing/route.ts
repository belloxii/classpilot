import {NextResponse} from "next/server";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";
import {priceTierSchema} from "@/lib/validation/sales";
type Context={params:Promise<{slug:string;eventId:string}>};
export const runtime="nodejs";
export async function GET(_request:Request,context:Context){
 const {slug,eventId}=await context.params;const access=await getOrganizationAccess(slug);
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const event=await db.event.findFirst({where:{id:eventId,organizationId:access.organization.id},select:{id:true}});
 if(!event)return NextResponse.json({error:"Event not found."},{status:404});
 const tiers=await db.priceTier.findMany({where:{eventId,organizationId:access.organization.id},orderBy:{sortOrder:"asc"},include:{_count:{select:{registrations:true}}}});
 return NextResponse.json({tiers});
}
export async function POST(request:Request,context:Context){
 const {slug,eventId}=await context.params;const access=await getOrganizationAccess(slug,"manage_sales");
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const parsed=priceTierSchema.safeParse(await request.json().catch(()=>null));
 if(!parsed.success)return NextResponse.json({error:"Invalid ticket tier.",issues:parsed.error.issues},{status:400});
 const event=await db.event.findFirst({where:{id:eventId,organizationId:access.organization.id},select:{id:true}});
 if(!event)return NextResponse.json({error:"Event not found."},{status:404});
 const tier=await db.priceTier.create({data:{...parsed.data,organizationId:access.organization.id,eventId}});
 await db.auditLog.create({data:{organizationId:access.organization.id,actorId:access.user.id,action:"pricing.tier_created",entityType:"PriceTier",entityId:tier.id}});
 return NextResponse.json({tier},{status:201});
}
