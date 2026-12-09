import { getStore } from "@netlify/blobs";
import { isAuthenticated, jsonResponse } from "./_shared/auth.mjs";

const STORE_NAME = "portfolio-data";
const CONTENT_KEY = "site-content";

export default async (req) => {
  const store = getStore(STORE_NAME);

  if (req.method === "GET") {
    try {
      const saved = await store.get(CONTENT_KEY, {
        type: "json",
        consistency: "strong",
      });
      return jsonResponse({ data: saved ?? null });
    } catch (error) {
      console.error("Failed to read portfolio data from Netlify Blobs:", error);
      return jsonResponse({ error: "Failed to load portfolio data." }, 500);
    }
  }

  if (req.method === "PUT") {
    if (!isAuthenticated(req)) {
      return jsonResponse({ error: "Unauthorized. Please log in first." }, 401);
    }

    let payload;
    try {
      payload = await req.json();
    } catch {
      return jsonResponse({ error: "Invalid JSON payload." }, 400);
    }

    if (!payload || typeof payload !== "object" || !payload.content) {
      return jsonResponse({ error: "Missing required portfolio content." }, 400);
    }

    const record = {
      content: payload.content,
      presets: Array.isArray(payload.presets) ? payload.presets : [],
      deletedPresetIds: Array.isArray(payload.deletedPresetIds)
        ? payload.deletedPresetIds
        : [],
      activePresetId: payload.activePresetId || "default",
      updatedAt: new Date().toISOString(),
    };

    try {
      await store.setJSON(CONTENT_KEY, record);
      return jsonResponse({ ok: true, data: record });
    } catch (error) {
      console.error("Failed to save portfolio data to Netlify Blobs:", error);
      return jsonResponse({ error: "Failed to save portfolio data." }, 500);
    }
  }

  if (req.method === "DELETE") {
    if (!isAuthenticated(req)) {
      return jsonResponse({ error: "Unauthorized. Please log in first." }, 401);
    }

    try {
      await store.delete(CONTENT_KEY);
      return jsonResponse({ ok: true, data: null });
    } catch (error) {
      console.error("Failed to reset portfolio data:", error);
      return jsonResponse({ error: "Failed to reset portfolio data." }, 500);
    }
  }

  return jsonResponse({ error: "Method not allowed." }, 405);
};
