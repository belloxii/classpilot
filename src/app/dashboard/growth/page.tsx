import {redirect} from "next/navigation";
import {getCurrentUser} from "@/lib/auth/session";
import {GrowthProjectsDashboard} from "@/components/growth/growth-projects-dashboard";
export const dynamic="force-dynamic";
export default async function GrowthPage(){
 const user=await getCurrentUser();if(!user)redirect("/login");
 const organization=user.memberships[0]?.organization;if(!organization)redirect("/dashboard");
 return <GrowthProjectsDashboard organizationSlug={organization.slug} organizationName={organization.name}/>;
}
