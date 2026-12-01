import { useState, useMemo } from "react";
import { SKILL_ICON_LIST, CERT_ICON_LIST } from "../../data/iconRegistry";
import DynamicIcon from "../common/DynamicIcon";

const COLOR_PRESETS = [
  { label: "Auto (Theme)", value: "var(--text-primary)" },
  { label: "Violet", value: "#8b5cf6" },
  { label: "Blue", value: "#3b82f6" },
  { label: "Cyan", value: "#06b6d4" },
  { label: "Green", value: "#22c55e" },
  { label: "Amber", value: "#f59e0b" },
  { label: "Orange", value: "#f97316" },
  { label: "Red", value: "#ef4444" },
];

const IconPicker = ({
  registry = "skill",
  iconKey = "",
  color = "",
  customUrl = "",
  onChange,
  label = "Icon",
}) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const list = registry === "cert" ? CERT_ICON_LIST : SKILL_ICON_LIST;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.key.toLowerCase().includes(q)
    );
  }, [list, search]);

  const selectedEntry = list.find((item) => item.key === iconKey);

  return (
    <div className="admin-icon-picker">
      <div className="admin-icon-picker__row">
        <button
          type="button"
          className="admin-icon-picker__trigger"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className="admin-icon-picker__preview">
            <DynamicIcon
              iconKey={iconKey}
              customUrl={customUrl}
              color={color}
              size={20}
              registry={registry}
            />
          </span>
          <span className="admin-icon-picker__name">
            {customUrl
              ? "Custom Icon URL"
              : selectedEntry?.label || (iconKey ? `Custom: ${iconKey}` : `Select ${label}`)}
          </span>
          <span className="admin-icon-picker__caret">{open ? "▲" : "▼"}</span>
        </button>

        <div className="admin-icon-picker__color-group" title="Icon Color">
          <input
            type="color"
            className="admin-color-input"
            value={color && color.startsWith("#") ? color : "#7c6aef"}
            onChange={(e) => onChange({ iconKey, color: e.target.value, customUrl })}
            aria-label="Pick icon color"
          />
          <button
            type="button"
            className={`admin-chip-btn ${color === "var(--text-primary)" ? "admin-chip-btn--active" : ""}`}
            onClick={() => onChange({ iconKey, color: "var(--text-primary)", customUrl })}
            title="Auto-adapt color for Dark & Light mode"
          >
            Auto
          </button>
          <button
            type="button"
            className={`admin-chip-btn ${!color ? "admin-chip-btn--active" : ""}`}
            onClick={() => onChange({ iconKey, color: "", customUrl })}
            title="Use default brand color"
          >
            Brand
          </button>
        </div>
      </div>

      {open && (
        <div className="admin-icon-picker__popover">
          <input
            type="text"
            className="admin-input"
            placeholder="Search icons (e.g. react, python, aws, docker)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="admin-icon-picker__colors">
            {COLOR_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                className="admin-chip-btn"
                onClick={() => onChange({ iconKey, color: preset.value, customUrl })}
              >
                <span
                  className="admin-color-dot"
                  style={{
                    background:
                      preset.value === "var(--text-primary)" ? "#888" : preset.value,
                  }}
                />
                {preset.label}
              </button>
            ))}
          </div>

          <div className="admin-icon-picker__grid">
            {filtered.map((item) => {
              const Icon = item.Icon;
              const isSelected = !customUrl && iconKey === item.key;
              return (
                <button
                  key={item.key || "__none"}
                  type="button"
                  className={`admin-icon-tile ${isSelected ? "admin-icon-tile--active" : ""}`}
                  onClick={() => {
                    onChange({
                      iconKey: item.key,
                      color: color || item.color || "",
                      customUrl: "",
                    });
                    setOpen(false);
                  }}
                  title={item.label}
                >
                  {Icon ? <Icon size={20} color={item.color} /> : <span>—</span>}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="admin-icon-picker__custom">
            <label className="admin-label">Or Custom Icon / SVG URL (optional)</label>
            <input
              type="text"
              className="admin-input"
              placeholder="https://cdn.simpleicons.org/fastapi or emoji"
              value={customUrl}
              onChange={(e) =>
                onChange({ iconKey, color, customUrl: e.target.value })
              }
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default IconPicker;
