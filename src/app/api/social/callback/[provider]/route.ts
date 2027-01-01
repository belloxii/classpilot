import {createHash} from "node:crypto";
import {NextResponse} from "next/server";
import {db} from "@/lib/db";
import {exchangeCode,fetchSocialProfile,type SocialProvider} from "@/lib/social/providers";
import {decryptSecret,encryptSecret} from "@/lib/social/crypto";
type Context={params:Promise<{provider:string}>};
export async function GET(request:Request,context:Context){
 const {provider:raw}=await context.params,provider=raw.toUpperCase() as SocialProvider,url=new URL(request.url),state=url.searchParams.get("state"),code=url.searchParams.get("code");
 const fallback=new URL("/dashboard/growth",url.origin);
 if((provider!=="LINKEDIN"&&provider!=="X")||!state)return NextResponse.redirect(fallback);
 const stateHash=createHash("sha256").update(state).digest("hex");
 const record=await db.socialOAuthState.findUnique({where:{stateHash}});
 if(!record||record.provider!==provider||record.expiresAt<=new Date())return NextResponse.redirect(new URL("/dashboard/growth?socialError=expired",url.origin));
 await db.socialOAuthState.delete({where:{id:record.id}}).catch(()=>undefined);
 const destination=new URL("/dashboard/growth/"+record.projectId+"/publishing",url.origin);
 if(url.searchParams.has("error")||!code){destination.searchParams.set("socialError","authorization_denied");return NextResponse.redirect(destination);}
 try{
  const membership=await db.membership.findUnique({where:{userId_organizationId:{userId:record.userId,organizationId:record.organizationId}},select:{id:true}});
  if(!membership)throw new Error("Workspace access was removed before the account could be connected.");
  const verifier=record.verifierEncrypted?decryptSecret(record.verifierEncrypted):undefined;
  const token=await exchangeCode(provider,code,verifier);
  const profile=await fetchSocialProfile(provider,token.access_token);
  const account=await db.socialAccount.upsert({where:{organizationId_provider_externalAccountId:{organizationId:record.organizationId,provider,externalAccountId:profile.id}},create:{organizationId:record.organizationId,connectedById:record.userId,provider,externalAccountId:profile.id,handle:profile.handle,displayName:profile.displayName,accessTokenEncrypted:encryptSecret(token.access_token),refreshTokenEncrypted:token.refresh_token?encryptSecret(token.refresh_token):null,scopes:token.scope||"",expiresAt:token.expires_in?new Date(Date.now()+token.expires_in*1000):null,status:"CONNECTED",lastError:null},update:{connectedById:record.userId,handle:profile.handle,displayName:profile.displayName,accessTokenEncrypted:encryptSecret(token.access_token),refreshTokenEncrypted:token.refresh_token?encryptSecret(token.refresh_token):null,scopes:token.scope||"",expiresAt:token.expires_in?new Date(Date.now()+token.expires_in*1000):null,status:"CONNECTED",lastError:null}});
  await db.auditLog.create({data:{organizationId:record.organizationId,actorId:record.userId,action:"social_account.connected",entityType:"SocialAccount",entityId:account.id,metadata:{provider,handle:profile.handle}}});
  destination.searchParams.set("connected",provider.toLowerCase());return NextResponse.redirect(destination);
 }catch(error){destination.searchParams.set("socialError",error instanceof Error?error.message.slice(0,160):"connection_failed");return NextResponse.redirect(destination);}
}
