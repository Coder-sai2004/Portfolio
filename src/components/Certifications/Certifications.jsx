import { useState, useEffect, useRef } from "react";
import { certifications } from "../../data/portfolioData";
import { FaChevronLeft, FaChevronRight, FaTimes, FaExternalLinkAlt, FaDownload, FaCheckCircle } from "react-icons/fa";
import "./Certifications.css";

const Certifications = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState("next");
  const [isAnimating, setIsAnimating] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const sectionRef = useRef(null);

  const total = certifications.length;

  const navigate = (dir) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setDirection(dir);
    setTimeout(() => {
      setCurrent((prev) =>
        dir === "next" ? (prev + 1) % total : (prev - 1 + total) % total
      );
      setIsAnimating(false);
    }, 400);
  };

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
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") navigate("prev");
      if (e.key === "ArrowRight") navigate("next");
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isAnimating]);

  const cert = certifications[current];

  return (
    <section id="certifications" className="certifications section" ref={sectionRef}>
      <div className="section__header reveal">
        <h2 className="section__title">Certifications</h2>
        <p className="section__subtitle">Professional credentials and continuous learning</p>
      </div>

      <div className="certs__showcase reveal">
        {/* Page Indicator */}
        <div className="certs__page-indicator">
          {current + 1} / {total}
        </div>

        {/* Nav Arrows */}
        <button className="certs__nav certs__nav--prev" onClick={() => navigate("prev")} aria-label="Previous certificate">
          <FaChevronLeft size={18} />
        </button>
        <button className="certs__nav certs__nav--next" onClick={() => navigate("next")} aria-label="Next certificate">
          <FaChevronRight size={18} />
        </button>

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
            role="button"
            tabIndex={0}
          >
            {cert.image ? (
              <img src={cert.image} alt={cert.name} />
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
            <h3 className="certs__name">{cert.name}</h3>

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
              {cert.skills.map((skill, i) => (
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
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="certs__dots">
          {certifications.map((_, i) => (
            <button
              key={i}
              className={`certs__dot ${i === current ? "certs__dot--active" : ""}`}
              onClick={() => {
                if (i !== current && !isAnimating) {
                  setIsAnimating(true);
                  setDirection(i > current ? "next" : "prev");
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
            <button className="certs__modal-close" onClick={() => setModalOpen(false)}>
              <FaTimes size={20} />
            </button>
            {cert.image ? (
              <img src={cert.image} alt={cert.name} />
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
