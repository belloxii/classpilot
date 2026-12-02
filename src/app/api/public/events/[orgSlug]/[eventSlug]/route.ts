import {NextResponse} from "next/server";
import {db} from "@/lib/db";
type Context={params:Promise<{orgSlug:string;eventSlug:string}>};
export async function GET(_request:Request,context:Context){
 const {orgSlug,eventSlug}=await context.params;
 const event=await db.event.findFirst({where:{slug:eventSlug,status:"PUBLISHED",organization:{slug:orgSlug}},select:{id:true,title:true,description:true,startsAt:true,endsAt:true,timezone:true,capacity:true,organization:{select:{name:true,slug:true}},priceTiers:{where:{isActive:true},orderBy:{sortOrder:"asc"},select:{id:true,name:true,description:true,amountKobo:true,currency:true,capacity:true}}}});
 if(!event)return NextResponse.json({error:"Event not found."},{status:404});
 return NextResponse.json({event});
}
