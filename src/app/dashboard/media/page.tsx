import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { MediaLibrary } from "@/components/media/media-library";
export const dynamic = "force-dynamic";
export default async function MediaPage() { const user = await getCurrentUser(); if (!user) redirect("/login"); const org = user.memberships[0]?.organization; if (!org) redirect("/dashboard"); return <MediaLibrary organizationSlug={org.slug} organizationName={org.name}/>; }
