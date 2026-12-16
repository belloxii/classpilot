import {redirect} from "next/navigation";
import {getCurrentUser} from "@/lib/auth/session";
import {LeadsDashboard} from "@/components/leads/leads-dashboard";
export const dynamic="force-dynamic";
export default async function LeadsPage(){
 const user=await getCurrentUser();if(!user)redirect("/login");
 const org=user.memberships[0]?.organization;if(!org)redirect("/dashboard");
 return <LeadsDashboard organizationSlug={org.slug} organizationName={org.name}/>;
}
