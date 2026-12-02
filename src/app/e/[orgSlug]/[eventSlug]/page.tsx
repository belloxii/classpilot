import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { pageSchema } from "@/lib/validation/website";
import { PageRenderer } from "@/components/website/page-renderer";

type Context = { params: Promise<{ orgSlug: string; eventSlug: string }> };
async function getPublishedPage(orgSlug: string, eventSlug: string) {
  const event = await db.event.findFirst({
    where: { slug: eventSlug, status: "PUBLISHED", organization: { slug: orgSlug }, sitePage: { is: { status: "PUBLISHED" } } },
    select: { title: true, description: true, startsAt: true, organization: { select: { name: true, brandKit: { select: { logoUrl: true } } } }, sitePage: { select: { title: true, description: true, schema: true } } }
  });
  if (!event?.sitePage) return null;
  const parsed = pageSchema.safeParse(event.sitePage.schema);
  if (!parsed.success) return null;
  return { event, document: parsed.data };
}
export async function generateMetadata({ params }: Context): Promise<Metadata> {
  const { orgSlug, eventSlug } = await params;
  const data = await getPublishedPage(orgSlug, eventSlug);
  if (!data) return { title: "Event not found | ClassPilot AI", robots: { index: false, follow: false } };
  const title = data.event.sitePage?.title || data.event.title;
  const description = data.event.sitePage?.description || data.event.description || `Explore ${title} by ${data.event.organization.name}.`;
  return { title, description, openGraph: { title, description, type: "website", images: data.event.organization.brandKit?.logoUrl ? [data.event.organization.brandKit.logoUrl] : [] }, twitter: { card: "summary_large_image", title, description } };
}
export default async function PublicEventPage({ params }: Context) {
  const { orgSlug, eventSlug } = await params;
  const data = await getPublishedPage(orgSlug, eventSlug);
  if (!data) notFound();
  return <main><PageRenderer document={data.document} eventTitle={data.event.title} eventDescription={data.event.description} startsAt={data.event.startsAt} registrationUrl={`/register/${orgSlug}/${eventSlug}`}/></main>;
}
