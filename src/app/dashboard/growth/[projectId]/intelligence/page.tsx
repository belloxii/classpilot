import {notFound,redirect} from "next/navigation";
import {getCurrentUser} from "@/lib/auth/session";
import {db} from "@/lib/db";
import {GrowthIntelligenceDashboard} from "@/components/growth/growth-intelligence-dashboard";
export const dynamic="force-dynamic";
export default async function GrowthIntelligencePage({params}:{params:Promise<{projectId:string}>}){
 const {projectId}=await params,user=await getCurrentUser();if(!user)redirect("/login");
 const org=user.memberships[0]?.organization;if(!org)redirect("/dashboard");
 const project=await db.growthProject.findFirst({where:{id:projectId,organizationId:org.id},select:{id:true,name:true}});if(!project)notFound();
 return <GrowthIntelligenceDashboard slug={org.slug} projectId={project.id} projectName={project.name}/>;
}
