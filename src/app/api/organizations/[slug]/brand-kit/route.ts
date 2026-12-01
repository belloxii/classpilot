import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getOrganizationAccess } from "@/lib/auth/organization";
import { brandKitSchema } from "@/lib/validation/website";

type Context = { params: Promise<{ slug: string }> };
export const runtime = "nodejs";

export async function GET(_request: Request, context: Context) {
  const { slug } = await context.params;
  const access = await getOrganizationAccess(slug);
  if (!access.ok) return NextResponse.json({ error: access.message }, { status: access.status });
  const brandKit = await db.brandKit.findUnique({ where: { organizationId: access.organization.id } });
  return NextResponse.json({ brandKit });
}

export async function PUT(request: Request, context: Context) {
  const { slug } = await context.params;
  const access = await getOrganizationAccess(slug, "manage_design");
  if (!access.ok) return NextResponse.json({ error: access.message }, { status: access.status });
  const parsed = brandKitSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid brand kit.", details: parsed.error.flatten() }, { status: 400 });
  const brandKit = await db.brandKit.upsert({
    where: { organizationId: access.organization.id },
    create: { organizationId: access.organization.id, ...parsed.data },
    update: parsed.data
  });
  await db.auditLog.create({ data: { organizationId: access.organization.id, actorId: access.user.id, action: "brand_kit.updated", entityType: "BrandKit", entityId: brandKit.id } });
  return NextResponse.json({ brandKit });
}
