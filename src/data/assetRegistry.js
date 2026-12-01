// Maps stable asset keys stored in JSON back to Vite-bundled static assets,
// while also passing through external URLs, /resume.pdf, or /api/asset?key=... paths.

import ramProfile from "../assets/ram.jpg";
import fakeJobImg from "../assets/fakejob.png";
import resourceRecImg from "../assets/resourceRecommendation.png";
import quizAppImg from "../assets/quizapp.png";

import aimsCert from "../assets/AIMS_certificate.png";
import vedxelenceCert from "../assets/vedxelence_certificate.png";
import hqlCert from "../assets/HQL_edutech_certificate.png";
import nptelAiCert from "../assets/NPTEL_AI.png";
import nptelIotCert from "../assets/NPTEL_IOT..png";
import gamingWorkshopCert from "../assets/gaming_workshop_certificate.png";

export const ASSET_MAP = {
  "asset:ramProfile": ramProfile,
  "asset:fakeJobImg": fakeJobImg,
  "asset:resourceRecImg": resourceRecImg,
  "asset:quizAppImg": quizAppImg,
  "asset:aimsCert": aimsCert,
  "asset:vedxelenceCert": vedxelenceCert,
  "asset:hqlCert": hqlCert,
  "asset:nptelAiCert": nptelAiCert,
  "asset:nptelIotCert": nptelIotCert,
  "asset:gamingWorkshopCert": gamingWorkshopCert,
};

export const BUNDLED_ASSETS = [
  { key: "asset:ramProfile", label: "Default Profile Photo (ram.jpg)", group: "profile" },
  { key: "/resume.pdf", label: "Default Resume (/resume.pdf)", group: "resume" },
  { key: "asset:fakeJobImg", label: "Fake Job Detection Screenshot", group: "project" },
  { key: "asset:resourceRecImg", label: "Academic Resource Screenshot", group: "project" },
  { key: "asset:quizAppImg", label: "Quiz App Screenshot", group: "project" },
  { key: "asset:vedxelenceCert", label: "VedXlence Certificate", group: "certificate" },
  { key: "asset:aimsCert", label: "Aims Technologies Certificate", group: "certificate" },
  { key: "asset:hqlCert", label: "HQL EduTech Certificate", group: "certificate" },
  { key: "asset:nptelAiCert", label: "NPTEL AI Certificate", group: "certificate" },
  { key: "asset:nptelIotCert", label: "NPTEL IoT Certificate", group: "certificate" },
  { key: "asset:gamingWorkshopCert", label: "Game Dev Workshop Certificate", group: "certificate" },
];

export const resolveAssetUrl = (value) => {
  if (!value) return "";
  if (typeof value === "string" && value in ASSET_MAP) {
    return ASSET_MAP[value];
  }
  return value;
};

// Convert a Vite-resolved bundled URL back into its stable "asset:..." key when saving JSON
export const normalizeAssetValue = (value) => {
  if (!value) return "";
  for (const [key, resolvedUrl] of Object.entries(ASSET_MAP)) {
    if (value === resolvedUrl) return key;
  }
  return value;
};
