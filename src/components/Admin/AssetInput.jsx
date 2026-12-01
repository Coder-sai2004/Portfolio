import { useState, useRef } from "react";
import { BUNDLED_ASSETS, resolveAssetUrl } from "../../data/assetRegistry";

const AssetInput = ({
  label,
  value = "",
  onChange,
  onUpload,
  accept = "image/*",
  group = "all",
  placeholder = "Paste URL or upload file...",
}) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef(null);

  const filteredBundled =
    group === "all"
      ? BUNDLED_ASSETS
      : BUNDLED_ASSETS.filter((a) => a.group === group);

  const resolvedPreview = resolveAssetUrl(value);
  const isPdf = accept.includes("pdf") || (typeof value === "string" && value.toLowerCase().includes(".pdf"));

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !onUpload) return;

    setUploading(true);
    setError("");
    try {
      const result = await onUpload(file);
      if (result?.url) {
        onChange(result.url);
      }
    } catch (err) {
      setError(err.message || "Upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="admin-asset-field">
      {label && <label className="admin-label">{label}</label>}
      <div className="admin-asset-field__controls">
        <input
          type="text"
          className="admin-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />

        {filteredBundled.length > 0 && (
          <select
            className="admin-select"
            value={filteredBundled.some((b) => b.key === value) ? value : ""}
            onChange={(e) => {
              if (e.target.value) onChange(e.target.value);
            }}
            aria-label={`Choose bundled ${label || "asset"}`}
          >
            <option value="">Bundled…</option>
            {filteredBundled.map((asset) => (
              <option key={asset.key} value={asset.key}>
                {asset.label}
              </option>
            ))}
          </select>
        )}

        <input
          ref={fileRef}
          type="file"
          accept={accept}
          style={{ display: "none" }}
          onChange={handleFileChange}
        />
        <button
          type="button"
          className="admin-btn admin-btn--secondary"
          disabled={uploading}
          onClick={() => fileRef.current?.click()}
        >
          {uploading ? "Uploading..." : "Upload"}
        </button>
      </div>

      {error && <p className="admin-error-inline">{error}</p>}

      {resolvedPreview && !isPdf && (
        <div className="admin-asset-preview">
          <img src={resolvedPreview} alt="Preview" />
          <button
            type="button"
            className="admin-link-btn"
            onClick={() => onChange("")}
          >
            Clear
          </button>
        </div>
      )}

      {resolvedPreview && isPdf && (
        <div className="admin-asset-preview admin-asset-preview--link">
          <a href={resolvedPreview} target="_blank" rel="noopener noreferrer">
            Open Current Resume PDF ↗
          </a>
        </div>
      )}
    </div>
  );
};

export default AssetInput;
