import { useState, useEffect, useCallback } from "react";
import { usePortfolio, DEFAULT_PORTFOLIO_DATA } from "../../context/portfolioStore";
import { BUILT_IN_PRESETS } from "../../data/presets";
import {
  PersonalEditor,
  AboutEditor,
  SkillsEditor,
  ExperienceEditor,
  ProjectsEditor,
  CertificationsEditor,
  CodingEditor,
  JourneyEditor,
  ContactEditor,
} from "./AdminEditors";
import "./AdminModal.css";

const TABS = [
  { id: "personal", label: "Hero & Personal", icon: "👤" },
  { id: "about", label: "About", icon: "📝" },
  { id: "skills", label: "Skills & Icons", icon: "⚡" },
  { id: "experience", label: "Experience", icon: "💼" },
  { id: "projects", label: "Projects", icon: "🚀" },
  { id: "certifications", label: "Certifications", icon: "📜" },
  { id: "coding", label: "Coding Profiles", icon: "💻" },
  { id: "journey", label: "Journey", icon: "🧭" },
  { id: "contact", label: "Contact", icon: "✉️" },
];

const clone = (obj) => JSON.parse(JSON.stringify(obj));

const AdminModal = ({ isOpen, onClose }) => {
  const {
    portfolio,
    presets,
    deletedPresetIds,
    activePresetId,
    updatedAt,
    savePortfolio,
    resetPortfolio,
    uploadAsset,
  } = usePortfolio();

  const [authState, setAuthState] = useState("checking"); // checking | unauthenticated | authenticated
  const [serverConfigured, setServerConfigured] = useState(true);
  const [backendAvailable, setBackendAvailable] = useState(true);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState("personal");
  const [draft, setDraft] = useState(() => clone(portfolio));
  const [draftPresets, setDraftPresets] = useState(() => clone(presets));
  const [draftDeletedIds, setDraftDeletedIds] = useState(() => clone(deletedPresetIds || []));
  const [selectedPreset, setSelectedPreset] = useState(activePresetId || "default");
  const [newPresetName, setNewPresetName] = useState("");

  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);

  const checkSession = useCallback(async () => {
    setAuthState("checking");
    setAuthError("");
    try {
      const res = await fetch("/api/auth", { credentials: "include", cache: "no-store" });
      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        setBackendAvailable(false);
        setAuthState("unauthenticated");
        return;
      }
      setBackendAvailable(true);
      const data = await res.json();
      setServerConfigured(data.configured !== false);
      setAuthState(data.authenticated ? "authenticated" : "unauthenticated");
    } catch {
      setBackendAvailable(false);
      setAuthState("unauthenticated");
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    setDraft(clone(portfolio));
    setDraftPresets(clone(presets));
    setDraftDeletedIds(clone(deletedPresetIds || []));
    setSelectedPreset(activePresetId || "default");
    setStatusMsg(null);
    checkSession();
  }, [isOpen, portfolio, presets, deletedPresetIds, activePresetId, checkSession]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoggingIn(true);
    setAuthError("");
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ password }),
      });

      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        throw new Error(
          "Netlify Functions are not active here. Run `npx netlify dev` locally or deploy to Netlify."
        );
      }

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Login failed.");
      }
      setPassword("");
      setAuthState("authenticated");
    } catch (err) {
      setAuthError(err.message || "Authentication failed.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth", { method: "DELETE", credentials: "include" });
    } catch {
      // ignore network errors on logout
    }
    setAuthState("unauthenticated");
    onClose();
  };

  const handleSave = async () => {
    setSaving(true);
    setStatusMsg(null);
    try {
      await savePortfolio({
        content: draft,
        presets: draftPresets,
        deletedPresetIds: draftDeletedIds,
        activePresetId: selectedPreset,
      });
      setStatusMsg({
        type: "ok",
        text: "Saved! Changes are now live on your portfolio.",
      });
    } catch (err) {
      setStatusMsg({ type: "err", text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm("Reset all live portfolio content back to the original defaults in portfolioData.js?")) {
      return;
    }
    setSaving(true);
    setStatusMsg(null);
    try {
      await resetPortfolio();
      setDraft(clone(DEFAULT_PORTFOLIO_DATA));
      setDraftPresets(clone(BUILT_IN_PRESETS));
      setDraftDeletedIds([]);
      setSelectedPreset("default");
      setStatusMsg({ type: "ok", text: "Portfolio restored to default content." });
    } catch (err) {
      setStatusMsg({ type: "err", text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleSavePreset = () => {
    const name = newPresetName.trim();
    if (!name) return;
    const id = `preset-${Date.now()}`;
    const nextPresets = [...draftPresets, { id, name, content: clone(draft) }];
    setDraftPresets(nextPresets);
    setSelectedPreset(id);
    setNewPresetName("");
    setStatusMsg({
      type: "ok",
      text: `Preset "${name}" created. Click "Save Live" to store it.`,
    });
  };

  const handleApplyPreset = (presetId) => {
    setSelectedPreset(presetId);
    if (presetId === "default") {
      setDraft(clone(DEFAULT_PORTFOLIO_DATA));
      return;
    }
    const found = draftPresets.find((p) => p.id === presetId);
    if (found?.content) {
      setDraft(clone(found.content));
      setStatusMsg({
        type: "ok",
        text: `Loaded preset "${found.name}". Click "Save Live" to publish it.`,
      });
    }
  };

  const handleDeletePreset = () => {
    const currentPresetObj = draftPresets.find((p) => p.id === selectedPreset);
    if (selectedPreset === "default" || !currentPresetObj) return;
    if (!window.confirm(`Delete preset "${currentPresetObj.name}"?`)) return;

    if (currentPresetObj.isBuiltIn) {
      setDraftDeletedIds((prev) =>
        prev.includes(currentPresetObj.id) ? prev : [...prev, currentPresetObj.id]
      );
    }
    setDraftPresets(draftPresets.filter((p) => p.id !== selectedPreset));
    setSelectedPreset("default");
    setStatusMsg({
      type: "ok",
      text: `Deleted preset "${currentPresetObj.name}". Click "Save Live" to confirm removal.`,
    });
  };

  if (authState !== "authenticated") {
    return (
      <div className="admin-overlay" onClick={onClose}>
        <div className="admin-shell admin-shell--login" onClick={(e) => e.stopPropagation()}>
          <form className="admin-login" onSubmit={handleLogin}>
            <div className="admin-login__top">
              <div>
                <h2>Portfolio Admin</h2>
                <p className="admin-login__sub">
                  Sign in with your admin password to customize your live portfolio.
                </p>
              </div>
              <button
                type="button"
                className="admin-btn admin-btn--secondary admin-btn--sm"
                onClick={onClose}
              >
                ✕
              </button>
            </div>

            {!backendAvailable && (
              <div className="admin-status admin-status--err">
                Netlify Functions are not running on this dev server. Deploy to Netlify or run{" "}
                <code>npx netlify dev</code> locally to authenticate and save changes.
              </div>
            )}

            {backendAvailable && !serverConfigured && (
              <div className="admin-status admin-status--err">
                <code>ADMIN_PASSWORD</code> is not set in your Netlify Environment Variables yet.
              </div>
            )}

            <div className="admin-field">
              <label className="admin-label" htmlFor="admin-password-input">
                Admin Password
              </label>
              <input
                id="admin-password-input"
                type="password"
                className="admin-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password..."
                autoFocus
                required
              />
            </div>

            {authError && <p className="admin-error-inline">{authError}</p>}

            <button
              type="submit"
              className="admin-btn admin-btn--primary"
              disabled={loggingIn || authState === "checking"}
            >
              {authState === "checking"
                ? "Checking session..."
                : loggingIn
                  ? "Verifying..."
                  : "Unlock Admin Panel"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-overlay" onClick={onClose}>
      <div className="admin-shell" onClick={(e) => e.stopPropagation()}>
        <div className="admin-header">
          <div className="admin-header__title">
            <h2>Portfolio Admin Studio</h2>
            <span className="admin-badge">
              {updatedAt
                ? `Last saved ${new Date(updatedAt).toLocaleDateString()}`
                : "Using Default Seed"}
            </span>
          </div>

          <div className="admin-header__actions">
            <button
              type="button"
              className="admin-btn admin-btn--primary"
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Live"}
            </button>
            <button
              type="button"
              className="admin-btn admin-btn--danger"
              onClick={handleReset}
              disabled={saving}
            >
              Reset Defaults
            </button>
            <button
              type="button"
              className="admin-btn admin-btn--secondary"
              onClick={handleLogout}
            >
              Logout
            </button>
            <button
              type="button"
              className="admin-btn admin-btn--secondary"
              onClick={onClose}
            >
              Close ✕
            </button>
          </div>
        </div>

        {/* Role Presets Toolbar */}
        <div className="admin-presets-bar">
          <div className="admin-presets-bar__group">
            <span className="admin-label">Role Preset:</span>
            <select
              className="admin-select"
              style={{ width: "auto", minWidth: 180 }}
              value={selectedPreset}
              onChange={(e) => handleApplyPreset(e.target.value)}
            >
              <option value="default">Default Portfolio</option>
              {draftPresets.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            {selectedPreset !== "default" && (
              <button
                type="button"
                className="admin-btn admin-btn--danger admin-btn--sm"
                onClick={handleDeletePreset}
              >
                Delete Preset
              </button>
            )}
          </div>

          <div className="admin-presets-bar__group">
            <input
              type="text"
              className="admin-input"
              style={{ width: 190 }}
              placeholder="New preset (e.g. AI/ML Role)"
              value={newPresetName}
              onChange={(e) => setNewPresetName(e.target.value)}
            />
            <button
              type="button"
              className="admin-btn admin-btn--secondary admin-btn--sm"
              onClick={handleSavePreset}
              disabled={!newPresetName.trim()}
            >
              Save Current as Preset
            </button>
          </div>
        </div>

        {statusMsg && (
          <div
            className={`admin-status ${
              statusMsg.type === "ok" ? "admin-status--ok" : "admin-status--err"
            }`}
            style={{ margin: "0.75rem 1.5rem 0" }}
          >
            {statusMsg.text}
          </div>
        )}

        <div className="admin-body">
          <aside className="admin-sidebar">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`admin-tab ${activeTab === tab.id ? "admin-tab--active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </aside>

          <div className="admin-content">
            {activeTab === "personal" && (
              <PersonalEditor
                data={draft.personalInfo}
                onChange={(personalInfo) => setDraft((prev) => ({ ...prev, personalInfo }))}
                onUpload={uploadAsset}
              />
            )}
            {activeTab === "about" && (
              <AboutEditor
                data={draft.aboutData}
                onChange={(aboutData) => setDraft((prev) => ({ ...prev, aboutData }))}
              />
            )}
            {activeTab === "skills" && (
              <SkillsEditor
                categories={draft.skills}
                onChange={(skills) => setDraft((prev) => ({ ...prev, skills }))}
              />
            )}
            {activeTab === "experience" && (
              <ExperienceEditor
                items={draft.experience}
                onChange={(experience) => setDraft((prev) => ({ ...prev, experience }))}
                onUpload={uploadAsset}
              />
            )}
            {activeTab === "projects" && (
              <ProjectsEditor
                items={draft.projects}
                onChange={(projects) => setDraft((prev) => ({ ...prev, projects }))}
                onUpload={uploadAsset}
              />
            )}
            {activeTab === "certifications" && (
              <CertificationsEditor
                items={draft.certifications}
                onChange={(certifications) =>
                  setDraft((prev) => ({ ...prev, certifications }))
                }
                onUpload={uploadAsset}
              />
            )}
            {activeTab === "coding" && (
              <CodingEditor
                items={draft.codingPlatforms}
                onChange={(codingPlatforms) =>
                  setDraft((prev) => ({ ...prev, codingPlatforms }))
                }
              />
            )}
            {activeTab === "journey" && (
              <JourneyEditor
                items={draft.journey}
                onChange={(journey) => setDraft((prev) => ({ ...prev, journey }))}
                onUpload={uploadAsset}
              />
            )}
            {activeTab === "contact" && (
              <ContactEditor
                data={draft.contactInfo}
                onChange={(contactInfo) => setDraft((prev) => ({ ...prev, contactInfo }))}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminModal;
