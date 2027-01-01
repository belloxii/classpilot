import {createHash,randomBytes} from "node:crypto";
import {NextResponse} from "next/server";
import {getOrganizationAccess} from "@/lib/auth/organization";
import {db} from "@/lib/db";
import {authorizationUrl,createPkce,type SocialProvider} from "@/lib/social/providers";
import {encryptSecret} from "@/lib/social/crypto";
type Context={params:Promise<{slug:string;projectId:string;provider:string}>};
export async function GET(_request:Request,context:Context){
 const {slug,projectId,provider:raw}=await context.params;const provider=raw.toUpperCase() as SocialProvider;
 if(provider!=="LINKEDIN"&&provider!=="X")return NextResponse.json({error:"Unsupported social provider."},{status:400});
 const access=await getOrganizationAccess(slug,"manage_growth");if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const project=await db.growthProject.findFirst({where:{id:projectId,organizationId:access.organization.id},select:{id:true}});if(!project)return NextResponse.json({error:"Growth Project not found."},{status:404});
 try{
  const state=randomBytes(32).toString("base64url"),pkce=provider==="X"?createPkce():null;
  await db.socialOAuthState.create({data:{stateHash:createHash("sha256").update(state).digest("hex"),provider,organizationId:access.organization.id,userId:access.user.id,projectId,verifierEncrypted:pkce?encryptSecret(pkce.verifier):null,expiresAt:new Date(Date.now()+10*60*1000)}});
  return NextResponse.redirect(authorizationUrl(provider,state,pkce?.verifier));
 }catch(error){return NextResponse.json({error:error instanceof Error?error.message:"Could not start social account connection."},{status:500});}
}
