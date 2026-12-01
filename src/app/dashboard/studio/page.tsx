import {redirect} from "next/navigation";
import {getCurrentUser} from "@/lib/auth/session";
import {StudioClient} from "@/components/studio/studio-client";
export const dynamic="force-dynamic";
export default async function StudioPage(){
 const user=await getCurrentUser();if(!user)redirect("/login");
 const organization=user.memberships[0]?.organization;if(!organization)redirect("/dashboard");
 return <StudioClient organizationSlug={organization.slug} organizationName={organization.name}/>;
}
