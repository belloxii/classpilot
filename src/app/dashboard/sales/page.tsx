import {redirect} from "next/navigation";
import {getCurrentUser} from "@/lib/auth/session";
import {SalesDashboard} from "@/components/sales/sales-dashboard";
export const dynamic="force-dynamic";
export default async function SalesPage(){const user=await getCurrentUser();if(!user)redirect("/login");const org=user.memberships[0]?.organization;if(!org)redirect("/dashboard");return <SalesDashboard organizationSlug={org.slug} organizationName={org.name}/>;}
