import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { WebsiteBuilder } from "@/components/website/website-builder";
export const dynamic = "force-dynamic";
export default async function WebsitesPage() { const user = await getCurrentUser(); if (!user) redirect("/login"); const org = user.memberships[0]?.organization; if (!org) redirect("/dashboard"); return <WebsiteBuilder organizationSlug={org.slug} organizationName={org.name}/>; }
