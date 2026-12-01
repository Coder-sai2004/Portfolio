import { useState, useEffect, useRef, useCallback } from "react";
import { usePortfolio } from "../../context/portfolioStore";
import { resolveAssetUrl } from "../../data/assetRegistry";
import DynamicIcon from "../common/DynamicIcon";
import { FaChevronLeft, FaChevronRight, FaTimes, FaDownload, FaCheckCircle, FaExternalLinkAlt } from "react-icons/fa";
import "./Certifications.css";

const Certifications = () => {
  const { portfolio } = usePortfolio();
  const visibleCerts = (portfolio.certifications || []).filter((c) => c.visible !== false);

  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState("next");
  const [isAnimating, setIsAnimating] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const sectionRef = useRef(null);

  const total = visibleCerts.length;
  const safeCurrent = total > 0 ? current % total : 0;

  useEffect(() => {
    if (total > 0 && current >= total) {
      setCurrent(0);
    }
  }, [current, total]);

  const navigate = useCallback((dir) => {
    if (isAnimating || total <= 1) return;
    setIsAnimating(true);
    setDirection(dir);
    setTimeout(() => {
      setCurrent((prev) =>
        dir === "next" ? (prev + 1) % total : (prev - 1 + total) % total
      );
      setIsAnimating(false);
    }, 400);
  }, [isAnimating, total]);

  // Reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("revealed");
        });
      },
      { threshold: 0.1 }
    );

    const items = sectionRef.current?.querySelectorAll(".reveal");
    items?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, [total]);

  // Keyboard navigation (scoped to modal or focused section, never hijacking form inputs)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && modalOpen) {
        setModalOpen(false);
        return;
      }

      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || e.target?.isContentEditable) {
        return;
      }

      const isFocusedInSection = sectionRef.current?.contains(document.activeElement);
      if (!modalOpen && !isFocusedInSection) return;

      if (e.key === "ArrowLeft") navigate("prev");
      if (e.key === "ArrowRight") navigate("next");
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalOpen, navigate]);

  if (total === 0) return null;

  const cert = visibleCerts[safeCurrent];
  const certImageUrl = resolveAssetUrl(cert.image);
  const verifyUrlResolved = resolveAssetUrl(cert.verifyUrl);
  const hasExternalVerify =
    typeof verifyUrlResolved === "string" &&
    (verifyUrlResolved.startsWith("http://") || verifyUrlResolved.startsWith("https://"));

  return (
    <section id="certifications" className="certifications section" ref={sectionRef}>
      <div className="section__header reveal">
        <h2 className="section__title">Certifications</h2>
        <p className="section__subtitle">Professional credentials and continuous learning</p>
      </div>

      <div className="certs__showcase reveal">
        {/* Page Indicator */}
        <div className="certs__page-indicator">
          {safeCurrent + 1} / {total}
        </div>

        {/* Nav Arrows */}
        {total > 1 && (
          <>
            <button className="certs__nav certs__nav--prev" onClick={() => navigate("prev")} aria-label="Previous certificate">
              <FaChevronLeft size={18} />
            </button>
            <button className="certs__nav certs__nav--next" onClick={() => navigate("next")} aria-label="Next certificate">
              <FaChevronRight size={18} />
            </button>
          </>
        )}

        {/* Certificate Card */}
        <div className={`certs__card glass-card ${isAnimating ? `certs__card--exit-${direction}` : "certs__card--enter"}`}>
          {/* Verified Badge */}
          {cert.verified && (
            <span className="certs__verified">
              <FaCheckCircle size={14} />
              Verified
            </span>
          )}

          {/* Certificate Image */}
          <div
            className="certs__image"
            onClick={() => setModalOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setModalOpen(true);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`View ${cert.name} certificate`}
          >
            {certImageUrl ? (
              <img src={certImageUrl} alt={cert.name} />
            ) : (
              <div className="certs__image-placeholder">
                <span>📜</span>
                <span>{cert.name}</span>
                <span className="certs__image-hint">Click to expand</span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="certs__content">
            <div className="certs__title-row">
              {(cert.icon || cert.customIconUrl) && (
                <span className="certs__badge-icon">
                  <DynamicIcon
                    iconKey={cert.icon}
                    customUrl={cert.customIconUrl}
                    color={cert.iconColor}
                    size={22}
                    registry="cert"
                    alt=""
                  />
                </span>
              )}
              <h3 className="certs__name">{cert.name}</h3>
            </div>

            <div className="certs__meta">
              <span className="certs__issuer">Issued by: <strong>{cert.issuedBy}</strong></span>
              <span className="certs__date">{cert.issueDate}</span>
            </div>

            {cert.credentialId && (
              <span className="certs__credential-id">
                Credential ID: {cert.credentialId}
              </span>
            )}

            {/* Skills */}
            <div className="certs__skills">
              {(cert.skills || []).map((skill, i) => (
                <span key={i} className="certs__skill-badge">{skill}</span>
              ))}
            </div>

            <p className="certs__description">{cert.description}</p>

            {/* Actions */}
            <div className="certs__actions">
              <button className="btn-primary" onClick={() => setModalOpen(true)}>
                <FaDownload size={13} />
                View Credential
              </button>
              {hasExternalVerify && (
                <a
                  href={verifyUrlResolved}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <FaExternalLinkAlt size={12} />
                  Verify Online
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="certs__dots">
          {visibleCerts.map((_, i) => (
            <button
              key={i}
              className={`certs__dot ${i === safeCurrent ? "certs__dot--active" : ""}`}
              onClick={() => {
                if (i !== safeCurrent && !isAnimating) {
                  setIsAnimating(true);
                  setDirection(i > safeCurrent ? "next" : "prev");
                  setTimeout(() => { setCurrent(i); setIsAnimating(false); }, 400);
                }
              }}
              aria-label={`Certificate ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="certs__modal" onClick={() => setModalOpen(false)}>
          <div className="certs__modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="certs__modal-close" onClick={() => setModalOpen(false)} aria-label="Close certificate modal">
              <FaTimes size={20} />
            </button>
            {certImageUrl ? (
              <img src={certImageUrl} alt={cert.name} />
            ) : (
              <div className="certs__modal-placeholder">
                <span>📜</span>
                <span>{cert.name}</span>
                <span>Certificate preview not available</span>
              </div>
            )}
            <p className="certs__modal-caption">{cert.name} — {cert.issuedBy}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certifications;
