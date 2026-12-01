import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { getOrganizationAccess } from "@/lib/auth/organization";
import { hasCloudinaryConfig, storeImageInCloudinary } from "@/lib/media/cloudinary";

type Context = { params: Promise<{ slug: string }> };
export const runtime = "nodejs";
const requestSchema = z.object({
  prompt: z.string().trim().min(12).max(1800),
  purpose: z.enum(["PROMO", "COURSE_COVER", "LESSON_VISUAL", "BANNER", "SOCIAL"]).default("PROMO"),
  size: z.enum(["1024x1024", "1536x1024", "1024x1536"]).default("1024x1024")
});

export async function POST(request: Request, context: Context) {
  const { slug } = await context.params;
  const access = await getOrganizationAccess(slug, "manage_design");
  if (!access.ok) return NextResponse.json({ error: access.message }, { status: access.status });
  const parsed = requestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid image generation request.", details: parsed.error.flatten() }, { status: 400 });
  if (!process.env.AI_API_KEY) return NextResponse.json({ error: "Image generation is not configured. Set AI_API_KEY and AI_IMAGE_MODEL on the server." }, { status: 503 });
  if (!hasCloudinaryConfig()) return NextResponse.json({ error: "Image storage is not configured. Add Cloudinary credentials before generating assets." }, { status: 503 });
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const used = await db.mediaAsset.count({ where: { organizationId: access.organization.id, createdById: access.user.id, provider: "openai-image", createdAt: { gte: today } } });
  if (used >= 10) return NextResponse.json({ error: "Daily image generation limit reached (10 per user)." }, { status: 429 });

  const brand = await db.brandKit.findUnique({ where: { organizationId: access.organization.id } });
  const baseUrl = (process.env.AI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
  const model = process.env.AI_IMAGE_MODEL || "gpt-image-1";
  const prompt = [
    parsed.data.prompt,
    `Create a polished ${parsed.data.purpose.toLowerCase().replaceAll("_", " ")} visual for a professional masterclass.`,
    brand ? `Brand palette: primary ${brand.primaryColor}, accent ${brand.accentColor}. Font direction: ${brand.fontFamily}. Brand voice: ${brand.brandVoice || "clear, confident and welcoming"}.` : "",
    "Avoid watermarks, fake logos, illegible text and unrelated decorative text. Prioritise a clean composition."
  ].filter(Boolean).join("\n");
  try {
    const response = await fetch(`${baseUrl}/images/generations`, {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.AI_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model, prompt, size: parsed.data.size, n: 1 }),
      signal: AbortSignal.timeout(90_000)
    });
    const result = await response.json().catch(() => null) as { data?: Array<{ b64_json?: string; url?: string }> ; error?: { message?: string } } | null;
    if (!response.ok) return NextResponse.json({ error: result?.error?.message || "The image provider rejected the request." }, { status: response.status === 429 ? 429 : 502 });
    const image = result?.data?.[0];
    let bytes: Buffer;
    if (image?.b64_json) bytes = Buffer.from(image.b64_json, "base64");
    else if (image?.url) {
      const remote = await fetch(image.url, { signal: AbortSignal.timeout(30_000) });
      if (!remote.ok) throw new Error("The image provider returned an inaccessible image URL.");
      bytes = Buffer.from(await remote.arrayBuffer());
    } else return NextResponse.json({ error: "The image provider returned no image data." }, { status: 502 });
    if (bytes.byteLength > 15 * 1024 * 1024) return NextResponse.json({ error: "Generated image exceeded the 15 MB storage limit." }, { status: 413 });
    const stored = await storeImageInCloudinary(bytes);
    const asset = await db.mediaAsset.create({ data: {
      organizationId: access.organization.id, createdById: access.user.id, kind: parsed.data.purpose === "COURSE_COVER" ? "BANNER" : "IMAGE",
      title: parsed.data.prompt.slice(0, 110), url: stored.url, mimeType: stored.mimeType, prompt, provider: "openai-image", width: stored.width, height: stored.height
    } });
    await db.auditLog.create({ data: { organizationId: access.organization.id, actorId: access.user.id, action: "image.generated", entityType: "MediaAsset", entityId: asset.id } });
    return NextResponse.json({ asset }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Image generation failed.";
    return NextResponse.json({ error: message.includes("not configured") ? message : "Image generation or storage failed. Check provider and Cloudinary configuration, then retry." }, { status: message.includes("not configured") ? 503 : 502 });
  }
}
