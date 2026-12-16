import {notFound,redirect} from "next/navigation";
import {getCurrentUser} from "@/lib/auth/session";
import {db} from "@/lib/db";
import {NurtureStudio} from "@/components/growth/nurture-studio";
export const dynamic="force-dynamic";
export default async function NurturePage({params}:{params:Promise<{projectId:string}>}){
 const {projectId}=await params;const user=await getCurrentUser();if(!user)redirect("/login");
 const organization=user.memberships[0]?.organization;if(!organization)redirect("/dashboard");
 const project=await db.growthProject.findFirst({where:{id:projectId,organizationId:organization.id},select:{id:true,name:true}});
 if(!project)notFound();
 return <NurtureStudio slug={organization.slug} projectId={project.id} projectName={project.name}/>;
}
