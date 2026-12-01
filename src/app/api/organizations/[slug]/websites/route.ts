import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { getOrganizationAccess } from "@/lib/auth/organization";
import { pageSchema } from "@/lib/validation/website";

type Context = { params: Promise<{ slug: string }> };
export const runtime = "nodejs";
const saveSchema = z.object({ eventId: z.string().min(1), title: z.string().trim().min(1).max(180), description: z.string().max(1000).optional().nullable(), schema: pageSchema, publish: z.boolean().default(false) });

export async function GET(_request: Request, context: Context) {
  const { slug } = await context.params;
  const access = await getOrganizationAccess(slug);
  if (!access.ok) return NextResponse.json({ error: access.message }, { status: access.status });
  const [events, pages] = await Promise.all([
    db.event.findMany({ where: { organizationId: access.organization.id }, orderBy: { updatedAt: "desc" }, select: { id: true, title: true, slug: true, status: true, description: true, startsAt: true } }),
    db.sitePage.findMany({ where: { organizationId: access.organization.id }, include: { versions: { orderBy: { version: "desc" }, take: 10, select: { id: true, version: true, createdAt: true } } }, orderBy: { updatedAt: "desc" } })
  ]);
  return NextResponse.json({ events, pages });
}

export async function POST(request: Request, context: Context) {
  const { slug } = await context.params;
  const access = await getOrganizationAccess(slug, "manage_design");
  if (!access.ok) return NextResponse.json({ error: access.message }, { status: access.status });
  const parsed = saveSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid website document.", details: parsed.error.flatten() }, { status: 400 });
  const event = await db.event.findFirst({ where: { id: parsed.data.eventId, organizationId: access.organization.id }, select: { id: true, title: true, slug: true, status: true } });
  if (!event) return NextResponse.json({ error: "Event not found in this workspace." }, { status: 404 });
  if (parsed.data.publish && event.status !== "PUBLISHED") return NextResponse.json({ error: "Publish the event before publishing its public website." }, { status: 409 });
  const existing = await db.sitePage.findUnique({ where: { eventId: event.id }, select: { id: true, currentVersion: true } });
  const version = (existing?.currentVersion ?? 0) + 1;
  const page = await db.$transaction(async (tx) => {
    const saved = existing ? await tx.sitePage.update({ where: { id: existing.id }, data: {
      title: parsed.data.title, description: parsed.data.description, schema: parsed.data.schema, currentVersion: version,
      status: parsed.data.publish ? "PUBLISHED" : "DRAFT", publishedAt: parsed.data.publish ? new Date() : null
    } }) : await tx.sitePage.create({ data: {
      organizationId: access.organization.id, eventId: event.id, title: parsed.data.title, description: parsed.data.description,
      schema: parsed.data.schema, currentVersion: version, status: parsed.data.publish ? "PUBLISHED" : "DRAFT", publishedAt: parsed.data.publish ? new Date() : null
    } });
    await tx.sitePageVersion.create({ data: { sitePageId: saved.id, createdById: access.user.id, version, schema: parsed.data.schema } });
    await tx.auditLog.create({ data: { organizationId: access.organization.id, actorId: access.user.id, action: parsed.data.publish ? "website.published" : "website.saved", entityType: "SitePage", entityId: saved.id } });
    return saved;
  });
  return NextResponse.json({ page, publicUrl: parsed.data.publish ? `/e/${access.organization.slug}/${event.slug}` : null });
}
