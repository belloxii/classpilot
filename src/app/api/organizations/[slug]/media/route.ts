import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getOrganizationAccess } from "@/lib/auth/organization";
import { isSafePublicImageUrl } from "@/lib/validation/website";
import { z } from "zod";

type Context = { params: Promise<{ slug: string }> };
export const runtime = "nodejs";
const assetSchema = z.object({
  title: z.string().trim().min(1).max(120),
  url: z.string().url().max(2048),
  kind: z.enum(["IMAGE", "LOGO", "BANNER", "ILLUSTRATION"]).default("IMAGE"),
  mimeType: z.string().max(100).default("image/png")
});

export async function GET(_request: Request, context: Context) {
  const { slug } = await context.params;
  const access = await getOrganizationAccess(slug);
  if (!access.ok) return NextResponse.json({ error: access.message }, { status: access.status });
  const assets = await db.mediaAsset.findMany({ where: { organizationId: access.organization.id }, orderBy: { createdAt: "desc" }, take: 100, select: { id: true, title: true, url: true, kind: true, mimeType: true, prompt: true, width: true, height: true, createdAt: true } });
  return NextResponse.json({ assets });
}

export async function POST(request: Request, context: Context) {
  const { slug } = await context.params;
  const access = await getOrganizationAccess(slug, "manage_design");
  if (!access.ok) return NextResponse.json({ error: access.message }, { status: access.status });
  const parsed = assetSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success || !isSafePublicImageUrl(parsed.data?.url ?? "")) return NextResponse.json({ error: "Provide a valid public HTTP(S) image URL." }, { status: 400 });
  const asset = await db.mediaAsset.create({ data: { ...parsed.data, organizationId: access.organization.id, createdById: access.user.id } });
  await db.auditLog.create({ data: { organizationId: access.organization.id, actorId: access.user.id, action: "media_asset.created", entityType: "MediaAsset", entityId: asset.id } });
  return NextResponse.json({ asset }, { status: 201 });
}
