import { SKILL_ICON_MAP, CERT_ICON_MAP } from "../../data/iconRegistry";
import { resolveAssetUrl } from "../../data/assetRegistry";

const DynamicIcon = ({
  iconKey = "",
  customUrl = "",
  color = "",
  size = 24,
  registry = "skill",
  alt = "",
  className = "",
}) => {
  const imageSrc = customUrl
    ? resolveAssetUrl(customUrl)
    : typeof iconKey === "string" &&
        (iconKey.startsWith("http://") ||
          iconKey.startsWith("https://") ||
          iconKey.startsWith("/") ||
          iconKey.startsWith("data:") ||
          iconKey.startsWith("asset:"))
      ? resolveAssetUrl(iconKey)
      : "";

  if (imageSrc) {
    return (
      <img
        src={imageSrc}
        alt={alt}
        className={className}
        style={{
          width: size,
          height: size,
          objectFit: "contain",
          borderRadius: 4,
          display: "block",
        }}
      />
    );
  }

  const map = registry === "cert" ? CERT_ICON_MAP : SKILL_ICON_MAP;
  const mapped = map[iconKey];
  if (mapped?.Icon) {
    const Icon = mapped.Icon;
    return <Icon size={size} color={color || mapped.color} className={className} />;
  }

  if (iconKey) {
    return (
      <span
        className={className}
        style={{ fontSize: Math.round(size * 0.85), lineHeight: 1 }}
      >
        {iconKey}
      </span>
    );
  }

  return null;
};

export default DynamicIcon;
