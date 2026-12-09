import { useState, useEffect, useCallback, useMemo } from "react";
import {
  DEFAULT_PORTFOLIO_DATA,
  PortfolioContext,
  mergeWithDefaults,
} from "./portfolioStore";
import { BUILT_IN_PRESETS } from "../data/presets";

const mergePresets = (customPresets = [], deletedPresetIds = []) => {
  const deletedSet = new Set(Array.isArray(deletedPresetIds) ? deletedPresetIds : []);
  const builtInIds = new Set(BUILT_IN_PRESETS.map((p) => p.id));

  const visibleBuiltIns = BUILT_IN_PRESETS.filter((p) => !deletedSet.has(p.id));
  const filteredCustom = (Array.isArray(customPresets) ? customPresets : []).filter(
    (p) => p && p.id && !builtInIds.has(p.id)
  );
  return [...visibleBuiltIns, ...filteredCustom];
};

export const PortfolioProvider = ({ children }) => {
  const [portfolio, setPortfolio] = useState(DEFAULT_PORTFOLIO_DATA);
  const [presets, setPresets] = useState(() => mergePresets([], []));
  const [deletedPresetIds, setDeletedPresetIds] = useState([]);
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
        const deletedIds = Array.isArray(payload.data.deletedPresetIds)
          ? payload.data.deletedPresetIds
          : [];
        setPortfolio(mergeWithDefaults(payload.data.content));
        setDeletedPresetIds(deletedIds);
        setPresets(mergePresets(payload.data.presets, deletedIds));
        setActivePresetId(payload.data.activePresetId || "default");
        setUpdatedAt(payload.data.updatedAt || null);
      } else {
        setPortfolio(DEFAULT_PORTFOLIO_DATA);
        setDeletedPresetIds([]);
        setPresets(mergePresets([], []));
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

  const savePortfolio = useCallback(
    async ({
      content,
      presets: nextPresets,
      deletedPresetIds: nextDeletedIds,
      activePresetId: nextPresetId,
    }) => {
      const customPresetsToStore = (nextPresets ?? presets).filter((p) => !p.isBuiltIn);
      const deletedToStore = nextDeletedIds ?? deletedPresetIds;

      const res = await fetch("/api/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          content,
          presets: customPresetsToStore,
          deletedPresetIds: deletedToStore,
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
        const savedDeletedIds = Array.isArray(savedRecord.deletedPresetIds)
          ? savedRecord.deletedPresetIds
          : [];
        setPortfolio(mergeWithDefaults(savedRecord.content));
        setDeletedPresetIds(savedDeletedIds);
        setPresets(mergePresets(savedRecord.presets, savedDeletedIds));
        setActivePresetId(savedRecord.activePresetId || "default");
        setUpdatedAt(savedRecord.updatedAt || null);
      }
      return savedRecord;
    },
    [presets, deletedPresetIds, activePresetId]
  );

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
    setDeletedPresetIds([]);
    setPresets(mergePresets([], []));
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
      deletedPresetIds,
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
      deletedPresetIds,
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
