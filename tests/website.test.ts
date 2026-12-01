import { describe, expect, it } from "vitest";
import { brandKitSchema, isSafePublicImageUrl, pageSchema } from "@/lib/validation/website";

const validPage = {
  version: 1,
  theme: { primaryColor: "#146b50", accentColor: "#c9f36a", fontFamily: "DM Sans" },
  sections: [{ id: "hero", type: "hero", heading: "Build your first website", body: "A practical class.", buttonLabel: "Explore" }]
};

describe("website and brand validation", () => {
  it("accepts a valid page document", () => { expect(pageSchema.safeParse(validPage).success).toBe(true); });
  it("rejects unsupported component types", () => { expect(pageSchema.safeParse({ ...validPage, sections: [{ id: "x", type: "script", html: "<script/>" }] }).success).toBe(false); });
  it("rejects invalid theme colours", () => { expect(pageSchema.safeParse({ ...validPage, theme: { ...validPage.theme, primaryColor: "red" } }).success).toBe(false); });
  it("limits page sections", () => { expect(pageSchema.safeParse({ ...validPage, sections: Array.from({ length: 21 }, (_, i) => ({ id: String(i), type: "text", heading: "Heading", body: "Body" })) }).success).toBe(false); });
  it("validates brand kit colours and typography", () => { expect(brandKitSchema.safeParse({ primaryColor: "#ffffff", accentColor: "#000000", fontFamily: "Inter", brandVoice: "Clear" }).success).toBe(true); });
  it("accepts only safe public HTTP image URLs", () => {
    expect(isSafePublicImageUrl("https://cdn.example.com/image.png")).toBe(true);
    expect(isSafePublicImageUrl("javascript:alert(1)")).toBe(false);
    expect(isSafePublicImageUrl("file:///etc/passwd")).toBe(false);
    expect(isSafePublicImageUrl("https://user:pass@example.com/a.png")).toBe(false);
  });
});
