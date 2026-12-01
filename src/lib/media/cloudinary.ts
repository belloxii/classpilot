import { createHash } from "node:crypto";

function cloudinaryConfig() {
  const cloud = process.env.CLOUDINARY_CLOUD_NAME;
  const key = process.env.CLOUDINARY_API_KEY;
  const secret = process.env.CLOUDINARY_API_SECRET;
  if (!cloud || !key || !secret) throw new Error("Media storage is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET.");
  return { cloud, key, secret };
}

export async function storeImageInCloudinary(bytes: Buffer, mimeType = "image/png") {
  const { cloud, key, secret } = cloudinaryConfig();
  const timestamp = Math.floor(Date.now() / 1000).toString();
  const folder = "classpilot";
  const signature = createHash("sha1").update(`folder=${folder}&timestamp=${timestamp}${secret}`).digest("hex");
  const form = new FormData();
  form.append("file", new Blob([new Uint8Array(bytes)], { type: mimeType }));
  form.append("api_key", key);
  form.append("timestamp", timestamp);
  form.append("folder", folder);
  form.append("signature", signature);
  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, { method: "POST", body: form, signal: AbortSignal.timeout(45_000) });
  const payload = await response.json().catch(() => null) as { secure_url?: string; width?: number; height?: number; format?: string; error?: { message?: string } } | null;
  if (!response.ok || !payload?.secure_url) throw new Error(payload?.error?.message || "Image storage upload failed.");
  return { url: payload.secure_url, width: payload.width ?? null, height: payload.height ?? null, mimeType: payload.format ? `image/${payload.format}` : mimeType };
}

export function hasCloudinaryConfig() {
  return Boolean(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET);
}
