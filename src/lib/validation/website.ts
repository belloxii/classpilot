import { z } from "zod";

const hexColor = z.string().regex(/^#[0-9a-fA-F]{6}$/);
export const brandKitSchema = z.object({
  logoUrl: z.string().url().max(2048).refine(isSafePublicImageUrl, "Logo URL must use HTTP or HTTPS without embedded credentials.").nullable().optional(),
  primaryColor: hexColor,
  accentColor: hexColor,
  fontFamily: z.string().trim().min(2).max(60),
  brandVoice: z.string().trim().max(1000).nullable().optional()
});

const sectionBase = z.object({ id: z.string().min(1).max(80) });
export const pageSectionSchema = z.discriminatedUnion("type", [
  sectionBase.extend({ type: z.literal("hero"), eyebrow: z.string().max(100).default(""), heading: z.string().min(1).max(180), body: z.string().max(1200).default(""), buttonLabel: z.string().max(60).default("Register"), imageUrl: z.string().url().max(2048).refine(isSafePublicImageUrl, "Image URL must use HTTP or HTTPS without embedded credentials.").nullable().optional() }),
  sectionBase.extend({ type: z.literal("text"), heading: z.string().max(180), body: z.string().min(1).max(4000) }),
  sectionBase.extend({ type: z.literal("features"), heading: z.string().max(180), items: z.array(z.object({ title: z.string().min(1).max(100), body: z.string().max(500) })).min(1).max(8) }),
  sectionBase.extend({ type: z.literal("schedule"), heading: z.string().max(180), items: z.array(z.object({ time: z.string().max(80), title: z.string().min(1).max(120), description: z.string().max(300) })).max(20) }),
  sectionBase.extend({ type: z.literal("cta"), heading: z.string().min(1).max(180), body: z.string().max(800), buttonLabel: z.string().max(60).default("Join the class") })
]);
export const pageSchema = z.object({
  version: z.literal(1),
  theme: z.object({ primaryColor: hexColor, accentColor: hexColor, fontFamily: z.string().min(2).max(60) }),
  sections: z.array(pageSectionSchema).min(1).max(20)
});
export type PageDocument = z.infer<typeof pageSchema>;

export function isSafePublicImageUrl(value: string) {
  try {
    const url = new URL(value);
    return (url.protocol === "https:" || url.protocol === "http:") && !url.username && !url.password;
  } catch { return false; }
}
