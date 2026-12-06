import { useState, useEffect, useCallback, useMemo } from "react";
import {
  DEFAULT_PORTFOLIO_DATA,
  PortfolioContext,
  mergeWithDefaults,
} from "./portfolioStore";
import { BUILT_IN_PRESETS } from "../data/presets";

const mergePresets = (customPresets = []) => {
  const builtInIds = new Set(BUILT_IN_PRESETS.map((p) => p.id));
  const filteredCustom = (Array.isArray(customPresets) ? customPresets : []).filter(
    (p) => p && p.id && !builtInIds.has(p.id)
  );
  return [...BUILT_IN_PRESETS, ...filteredCustom];
};

export const PortfolioProvider = ({ children }) => {
  const [portfolio, setPortfolio] = useState(DEFAULT_PORTFOLIO_DATA);
  const [presets, setPresets] = useState(() => mergePresets([]));
  const [activePresetId, setActivePresetId] = useState("default");
  const [updatedAt, setUpdatedAt] = useState(null);
  const [isLiveLoaded, setIsLiveLoaded] = useState(false);

  const refreshPortfolio = useCallback(async () => {
    try {
      const res = await fetch("/api/portfolio", { cache: "no-store" });
      if (!res.ok) return;
      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) return;

      const payload = await res.json();
      if (payload?.data?.content) {
        setPortfolio(mergeWithDefaults(payload.data.content));
        setPresets(mergePresets(payload.data.presets));
        setActivePresetId(payload.data.activePresetId || "default");
        setUpdatedAt(payload.data.updatedAt || null);
      } else {
        setPortfolio(DEFAULT_PORTFOLIO_DATA);
        setPresets(mergePresets([]));
        setActivePresetId("default");
        setUpdatedAt(null);
      }
      setIsLiveLoaded(true);
    } catch {
      // Fall back silently to DEFAULT_PORTFOLIO_DATA when offline or running plain Vite dev
    }
  }, []);

  useEffect(() => {
    refreshPortfolio();
  }, [refreshPortfolio]);

  const savePortfolio = useCallback(async ({ content, presets: nextPresets, activePresetId: nextPresetId }) => {
    const customPresetsToStore = (nextPresets ?? presets).filter((p) => !p.isBuiltIn);
    const res = await fetch("/api/portfolio", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        content,
        presets: customPresetsToStore,
        activePresetId: nextPresetId ?? activePresetId,
      }),
    });

    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      throw new Error(
        "Backend API is unavailable here. Deploy to Netlify or run locally with `npx netlify dev`."
      );
    }

    const result = await res.json();
    if (!res.ok) {
      throw new Error(result?.error || "Failed to save portfolio changes.");
    }

    const savedRecord = result.data;
    if (savedRecord?.content) {
      setPortfolio(mergeWithDefaults(savedRecord.content));
      setPresets(mergePresets(savedRecord.presets));
      setActivePresetId(savedRecord.activePresetId || "default");
      setUpdatedAt(savedRecord.updatedAt || null);
    }
    return savedRecord;
  }, [presets, activePresetId]);

  const resetPortfolio = useCallback(async () => {
    const res = await fetch("/api/portfolio", {
      method: "DELETE",
      credentials: "include",
    });

    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      throw new Error(
        "Backend API is unavailable here. Deploy to Netlify or run locally with `npx netlify dev`."
      );
    }

    const result = await res.json();
    if (!res.ok) {
      throw new Error(result?.error || "Failed to reset portfolio.");
    }

    setPortfolio(DEFAULT_PORTFOLIO_DATA);
    setPresets(mergePresets([]));
    setActivePresetId("default");
    setUpdatedAt(null);
  }, []);

  const uploadAsset = useCallback(async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      credentials: "include",
      body: formData,
    });

    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      throw new Error(
        "Upload API is unavailable here. Deploy to Netlify or run locally with `npx netlify dev`."
      );
    }

    const result = await res.json();
    if (!res.ok) {
      throw new Error(result?.error || "File upload failed.");
    }
    return result;
  }, []);

  const value = useMemo(
    () => ({
      portfolio,
      presets,
      activePresetId,
      updatedAt,
      isLiveLoaded,
      refreshPortfolio,
      savePortfolio,
      resetPortfolio,
      uploadAsset,
    }),
    [
      portfolio,
      presets,
      activePresetId,
      updatedAt,
      isLiveLoaded,
      refreshPortfolio,
      savePortfolio,
      resetPortfolio,
      uploadAsset,
    ]
  );

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
};
