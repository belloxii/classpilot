import {notFound,redirect} from "next/navigation";
import {getCurrentUser} from "@/lib/auth/session";
import {db} from "@/lib/db";
import {GrowthAnalyticsDashboard} from "@/components/growth/growth-analytics-dashboard";
export const dynamic="force-dynamic";
export default async function GrowthAnalyticsPage({params}:{params:Promise<{projectId:string}>}){
 const {projectId}=await params,user=await getCurrentUser();if(!user)redirect("/login");
 const organization=user.memberships[0]?.organization;if(!organization)redirect("/dashboard");
 const project=await db.growthProject.findFirst({where:{id:projectId,organizationId:organization.id},select:{id:true,name:true}});
 if(!project)notFound();
 return <GrowthAnalyticsDashboard slug={organization.slug} projectId={project.id} projectName={project.name}/>;
}
