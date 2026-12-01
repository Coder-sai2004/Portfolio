import { getStore } from "@netlify/blobs";
import { jsonResponse } from "./_shared/auth.mjs";

const ASSET_STORE = "portfolio-assets";

export default async (req) => {
  if (req.method !== "GET") {
    return jsonResponse({ error: "Method not allowed." }, 405);
  }

  const url = new URL(req.url);
  const key = url.searchParams.get("key");
  if (!key) {
    return jsonResponse({ error: "Missing asset key." }, 400);
  }

  try {
    const store = getStore(ASSET_STORE);
    const result = await store.getWithMetadata(key, {
      type: "arrayBuffer",
      consistency: "strong",
    });

    if (!result) {
      return jsonResponse({ error: "Asset not found." }, 404);
    }

    const contentType = result.metadata?.contentType || "application/octet-stream";
    return new Response(result.data, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error) {
    console.error("Failed to fetch asset from Netlify Blobs:", error);
    return jsonResponse({ error: "Failed to load asset." }, 500);
  }
};
