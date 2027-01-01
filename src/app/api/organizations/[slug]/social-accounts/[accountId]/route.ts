import {NextResponse} from "next/server";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";
type Context={params:Promise<{slug:string;accountId:string}>};
export async function DELETE(_request:Request,context:Context){
 const {slug,accountId}=await context.params,access=await getOrganizationAccess(slug,"manage_growth");if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const result=await db.socialAccount.updateMany({where:{id:accountId,organizationId:access.organization.id},data:{status:"REVOKED",accessTokenEncrypted:"",refreshTokenEncrypted:null,lastError:"Disconnected by workspace user."}});
 if(!result.count)return NextResponse.json({error:"Connected account not found."},{status:404});
 await db.auditLog.create({data:{organizationId:access.organization.id,actorId:access.user.id,action:"social_account.disconnected",entityType:"SocialAccount",entityId:accountId}});
 return NextResponse.json({success:true});
}
