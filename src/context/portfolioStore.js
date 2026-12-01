import { createContext, useContext } from "react";
import {
  personalInfo as defaultPersonalInfo,
  aboutData as defaultAboutData,
  skills as defaultSkills,
  experience as defaultExperience,
  projects as defaultProjects,
  codingPlatforms as defaultCodingPlatforms,
  contactInfo as defaultContactInfo,
  journey as defaultJourney,
  certifications as defaultCertifications,
} from "../data/portfolioData";
import { normalizeAssetValue } from "../data/assetRegistry";

const sanitizeContentAssets = (raw) => ({
  personalInfo: {
    availabilityText: "👋 Available for Full-Time Opportunities",
    ...raw.personalInfo,
    profileImage: normalizeAssetValue(raw.personalInfo?.profileImage),
    resumeUrl: normalizeAssetValue(raw.personalInfo?.resumeUrl),
  },
  aboutData: { ...raw.aboutData },
  skills: (raw.skills || []).map((cat) => ({
    visible: true,
    ...cat,
    items: (cat.items || []).map((item) => ({ visible: true, ...item })),
  })),
  experience: (raw.experience || []).map((exp) => ({
    visible: true,
    ...exp,
    certificateUrl: normalizeAssetValue(exp.certificateUrl),
  })),
  projects: (raw.projects || []).map((proj) => ({
    visible: true,
    ...proj,
    image: normalizeAssetValue(proj.image),
  })),
  codingPlatforms: (raw.codingPlatforms || []).map((p) => ({
    visible: true,
    ...p,
  })),
  contactInfo: { ...raw.contactInfo },
  journey: (raw.journey || []).map((m) => ({
    visible: true,
    ...m,
    images: (m.images || []).map((img) => ({
      ...img,
      src: normalizeAssetValue(img.src),
    })),
  })),
  certifications: (raw.certifications || []).map((cert) => ({
    visible: true,
    icon: "",
    iconColor: "",
    customIconUrl: "",
    ...cert,
    image: normalizeAssetValue(cert.image),
    verifyUrl: normalizeAssetValue(cert.verifyUrl),
  })),
});

export const DEFAULT_PORTFOLIO_DATA = sanitizeContentAssets({
  personalInfo: defaultPersonalInfo,
  aboutData: defaultAboutData,
  skills: defaultSkills,
  experience: defaultExperience,
  projects: defaultProjects,
  codingPlatforms: defaultCodingPlatforms,
  contactInfo: defaultContactInfo,
  journey: defaultJourney,
  certifications: defaultCertifications,
});

export const mergeWithDefaults = (saved) => {
  if (!saved || typeof saved !== "object") return DEFAULT_PORTFOLIO_DATA;

  return {
    personalInfo: {
      ...DEFAULT_PORTFOLIO_DATA.personalInfo,
      ...(saved.personalInfo || {}),
      socials: {
        ...DEFAULT_PORTFOLIO_DATA.personalInfo.socials,
        ...(saved.personalInfo?.socials || {}),
      },
      achievements: Array.isArray(saved.personalInfo?.achievements)
        ? saved.personalInfo.achievements
        : DEFAULT_PORTFOLIO_DATA.personalInfo.achievements,
      roles: Array.isArray(saved.personalInfo?.roles)
        ? saved.personalInfo.roles
        : DEFAULT_PORTFOLIO_DATA.personalInfo.roles,
    },
    aboutData: {
      ...DEFAULT_PORTFOLIO_DATA.aboutData,
      ...(saved.aboutData || {}),
    },
    skills: Array.isArray(saved.skills) ? saved.skills : DEFAULT_PORTFOLIO_DATA.skills,
    experience: Array.isArray(saved.experience)
      ? saved.experience
      : DEFAULT_PORTFOLIO_DATA.experience,
    projects: Array.isArray(saved.projects)
      ? saved.projects
      : DEFAULT_PORTFOLIO_DATA.projects,
    codingPlatforms: Array.isArray(saved.codingPlatforms)
      ? saved.codingPlatforms
      : DEFAULT_PORTFOLIO_DATA.codingPlatforms,
    contactInfo: {
      ...DEFAULT_PORTFOLIO_DATA.contactInfo,
      ...(saved.contactInfo || {}),
    },
    journey: Array.isArray(saved.journey) ? saved.journey : DEFAULT_PORTFOLIO_DATA.journey,
    certifications: Array.isArray(saved.certifications)
      ? saved.certifications
      : DEFAULT_PORTFOLIO_DATA.certifications,
  };
};

export const PortfolioContext = createContext(null);

export const usePortfolio = () => {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  }
  return ctx;
};
