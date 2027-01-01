import {NextResponse} from "next/server";
import {db} from "@/lib/db";
import {decryptSecret,encryptSecret} from "@/lib/social/crypto";
import {publishTextPost,refreshSocialToken,type SocialProvider} from "@/lib/social/providers";
export const runtime="nodejs";
export async function POST(request:Request){
 const secret=process.env.SOCIAL_PUBLISH_CRON_SECRET;if(!secret||request.headers.get("authorization")!==`Bearer ${secret}`)return NextResponse.json({error:"Unauthorized."},{status:401});
 const now=new Date(),due=await db.scheduledPost.findMany({where:{status:"SCHEDULED",scheduledAt:{lte:now},socialAccount:{status:"CONNECTED"}},include:{socialAccount:true},orderBy:{scheduledAt:"asc"},take:25});
 let published=0,failed=0,retried=0,claimed=0;
 for(const item of due){
  const lock=await db.scheduledPost.updateMany({where:{id:item.id,status:"SCHEDULED",scheduledAt:{lte:now}},data:{status:"PROCESSING",lockedAt:new Date(),attempts:{increment:1}}});if(!lock.count)continue;claimed++;
  try{
   const account=await db.socialAccount.findUnique({where:{id:item.socialAccountId}});if(!account||account.status!=="CONNECTED")throw new Error("Social account is disconnected.");
   let token=decryptSecret(account.accessTokenEncrypted);
   if(account.expiresAt&&account.expiresAt.getTime()<Date.now()+60_000){
    if(!account.refreshTokenEncrypted){await db.socialAccount.update({where:{id:account.id},data:{status:"EXPIRED",lastError:"Access token expired. Reconnect this account."}});throw new Error("Social account token expired. Reconnect the account.");}
    let refreshed;
    try{refreshed=await refreshSocialToken(account.provider as SocialProvider,decryptSecret(account.refreshTokenEncrypted));}
    catch(refreshError){const reason=refreshError instanceof Error?refreshError.message:"Token refresh failed.";await db.socialAccount.update({where:{id:account.id},data:{status:"EXPIRED",lastError:reason}});throw new Error("Could not refresh the social account. Reconnect it before publishing.");}
    token=refreshed.access_token;
    await db.socialAccount.update({where:{id:account.id},data:{accessTokenEncrypted:encryptSecret(token),refreshTokenEncrypted:refreshed.refresh_token?encryptSecret(refreshed.refresh_token):account.refreshTokenEncrypted,expiresAt:refreshed.expires_in?new Date(Date.now()+refreshed.expires_in*1000):null,lastError:null}});
   }
   const result=await publishTextPost(item.provider as SocialProvider,token,account.externalAccountId,item.content);
   await db.scheduledPost.update({where:{id:item.id},data:{status:"PUBLISHED",providerPostId:result.id,publishedAt:new Date(),lockedAt:null,lastError:null}});
   await db.auditLog.create({data:{organizationId:item.organizationId,action:"social_post.published",entityType:"ScheduledPost",entityId:item.id,metadata:{provider:item.provider,providerPostId:result.id}}});published++;
  }catch(error){
   const message=error instanceof Error?error.message:"Social publishing failed.",status=(error as Error&{status?:number}).status;
   if(status===429&&item.attempts<2){
    await db.scheduledPost.update({where:{id:item.id},data:{status:"SCHEDULED",scheduledAt:new Date(Date.now()+5*60_000*(item.attempts+1)),lockedAt:null,lastError:message}});retried++;
   }else{
    await db.scheduledPost.update({where:{id:item.id},data:{status:"FAILED",lockedAt:null,lastError:message}});
    await db.auditLog.create({data:{organizationId:item.organizationId,action:"social_post.failed",entityType:"ScheduledPost",entityId:item.id,metadata:{provider:item.provider,reason:message}}});failed++;
   }
  }
 }
 return NextResponse.json({claimed,published,failed,retried});
}
