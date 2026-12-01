import {NextResponse} from "next/server";
import {db} from "@/lib/db";
import {getOrganizationAccess} from "@/lib/auth/organization";
import {generateWithAI,AIProviderError} from "@/lib/ai/provider";
import {buildGenerationPrompt} from "@/lib/ai/prompts";
import {parseGeneratedContent} from "@/lib/ai/parse";
import {generateContentSchema} from "@/lib/validation/studio";
type Context={params:Promise<{slug:string}>};
export const runtime="nodejs";
export async function POST(request:Request,context:Context){
 const {slug}=await context.params;
 const access=await getOrganizationAccess(slug,"create_content");
 if(!access.ok)return NextResponse.json({error:access.message},{status:access.status});
 const parsed=generateContentSchema.safeParse(await request.json().catch(()=>null));
 if(!parsed.success)return NextResponse.json({error:"Check the masterclass details and learning objectives.",issues:parsed.error.issues},{status:400});
 const input=parsed.data;
 const dayStart=new Date();dayStart.setHours(0,0,0,0);
 const generatedToday=await db.contentVersion.count({where:{createdById:access.user.id,createdAt:{gte:dayStart}}});
 if(generatedToday>=20)return NextResponse.json({error:"Daily AI generation limit reached. Try again tomorrow."},{status:429});
 const projectId=input.projectId;
 if(projectId){
  const existing=await db.studioProject.findFirst({where:{id:projectId,organizationId:access.organization.id},select:{id:true}});
  if(!existing)return NextResponse.json({error:"Studio project not found."},{status:404});
 }
 const prompt=buildGenerationPrompt(input);
 try{
  const result=await generateWithAI(prompt);
  const content=parseGeneratedContent(result.content);
  const saved=await db.$transaction(async tx=>{
   const project=projectId
    ?await tx.studioProject.update({where:{id:projectId},data:{title:content.title,topic:input.topic,audience:input.audience,level:input.level,durationHours:input.durationHours,objectives:input.objectives}})
    :await tx.studioProject.create({data:{organizationId:access.organization.id,createdById:access.user.id,title:content.title,topic:input.topic,audience:input.audience,level:input.level,durationHours:input.durationHours,objectives:input.objectives}});
   const latest=await tx.contentVersion.aggregate({where:{projectId:project.id},_max:{version:true}});
   const version=(latest._max.version??0)+1;
   const contentVersion=await tx.contentVersion.create({data:{projectId:project.id,createdById:access.user.id,version,contentType:input.contentType,title:content.title,content:JSON.parse(JSON.stringify(content)),prompt,provider:result.provider,model:result.model}});
   await tx.auditLog.create({data:{organizationId:access.organization.id,actorId:access.user.id,action:"studio.content.generated",entityType:"StudioProject",entityId:project.id,metadata:{version,contentType:input.contentType,provider:result.provider,model:result.model}}});
   return {project,contentVersion};
  });
  return NextResponse.json({project:{id:saved.project.id,title:saved.project.title},version:{id:saved.contentVersion.id,version:saved.contentVersion.version,contentType:saved.contentVersion.contentType,createdAt:saved.contentVersion.createdAt},content},{status:201});
 }catch(error){
  if(error instanceof AIProviderError)return NextResponse.json({error:error.message},{status:error.status});
  if(error instanceof Error&&error.message.startsWith("The AI"))return NextResponse.json({error:error.message},{status:502});
  throw error;
 }
}
