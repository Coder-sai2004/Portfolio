import crypto from "node:crypto";
import { getStore } from "@netlify/blobs";
import { isAuthenticated, jsonResponse } from "./_shared/auth.mjs";

const ASSET_STORE = "portfolio-assets";
const MAX_BYTES = 4 * 1024 * 1024; // 4 MB (safely below Netlify Function body limit)

const ALLOWED_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/svg+xml",
  "application/pdf",
]);

const sanitizeName = (name = "file") =>
  name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 80);

export default async (req) => {
  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed." }, 405);
  }

  if (!isAuthenticated(req)) {
    return jsonResponse({ error: "Unauthorized. Please log in first." }, 401);
  }

  let formData;
  try {
    formData = await req.formData();
  } catch {
    return jsonResponse({ error: "Invalid multipart form data." }, 400);
  }

  const file = formData.get("file");
  if (!file || typeof file === "string") {
    return jsonResponse({ error: "No file uploaded." }, 400);
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    return jsonResponse(
      { error: "Unsupported file type. Upload PNG, JPG, WebP, GIF, SVG, or PDF." },
      400
    );
  }

  if (file.size > MAX_BYTES) {
    return jsonResponse(
      { error: "File is too large. Please upload a file under 4 MB." },
      413
    );
  }

  const key = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}-${sanitizeName(file.name)}`;

  try {
    const buffer = await file.arrayBuffer();
    const store = getStore(ASSET_STORE);
    await store.set(key, buffer, {
      metadata: {
        contentType: file.type,
        filename: file.name,
        uploadedAt: new Date().toISOString(),
      },
    });

    return jsonResponse({
      ok: true,
      key,
      contentType: file.type,
      url: `/api/asset?key=${encodeURIComponent(key)}`,
    });
  } catch (error) {
    console.error("Failed to upload asset to Netlify Blobs:", error);
    return jsonResponse({ error: "Failed to store uploaded file." }, 500);
  }
};
