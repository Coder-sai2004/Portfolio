import { useState, useEffect, useRef } from "react";
import { usePortfolio } from "../../context/portfolioStore";
import { resolveAssetUrl } from "../../data/assetRegistry";
import { FaChevronLeft, FaChevronRight, FaTimes, FaExpand } from "react-icons/fa";
import "./Journey.css";

const Journey = () => {
  const { portfolio } = usePortfolio();
  const visibleJourney = (portfolio.journey || []).filter((m) => m.visible !== false);

  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const [modalImages, setModalImages] = useState(null);
  const [modalIndex, setModalIndex] = useState(0);
  const [imageIndices, setImageIndices] = useState({});

  // Scroll-based timeline progress
  useEffect(() => {
    const handleScroll = () => {
      const timeline = timelineRef.current;
      if (!timeline) return;

      const rect = timeline.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalHeight = rect.height;
      const scrolled = windowHeight - rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / totalHeight));

      timeline.style.setProperty("--timeline-progress", progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Reveal on scroll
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
  }, [visibleJourney.length]);

  const navigateImages = (milestoneId, dir) => {
    const milestone = visibleJourney.find((m) => m.id === milestoneId);
    if (!milestone) return;
    const totalImages = milestone.images.length;
    setImageIndices((prev) => {
      const current = prev[milestoneId] || 0;
      const next = dir === "next"
        ? (current + 1) % totalImages
        : (current - 1 + totalImages) % totalImages;
      return { ...prev, [milestoneId]: next };
    });
  };

  const openModal = (images, index) => {
    setModalImages(images);
    setModalIndex(index);
  };

  const closeModal = () => {
    setModalImages(null);
    setModalIndex(0);
  };

  useEffect(() => {
    if (!modalImages) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeModal();
      } else if (e.key === "ArrowLeft" && modalImages.length > 1) {
        setModalIndex((prev) => (prev - 1 + modalImages.length) % modalImages.length);
      } else if (e.key === "ArrowRight" && modalImages.length > 1) {
        setModalIndex((prev) => (prev + 1) % modalImages.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalImages]);

  return (
    <section id="journey" className="journey section" ref={sectionRef}>
      <div className="section__header reveal">
        <h2 className="section__title">My Journey</h2>
        <p className="section__subtitle">The story behind the developer — from 10th grade to Final Year B.Tech</p>
      </div>

      <div className="journey__timeline" ref={timelineRef}>
        <div className="journey__line">
          <div className="journey__line-fill" />
        </div>

        {visibleJourney.map((milestone, index) => {
          const validImages = (milestone.images || []).filter((img) => Boolean(img.src));
          const currentImgIndex = validImages.length ? (imageIndices[milestone.id] || 0) % validImages.length : 0;
          const activeImgSrc = resolveAssetUrl(validImages[currentImgIndex]?.src);
          const isLeft = index % 2 === 0;

          return (
            <div
              key={milestone.id}
              className={`journey__item journey__item--${isLeft ? "left" : "right"} reveal`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Timeline Dot */}
              <div className="journey__dot">
                <div className="journey__dot-inner" />
              </div>

              {/* Card */}
              <div className="journey__card glass-card">
                {/* Year & Stage */}
                <div className="journey__card-header">
                  <span className="journey__year">{milestone.year}</span>
                  <span className="journey__stage">{milestone.stage}</span>
                </div>

                <h3 className="journey__title">{milestone.title}</h3>
                <p className="journey__description">{milestone.description}</p>

                {/* Achievements */}
                {milestone.achievements.length > 0 && (
                  <div className="journey__achievements">
                    <span className="journey__sub-label">⭐ Key Achievements</span>
                    <ul className="journey__achievement-list">
                      {milestone.achievements.map((a, i) => (
                        <li key={i}>{a}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Image Carousel — only shown when milestone has actual photos */}
                {validImages.length > 0 && (
                  <div className="journey__gallery">
                    <div className="journey__gallery-viewer">
                      <div className="journey__gallery-image">
                        {activeImgSrc ? (
                          <img
                            src={activeImgSrc}
                            alt={validImages[currentImgIndex]?.caption || "Journey photo"}
                          />
                        ) : (
                          <div className="journey__gallery-placeholder">
                            <span>📷</span>
                            <span>{validImages[currentImgIndex]?.caption || "Photo"}</span>
                          </div>
                        )}
                        <button
                          className="journey__gallery-expand"
                          onClick={() => openModal(validImages, currentImgIndex)}
                          aria-label="Expand image"
                        >
                          <FaExpand size={12} />
                        </button>
                      </div>

                      {validImages.length > 1 && (
                        <>
                          <button
                            className="journey__gallery-nav journey__gallery-nav--prev"
                            onClick={() => navigateImages(milestone.id, "prev")}
                            aria-label="Previous milestone image"
                          >
                            <FaChevronLeft size={12} />
                          </button>
                          <button
                            className="journey__gallery-nav journey__gallery-nav--next"
                            onClick={() => navigateImages(milestone.id, "next")}
                            aria-label="Next milestone image"
                          >
                            <FaChevronRight size={12} />
                          </button>
                        </>
                      )}
                    </div>
                    <span className="journey__gallery-caption">
                      {validImages[currentImgIndex]?.caption}
                      {validImages.length > 1 && ` (${currentImgIndex + 1}/${validImages.length})`}
                    </span>
                  </div>
                )}

                {/* Favorite Memory */}
                {milestone.favoriteMemory && (
                  <div className="journey__memory">
                    <span>❤️</span>
                    <em>{milestone.favoriteMemory}</em>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {modalImages && (
        <div className="journey__modal" onClick={closeModal}>
          <div className="journey__modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="journey__modal-close" onClick={closeModal} aria-label="Close image modal">
              <FaTimes size={20} />
            </button>
            {modalImages[modalIndex]?.src ? (
              <img src={resolveAssetUrl(modalImages[modalIndex].src)} alt={modalImages[modalIndex].caption} />
            ) : (
              <div className="journey__modal-placeholder">
                <span>📷</span>
                <span>{modalImages[modalIndex]?.caption || "Photo"}</span>
              </div>
            )}
            <p className="journey__modal-caption">{modalImages[modalIndex]?.caption}</p>
            {modalImages.length > 1 && (
              <div className="journey__modal-nav">
                <button onClick={() => setModalIndex((prev) => (prev - 1 + modalImages.length) % modalImages.length)}>
                  <FaChevronLeft size={16} />
                </button>
                <span>{modalIndex + 1} / {modalImages.length}</span>
                <button onClick={() => setModalIndex((prev) => (prev + 1) % modalImages.length)}>
                  <FaChevronRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default Journey;
