import {cookies} from "next/headers";import {db} from "@/lib/db";import {hashSessionToken} from "@/lib/auth/session";
export const LEARNER_COOKIE="classpilot_learner";
export async function getLearnerRegistration(orgSlug:string,eventSlug:string){const token=(await cookies()).get(LEARNER_COOKIE)?.value;if(!token)return null;const s=await db.learnerSession.findUnique({where:{tokenHash:hashSessionToken(token)},include:{registration:{include:{event:{include:{organization:true}}}}}});if(!s||s.expiresAt<=new Date()){if(s)await db.learnerSession.delete({where:{id:s.id}}).catch(()=>undefined);return null;}const r=s.registration;if(r.status!=="CONFIRMED"||r.event.slug!==eventSlug||r.event.organization.slug!==orgSlug)return null;return {sessionId:s.id,registration:r};}

export async function getAccessibleLesson(registrationId:string,lessonId:string,eventId:string,organizationId:string){
 const lesson=await db.lesson.findFirst({where:{id:lessonId,status:"PUBLISHED",module:{eventId,organizationId,status:"PUBLISHED"}},include:{module:{include:{lessons:{where:{status:"PUBLISHED"},orderBy:{sortOrder:"asc"},select:{id:true}}}}}});
 if(!lesson)return null;const now=new Date();if(lesson.releaseAt&&lesson.releaseAt>now||lesson.module.releaseAt&&lesson.module.releaseAt>now)return null;
 if(lesson.module.sequentialAccess){const index=lesson.module.lessons.findIndex(x=>x.id===lesson.id);const previous=lesson.module.lessons.slice(0,index).map(x=>x.id);if(previous.length){const count=await db.lessonProgress.count({where:{registrationId,lessonId:{in:previous}}});if(count!==previous.length)return null;}}
 return lesson;
}
