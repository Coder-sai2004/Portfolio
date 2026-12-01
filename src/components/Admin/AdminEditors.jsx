import IconPicker from "./IconPicker";
import AssetInput from "./AssetInput";
import { PLATFORM_ICON_MAP } from "../../data/iconRegistry";

const moveItem = (arr, index, delta) => {
  const target = index + delta;
  if (target < 0 || target >= arr.length) return arr;
  const copy = [...arr];
  const [removed] = copy.splice(index, 1);
  copy.splice(target, 0, removed);
  return copy;
};

const StringListEditor = ({ label, items = [], onChange, placeholder = "Add item..." }) => (
  <div className="admin-field">
    <div className="admin-card__head">
      <label className="admin-label">{label}</label>
      <button
        type="button"
        className="admin-btn admin-btn--secondary admin-btn--sm"
        onClick={() => onChange([...items, ""])}
      >
        + Add
      </button>
    </div>
    <div className="admin-list-rows">
      {items.map((val, i) => (
        <div key={i} className="admin-inline-row">
          <input
            type="text"
            className="admin-input"
            value={val}
            placeholder={placeholder}
            onChange={(e) => {
              const next = [...items];
              next[i] = e.target.value;
              onChange(next);
            }}
          />
          <button
            type="button"
            className="admin-btn admin-btn--secondary admin-btn--sm"
            onClick={() => onChange(moveItem(items, i, -1))}
            disabled={i === 0}
            aria-label="Move up"
          >
            ↑
          </button>
          <button
            type="button"
            className="admin-btn admin-btn--secondary admin-btn--sm"
            onClick={() => onChange(moveItem(items, i, 1))}
            disabled={i === items.length - 1}
            aria-label="Move down"
          >
            ↓
          </button>
          <button
            type="button"
            className="admin-btn admin-btn--danger admin-btn--sm"
            onClick={() => onChange(items.filter((_, idx) => idx !== i))}
            aria-label="Remove item"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  </div>
);

const CommaInput = ({ label, values = [], onChange, placeholder = "React, Node.js, Python" }) => (
  <div className="admin-field">
    <label className="admin-label">{label} (comma-separated)</label>
    <input
      type="text"
      className="admin-input"
      value={values.join(", ")}
      placeholder={placeholder}
      onChange={(e) =>
        onChange(
          e.target.value
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        )
      }
    />
  </div>
);

export const PersonalEditor = ({ data, onChange, onUpload }) => {
  const update = (patch) => onChange({ ...data, ...patch });
  const updateSocial = (key, val) =>
    update({ socials: { ...(data.socials || {}), [key]: val } });

  return (
    <>
      <div className="admin-card">
        <h4 className="admin-card__title">Profile & Hero</h4>
        <div className="admin-grid-2">
          <div className="admin-field">
            <label className="admin-label">Display Name</label>
            <input
              className="admin-input"
              value={data.name || ""}
              onChange={(e) => update({ name: e.target.value, fullName: e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label className="admin-label">Availability Badge Text</label>
            <input
              className="admin-input"
              value={data.availabilityText || ""}
              onChange={(e) => update({ availabilityText: e.target.value })}
              placeholder="👋 Available for Full-Time Opportunities"
            />
          </div>
          <div className="admin-field">
            <label className="admin-label">Email</label>
            <input
              className="admin-input"
              value={data.email || ""}
              onChange={(e) => update({ email: e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label className="admin-label">Location</label>
            <input
              className="admin-input"
              value={data.location || ""}
              onChange={(e) => update({ location: e.target.value })}
            />
          </div>
        </div>

        <div className="admin-field">
          <label className="admin-label">Hero Professional Summary</label>
          <textarea
            className="admin-textarea"
            value={data.intro || ""}
            onChange={(e) => update({ intro: e.target.value })}
          />
        </div>

        <StringListEditor
          label="Rotating Role Titles"
          items={data.roles || []}
          onChange={(roles) => update({ roles })}
          placeholder="e.g. Full Stack Developer"
        />

        <div className="admin-grid-2">
          <AssetInput
            label="Profile Image"
            value={data.profileImage || ""}
            onChange={(profileImage) => update({ profileImage })}
            onUpload={onUpload}
            accept="image/*"
            group="profile"
          />
          <AssetInput
            label="Resume PDF"
            value={data.resumeUrl || ""}
            onChange={(resumeUrl) => update({ resumeUrl })}
            onUpload={onUpload}
            accept="application/pdf"
            group="resume"
          />
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-card__head">
          <h4 className="admin-card__title">Hero Highlight Chips</h4>
          <button
            type="button"
            className="admin-btn admin-btn--secondary admin-btn--sm"
            onClick={() =>
              update({
                achievements: [...(data.achievements || []), { icon: "⭐", label: "" }],
              })
            }
          >
            + Add Chip
          </button>
        </div>
        <div className="admin-list-rows">
          {(data.achievements || []).map((chip, i) => (
            <div key={i} className="admin-inline-row">
              <input
                className="admin-input"
                style={{ width: 68 }}
                value={chip.icon || ""}
                onChange={(e) => {
                  const next = [...data.achievements];
                  next[i] = { ...chip, icon: e.target.value };
                  update({ achievements: next });
                }}
                placeholder="🎓"
              />
              <input
                className="admin-input"
                value={chip.label || ""}
                onChange={(e) => {
                  const next = [...data.achievements];
                  next[i] = { ...chip, label: e.target.value };
                  update({ achievements: next });
                }}
                placeholder="Achievement label"
              />
              <button
                type="button"
                className="admin-btn admin-btn--danger admin-btn--sm"
                onClick={() =>
                  update({
                    achievements: data.achievements.filter((_, idx) => idx !== i),
                  })
                }
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="admin-card">
        <h4 className="admin-card__title">Social URLs</h4>
        <div className="admin-grid-2">
          {["github", "linkedin", "leetcode", "codechef", "gfg", "hackerrank", "codolio"].map(
            (key) => (
              <div key={key} className="admin-field">
                <label className="admin-label">{key.toUpperCase()}</label>
                <input
                  className="admin-input"
                  value={data.socials?.[key] || ""}
                  onChange={(e) => updateSocial(key, e.target.value)}
                />
              </div>
            )
          )}
        </div>
      </div>
    </>
  );
};

export const AboutEditor = ({ data, onChange }) => {
  const update = (patch) => onChange({ ...data, ...patch });

  return (
    <div className="admin-card">
      <h4 className="admin-card__title">About Section & Career Objectives</h4>
      <div className="admin-grid-2">
        <div className="admin-field">
          <label className="admin-label">Who I Am Heading</label>
          <input
            className="admin-input"
            value={data.whoIAm || ""}
            onChange={(e) => update({ whoIAm: e.target.value })}
          />
        </div>
        <div className="admin-field">
          <label className="admin-label">Section Subtitle / Headline</label>
          <input
            className="admin-input"
            value={data.role || ""}
            onChange={(e) => update({ role: e.target.value })}
          />
        </div>
      </div>

      <div className="admin-field">
        <label className="admin-label">Introduction Paragraph</label>
        <textarea
          className="admin-textarea"
          value={data.introduction || ""}
          onChange={(e) => update({ introduction: e.target.value })}
        />
      </div>

      <StringListEditor
        label="Experience Journey Highlights"
        items={data.passions || []}
        onChange={(passions) => update({ passions })}
      />

      <StringListEditor
        label="Current Focus Areas"
        items={data.currentFocus || []}
        onChange={(currentFocus) => update({ currentFocus })}
      />

      <div className="admin-field">
        <label className="admin-label">Career Objective / Open To Statement</label>
        <textarea
          className="admin-textarea"
          value={data.openTo || ""}
          onChange={(e) => update({ openTo: e.target.value })}
        />
      </div>
    </div>
  );
};

export const SkillsEditor = ({ categories = [], onChange }) => {
  const updateCategory = (idx, patch) => {
    const next = [...categories];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  return (
    <>
      <div className="admin-section-bar">
        <h3>Skill Categories ({categories.length})</h3>
        <button
          type="button"
          className="admin-btn admin-btn--primary"
          onClick={() =>
            onChange([
              ...categories,
              { category: "New Category", icon: "✨", visible: true, items: [] },
            ])
          }
        >
          + Add Category
        </button>
      </div>

      {categories.map((cat, catIdx) => (
        <div key={catIdx} className="admin-card">
          <div className="admin-card__head">
            <h4 className="admin-card__title">{cat.category || "Category"}</h4>
            <div className="admin-card__actions">
              <label className="admin-checkbox">
                <input
                  type="checkbox"
                  checked={cat.visible !== false}
                  onChange={(e) => updateCategory(catIdx, { visible: e.target.checked })}
                />
                Visible
              </label>
              <button
                type="button"
                className="admin-btn admin-btn--secondary admin-btn--sm"
                onClick={() => onChange(moveItem(categories, catIdx, -1))}
                disabled={catIdx === 0}
              >
                ↑
              </button>
              <button
                type="button"
                className="admin-btn admin-btn--secondary admin-btn--sm"
                onClick={() => onChange(moveItem(categories, catIdx, 1))}
                disabled={catIdx === categories.length - 1}
              >
                ↓
              </button>
              <button
                type="button"
                className="admin-btn admin-btn--danger admin-btn--sm"
                onClick={() => onChange(categories.filter((_, idx) => idx !== catIdx))}
              >
                Delete
              </button>
            </div>
          </div>

          <div className="admin-grid-2">
            <div className="admin-field">
              <label className="admin-label">Category Name</label>
              <input
                className="admin-input"
                value={cat.category || ""}
                onChange={(e) => updateCategory(catIdx, { category: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label className="admin-label">Category Emoji / Prefix</label>
              <input
                className="admin-input"
                value={cat.icon || ""}
                onChange={(e) => updateCategory(catIdx, { icon: e.target.value })}
              />
            </div>
          </div>

          <div className="admin-card__head">
            <label className="admin-label">Skills in this Category</label>
            <button
              type="button"
              className="admin-btn admin-btn--secondary admin-btn--sm"
              onClick={() =>
                updateCategory(catIdx, {
                  items: [
                    ...(cat.items || []),
                    { name: "New Skill", icon: "react", color: "", customIconUrl: "", visible: true },
                  ],
                })
              }
            >
              + Add Skill
            </button>
          </div>

          <div className="admin-list-rows">
            {(cat.items || []).map((item, itemIdx) => {
              const updateItem = (patch) => {
                const nextItems = [...cat.items];
                nextItems[itemIdx] = { ...item, ...patch };
                updateCategory(catIdx, { items: nextItems });
              };

              return (
                <div key={itemIdx} className="admin-card" style={{ padding: "0.75rem" }}>
                  <div className="admin-inline-row">
                    <input
                      className="admin-input"
                      value={item.name || ""}
                      placeholder="Skill name (e.g. TypeScript)"
                      onChange={(e) => updateItem({ name: e.target.value })}
                    />
                    <label className="admin-checkbox">
                      <input
                        type="checkbox"
                        checked={item.visible !== false}
                        onChange={(e) => updateItem({ visible: e.target.checked })}
                      />
                      Show
                    </label>
                    <button
                      type="button"
                      className="admin-btn admin-btn--danger admin-btn--sm"
                      onClick={() =>
                        updateCategory(catIdx, {
                          items: cat.items.filter((_, idx) => idx !== itemIdx),
                        })
                      }
                    >
                      ✕
                    </button>
                  </div>

                  <IconPicker
                    registry="skill"
                    label="Skill Icon"
                    iconKey={item.icon || ""}
                    color={item.color || ""}
                    customUrl={item.customIconUrl || ""}
                    onChange={({ iconKey, color, customUrl }) =>
                      updateItem({ icon: iconKey, color, customIconUrl: customUrl })
                    }
                  />
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </>
  );
};

export const ExperienceEditor = ({ items = [], onChange, onUpload }) => {
  const updateExp = (idx, patch) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  return (
    <>
      <div className="admin-section-bar">
        <h3>Work Experience ({items.length})</h3>
        <button
          type="button"
          className="admin-btn admin-btn--primary"
          onClick={() =>
            onChange([
              {
                id: Date.now(),
                role: "New Role",
                company: "Company Name",
                location: "Remote",
                duration: "Month Year – Month Year",
                durationBadge: "Internship",
                techStack: [],
                achievements: [""],
                metrics: [],
                certificateUrl: "",
                visible: true,
              },
              ...items,
            ])
          }
        >
          + Add Experience
        </button>
      </div>

      {items.map((exp, idx) => (
        <div key={exp.id || idx} className="admin-card">
          <div className="admin-card__head">
            <h4 className="admin-card__title">
              {exp.role || "Role"} — {exp.company || "Company"}
            </h4>
            <div className="admin-card__actions">
              <label className="admin-checkbox">
                <input
                  type="checkbox"
                  checked={exp.visible !== false}
                  onChange={(e) => updateExp(idx, { visible: e.target.checked })}
                />
                Visible
              </label>
              <button
                type="button"
                className="admin-btn admin-btn--secondary admin-btn--sm"
                onClick={() => onChange(moveItem(items, idx, -1))}
                disabled={idx === 0}
              >
                ↑
              </button>
              <button
                type="button"
                className="admin-btn admin-btn--secondary admin-btn--sm"
                onClick={() => onChange(moveItem(items, idx, 1))}
                disabled={idx === items.length - 1}
              >
                ↓
              </button>
              <button
                type="button"
                className="admin-btn admin-btn--danger admin-btn--sm"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
              >
                Delete
              </button>
            </div>
          </div>

          <div className="admin-grid-2">
            <div className="admin-field">
              <label className="admin-label">Role</label>
              <input
                className="admin-input"
                value={exp.role || ""}
                onChange={(e) => updateExp(idx, { role: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label className="admin-label">Company</label>
              <input
                className="admin-input"
                value={exp.company || ""}
                onChange={(e) => updateExp(idx, { company: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label className="admin-label">Duration</label>
              <input
                className="admin-input"
                value={exp.duration || ""}
                onChange={(e) => updateExp(idx, { duration: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label className="admin-label">Location & Type Badge</label>
              <div className="admin-inline-row">
                <input
                  className="admin-input"
                  value={exp.location || ""}
                  placeholder="Remote"
                  onChange={(e) => updateExp(idx, { location: e.target.value })}
                />
                <input
                  className="admin-input"
                  value={exp.durationBadge || ""}
                  placeholder="Internship"
                  onChange={(e) => updateExp(idx, { durationBadge: e.target.value })}
                />
              </div>
            </div>
          </div>

          <CommaInput
            label="Tech Stack"
            values={exp.techStack || []}
            onChange={(techStack) => updateExp(idx, { techStack })}
          />

          <StringListEditor
            label="Achievements / Responsibilities"
            items={exp.achievements || []}
            onChange={(achievements) => updateExp(idx, { achievements })}
          />

          <div className="admin-field">
            <div className="admin-card__head">
              <label className="admin-label">Highlight Metrics</label>
              <button
                type="button"
                className="admin-btn admin-btn--secondary admin-btn--sm"
                onClick={() =>
                  updateExp(idx, {
                    metrics: [...(exp.metrics || []), { label: "", value: "" }],
                  })
                }
              >
                + Add Metric
              </button>
            </div>
            <div className="admin-list-rows">
              {(exp.metrics || []).map((m, mIdx) => (
                <div key={mIdx} className="admin-inline-row">
                  <input
                    className="admin-input"
                    value={m.label || ""}
                    placeholder="Label (e.g. Stack)"
                    onChange={(e) => {
                      const next = [...exp.metrics];
                      next[mIdx] = { ...m, label: e.target.value };
                      updateExp(idx, { metrics: next });
                    }}
                  />
                  <input
                    className="admin-input"
                    value={m.value || ""}
                    placeholder="Value (e.g. MERN)"
                    onChange={(e) => {
                      const next = [...exp.metrics];
                      next[mIdx] = { ...m, value: e.target.value };
                      updateExp(idx, { metrics: next });
                    }}
                  />
                  <button
                    type="button"
                    className="admin-btn admin-btn--danger admin-btn--sm"
                    onClick={() =>
                      updateExp(idx, {
                        metrics: exp.metrics.filter((_, i) => i !== mIdx),
                      })
                    }
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>

          <AssetInput
            label="Internship Certificate (Image / PDF / URL)"
            value={exp.certificateUrl || ""}
            onChange={(certificateUrl) => updateExp(idx, { certificateUrl })}
            onUpload={onUpload}
            accept="image/*,application/pdf"
            group="certificate"
          />
        </div>
      ))}
    </>
  );
};

export const ProjectsEditor = ({ items = [], onChange, onUpload }) => {
  const updateProj = (idx, patch) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  return (
    <>
      <div className="admin-section-bar">
        <h3>Projects ({items.length})</h3>
        <button
          type="button"
          className="admin-btn admin-btn--primary"
          onClick={() =>
            onChange([
              {
                id: Date.now(),
                title: "New Project",
                category: "Full Stack",
                description: "",
                techStack: [],
                highlights: [""],
                github: "https://github.com/Coder-sai2004",
                liveDemo: "",
                image: "",
                featured: false,
                year: String(new Date().getFullYear()),
                visible: true,
              },
              ...items,
            ])
          }
        >
          + Add Project
        </button>
      </div>

      {items.map((proj, idx) => (
        <div key={proj.id || idx} className="admin-card">
          <div className="admin-card__head">
            <h4 className="admin-card__title">{proj.title || "Project"}</h4>
            <div className="admin-card__actions">
              <label className="admin-checkbox">
                <input
                  type="checkbox"
                  checked={Boolean(proj.featured)}
                  onChange={(e) => updateProj(idx, { featured: e.target.checked })}
                />
                Featured
              </label>
              <label className="admin-checkbox">
                <input
                  type="checkbox"
                  checked={proj.visible !== false}
                  onChange={(e) => updateProj(idx, { visible: e.target.checked })}
                />
                Visible
              </label>
              <button
                type="button"
                className="admin-btn admin-btn--secondary admin-btn--sm"
                onClick={() => onChange(moveItem(items, idx, -1))}
                disabled={idx === 0}
              >
                ↑
              </button>
              <button
                type="button"
                className="admin-btn admin-btn--secondary admin-btn--sm"
                onClick={() => onChange(moveItem(items, idx, 1))}
                disabled={idx === items.length - 1}
              >
                ↓
              </button>
              <button
                type="button"
                className="admin-btn admin-btn--danger admin-btn--sm"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
              >
                Delete
              </button>
            </div>
          </div>

          <div className="admin-grid-2">
            <div className="admin-field">
              <label className="admin-label">Project Title</label>
              <input
                className="admin-input"
                value={proj.title || ""}
                onChange={(e) => updateProj(idx, { title: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label className="admin-label">Category & Year</label>
              <div className="admin-inline-row">
                <input
                  className="admin-input"
                  value={proj.category || ""}
                  onChange={(e) => updateProj(idx, { category: e.target.value })}
                />
                <input
                  className="admin-input"
                  style={{ width: 90 }}
                  value={proj.year || ""}
                  onChange={(e) => updateProj(idx, { year: e.target.value })}
                />
              </div>
            </div>
            <div className="admin-field">
              <label className="admin-label">GitHub URL</label>
              <input
                className="admin-input"
                value={proj.github || ""}
                onChange={(e) => updateProj(idx, { github: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label className="admin-label">Live Demo URL</label>
              <input
                className="admin-input"
                value={proj.liveDemo || ""}
                onChange={(e) => updateProj(idx, { liveDemo: e.target.value })}
              />
            </div>
          </div>

          <div className="admin-field">
            <label className="admin-label">Description</label>
            <textarea
              className="admin-textarea"
              value={proj.description || ""}
              onChange={(e) => updateProj(idx, { description: e.target.value })}
            />
          </div>

          <CommaInput
            label="Tech Stack"
            values={proj.techStack || []}
            onChange={(techStack) => updateProj(idx, { techStack })}
          />

          <StringListEditor
            label="Project Highlights"
            items={proj.highlights || []}
            onChange={(highlights) => updateProj(idx, { highlights })}
          />

          <AssetInput
            label="Project Screenshot"
            value={proj.image || ""}
            onChange={(image) => updateProj(idx, { image })}
            onUpload={onUpload}
            accept="image/*"
            group="project"
          />
        </div>
      ))}
    </>
  );
};

export const CertificationsEditor = ({ items = [], onChange, onUpload }) => {
  const updateCert = (idx, patch) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  return (
    <>
      <div className="admin-section-bar">
        <h3>Certifications ({items.length})</h3>
        <button
          type="button"
          className="admin-btn admin-btn--primary"
          onClick={() =>
            onChange([
              {
                id: Date.now(),
                name: "New Certification",
                issuedBy: "",
                issueDate: "2026",
                credentialId: "",
                icon: "certificate",
                iconColor: "",
                customIconUrl: "",
                skills: [],
                description: "",
                image: "",
                verifyUrl: "",
                verified: true,
                visible: true,
              },
              ...items,
            ])
          }
        >
          + Add Certification
        </button>
      </div>

      {items.map((cert, idx) => (
        <div key={cert.id || idx} className="admin-card">
          <div className="admin-card__head">
            <h4 className="admin-card__title">{cert.name || "Certification"}</h4>
            <div className="admin-card__actions">
              <label className="admin-checkbox">
                <input
                  type="checkbox"
                  checked={cert.verified !== false}
                  onChange={(e) => updateCert(idx, { verified: e.target.checked })}
                />
                Verified
              </label>
              <label className="admin-checkbox">
                <input
                  type="checkbox"
                  checked={cert.visible !== false}
                  onChange={(e) => updateCert(idx, { visible: e.target.checked })}
                />
                Visible
              </label>
              <button
                type="button"
                className="admin-btn admin-btn--secondary admin-btn--sm"
                onClick={() => onChange(moveItem(items, idx, -1))}
                disabled={idx === 0}
              >
                ↑
              </button>
              <button
                type="button"
                className="admin-btn admin-btn--secondary admin-btn--sm"
                onClick={() => onChange(moveItem(items, idx, 1))}
                disabled={idx === items.length - 1}
              >
                ↓
              </button>
              <button
                type="button"
                className="admin-btn admin-btn--danger admin-btn--sm"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
              >
                Delete
              </button>
            </div>
          </div>

          <div className="admin-grid-2">
            <div className="admin-field">
              <label className="admin-label">Certificate Name</label>
              <input
                className="admin-input"
                value={cert.name || ""}
                onChange={(e) => updateCert(idx, { name: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label className="admin-label">Issued By</label>
              <input
                className="admin-input"
                value={cert.issuedBy || ""}
                onChange={(e) => updateCert(idx, { issuedBy: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label className="admin-label">Issue Date</label>
              <input
                className="admin-input"
                value={cert.issueDate || ""}
                onChange={(e) => updateCert(idx, { issueDate: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label className="admin-label">Credential ID</label>
              <input
                className="admin-input"
                value={cert.credentialId || ""}
                onChange={(e) => updateCert(idx, { credentialId: e.target.value })}
              />
            </div>
          </div>

          <div className="admin-field">
            <label className="admin-label">Certificate Badge Icon</label>
            <IconPicker
              registry="cert"
              label="Badge Icon"
              iconKey={cert.icon || ""}
              color={cert.iconColor || ""}
              customUrl={cert.customIconUrl || ""}
              onChange={({ iconKey, color, customUrl }) =>
                updateCert(idx, {
                  icon: iconKey,
                  iconColor: color,
                  customIconUrl: customUrl,
                })
              }
            />
          </div>

          <CommaInput
            label="Skills Covered"
            values={cert.skills || []}
            onChange={(skills) => updateCert(idx, { skills })}
          />

          <div className="admin-field">
            <label className="admin-label">Description</label>
            <textarea
              className="admin-textarea"
              value={cert.description || ""}
              onChange={(e) => updateCert(idx, { description: e.target.value })}
            />
          </div>

          <div className="admin-grid-2">
            <AssetInput
              label="Certificate Image"
              value={cert.image || ""}
              onChange={(image) => updateCert(idx, { image })}
              onUpload={onUpload}
              accept="image/*"
              group="certificate"
            />
            <div className="admin-field">
              <label className="admin-label">External Verify URL (optional)</label>
              <input
                className="admin-input"
                value={cert.verifyUrl || ""}
                placeholder="https://coursera.org/verify/..."
                onChange={(e) => updateCert(idx, { verifyUrl: e.target.value })}
              />
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export const CodingEditor = ({ items = [], onChange }) => {
  const updatePlatform = (idx, patch) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  return (
    <>
      <div className="admin-section-bar">
        <h3>Coding Platforms ({items.length})</h3>
        <button
          type="button"
          className="admin-btn admin-btn--primary"
          onClick={() =>
            onChange([
              ...items,
              {
                id: `platform-${Date.now()}`,
                name: "New Platform",
                logo: "code",
                color: "#8b5cf6",
                profileUrl: "",
                stats: {
                  problemsSolved: 0,
                  contestRating: 0,
                  contestCount: 0,
                  highestRank: "",
                },
                achievements: [],
                visible: true,
              },
            ])
          }
        >
          + Add Platform
        </button>
      </div>

      {items.map((p, idx) => (
        <div key={p.id || idx} className="admin-card">
          <div className="admin-card__head">
            <h4 className="admin-card__title">{p.name}</h4>
            <div className="admin-card__actions">
              <label className="admin-checkbox">
                <input
                  type="checkbox"
                  checked={p.visible !== false}
                  onChange={(e) => updatePlatform(idx, { visible: e.target.checked })}
                />
                Visible
              </label>
              <button
                type="button"
                className="admin-btn admin-btn--danger admin-btn--sm"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
              >
                Delete
              </button>
            </div>
          </div>

          <div className="admin-grid-2">
            <div className="admin-field">
              <label className="admin-label">Platform Name</label>
              <input
                className="admin-input"
                value={p.name || ""}
                onChange={(e) => updatePlatform(idx, { name: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label className="admin-label">Logo & Accent Color</label>
              <div className="admin-inline-row">
                <select
                  className="admin-select"
                  value={p.logo || "code"}
                  onChange={(e) => updatePlatform(idx, { logo: e.target.value })}
                >
                  {Object.keys(PLATFORM_ICON_MAP).map((key) => (
                    <option key={key} value={key}>
                      {key}
                    </option>
                  ))}
                </select>
                <input
                  className="admin-input"
                  value={p.color || ""}
                  onChange={(e) => updatePlatform(idx, { color: e.target.value })}
                  placeholder="#FFA116 or var(--text-primary)"
                />
              </div>
            </div>
            <div className="admin-field">
              <label className="admin-label">Profile URL</label>
              <input
                className="admin-input"
                value={p.profileUrl || ""}
                onChange={(e) => updatePlatform(idx, { profileUrl: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label className="admin-label">Highest Rank / Badge</label>
              <input
                className="admin-input"
                value={p.stats?.highestRank || ""}
                onChange={(e) =>
                  updatePlatform(idx, {
                    stats: { ...(p.stats || {}), highestRank: e.target.value },
                  })
                }
              />
            </div>
            <div className="admin-field">
              <label className="admin-label">Problems Solved (0 to hide)</label>
              <input
                type="number"
                className="admin-input"
                value={p.stats?.problemsSolved || 0}
                onChange={(e) =>
                  updatePlatform(idx, {
                    stats: { ...(p.stats || {}), problemsSolved: Number(e.target.value) || 0 },
                  })
                }
              />
            </div>
            <div className="admin-field">
              <label className="admin-label">Contests Count (0 to hide)</label>
              <input
                type="number"
                className="admin-input"
                value={p.stats?.contestCount || 0}
                onChange={(e) =>
                  updatePlatform(idx, {
                    stats: { ...(p.stats || {}), contestCount: Number(e.target.value) || 0 },
                  })
                }
              />
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export const JourneyEditor = ({ items = [], onChange, onUpload }) => {
  const updateItem = (idx, patch) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  return (
    <>
      <div className="admin-section-bar">
        <h3>Journey Milestones ({items.length})</h3>
        <button
          type="button"
          className="admin-btn admin-btn--primary"
          onClick={() =>
            onChange([
              ...items,
              {
                id: Date.now(),
                year: "2026",
                stage: "New Milestone",
                title: "",
                description: "",
                achievements: [],
                memories: [],
                images: [],
                favoriteMemory: "",
                visible: true,
              },
            ])
          }
        >
          + Add Milestone
        </button>
      </div>

      {items.map((m, idx) => (
        <div key={m.id || idx} className="admin-card">
          <div className="admin-card__head">
            <h4 className="admin-card__title">
              {m.year} — {m.stage}
            </h4>
            <div className="admin-card__actions">
              <label className="admin-checkbox">
                <input
                  type="checkbox"
                  checked={m.visible !== false}
                  onChange={(e) => updateItem(idx, { visible: e.target.checked })}
                />
                Visible
              </label>
              <button
                type="button"
                className="admin-btn admin-btn--danger admin-btn--sm"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
              >
                Delete
              </button>
            </div>
          </div>

          <div className="admin-grid-2">
            <div className="admin-field">
              <label className="admin-label">Year</label>
              <input
                className="admin-input"
                value={m.year || ""}
                onChange={(e) => updateItem(idx, { year: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label className="admin-label">Stage</label>
              <input
                className="admin-input"
                value={m.stage || ""}
                onChange={(e) => updateItem(idx, { stage: e.target.value })}
              />
            </div>
          </div>

          <div className="admin-field">
            <label className="admin-label">Title</label>
            <input
              className="admin-input"
              value={m.title || ""}
              onChange={(e) => updateItem(idx, { title: e.target.value })}
            />
          </div>

          <div className="admin-field">
            <label className="admin-label">Description</label>
            <textarea
              className="admin-textarea"
              value={m.description || ""}
              onChange={(e) => updateItem(idx, { description: e.target.value })}
            />
          </div>

          <StringListEditor
            label="Key Achievements"
            items={m.achievements || []}
            onChange={(achievements) => updateItem(idx, { achievements })}
          />

          <div className="admin-field">
            <label className="admin-label">Favorite Memory</label>
            <input
              className="admin-input"
              value={m.favoriteMemory || ""}
              onChange={(e) => updateItem(idx, { favoriteMemory: e.target.value })}
            />
          </div>

          <AssetInput
            label="Milestone Photo (optional)"
            value={m.images?.[0]?.src || ""}
            onChange={(src) =>
              updateItem(idx, {
                images: src
                  ? [{ src, caption: m.images?.[0]?.caption || m.stage }]
                  : [],
              })
            }
            onUpload={onUpload}
            accept="image/*"
            group="all"
          />
        </div>
      ))}
    </>
  );
};

export const ContactEditor = ({ data, onChange }) => {
  const update = (patch) => onChange({ ...data, ...patch });

  return (
    <div className="admin-card">
      <h4 className="admin-card__title">Contact Section</h4>
      <div className="admin-grid-2">
        <div className="admin-field">
          <label className="admin-label">Contact Email</label>
          <input
            className="admin-input"
            value={data.email || ""}
            onChange={(e) => update({ email: e.target.value })}
          />
        </div>
        <div className="admin-field">
          <label className="admin-label">Location</label>
          <input
            className="admin-input"
            value={data.location || ""}
            onChange={(e) => update({ location: e.target.value })}
          />
        </div>
      </div>

      <CommaInput
        label="Available For Roles"
        values={data.availability || []}
        onChange={(availability) => update({ availability })}
      />

      <div className="admin-field">
        <label className="admin-label">Contact Subtitle / Invitation</label>
        <textarea
          className="admin-textarea"
          value={data.description || ""}
          onChange={(e) => update({ description: e.target.value })}
        />
      </div>
    </div>
  );
};
