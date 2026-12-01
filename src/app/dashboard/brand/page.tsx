import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { BrandKitClient } from "@/components/brand/brand-kit-client";
export const dynamic = "force-dynamic";
export default async function BrandPage() { const user = await getCurrentUser(); if (!user) redirect("/login"); const org = user.memberships[0]?.organization; if (!org) redirect("/dashboard"); return <BrandKitClient organizationSlug={org.slug} organizationName={org.name}/>; }
