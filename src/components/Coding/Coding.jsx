import { useState, useEffect, useRef, useCallback } from "react";
import { usePortfolio } from "../../context/portfolioStore";
import { PLATFORM_ICON_MAP } from "../../data/iconRegistry";
import { FaChevronLeft, FaChevronRight, FaExternalLinkAlt } from "react-icons/fa";
import "./Coding.css";

// Count-up hook
const useCountUp = (target, duration = 1500, shouldStart = false) => {
  const [value, setValue] = useState(0);
  const frameRef = useRef(null);

  useEffect(() => {
    if (!shouldStart || target === 0) {
      setValue(target);
      return;
    }

    let startTime = null;
    setValue(0);

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setValue(Math.floor(eased * target));

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, [target, duration, shouldStart]);

  return value;
};

const StatCounter = ({ value, label, shouldCount }) => {
  const count = useCountUp(value, 1500, shouldCount);
  if (!value) return null;

  return (
    <div className="coding__stat">
      <span className="coding__stat-value">{typeof value === 'number' ? count : value}</span>
      <span className="coding__stat-label">{label}</span>
    </div>
  );
};

const Coding = () => {
  const { portfolio } = usePortfolio();
  const visiblePlatforms = (portfolio.codingPlatforms || []).filter((p) => p.visible !== false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [shouldCount, setShouldCount] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef(null);
  const autoSlideRef = useRef(null);

  const total = visiblePlatforms.length;
  const safeActiveIndex = total > 0 ? activeIndex % total : 0;

  useEffect(() => {
    if (total > 0 && activeIndex >= total) {
      setActiveIndex(0);
    }
  }, [activeIndex, total]);

  const navigate = useCallback((dir) => {
    if (total <= 1) return;
    setActiveIndex((prev) =>
      dir === "next" ? (prev + 1) % total : (prev - 1 + total) % total
    );
    setShouldCount(true);
  }, [total]);

  // Intersection observer for reveal + count-up trigger
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            setShouldCount(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    const items = sectionRef.current?.querySelectorAll(".reveal");
    items?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, [total]);

  // Auto-slide
  useEffect(() => {
    if (isPaused || total <= 1) return;

    autoSlideRef.current = setInterval(() => {
      navigate("next");
    }, 4000);

    return () => clearInterval(autoSlideRef.current);
  }, [isPaused, navigate, total]);

  const getCardClass = (index) => {
    if (index === safeActiveIndex) return "coding__card--active";
    
    const diff = (index - safeActiveIndex + total) % total;
    if (diff === 1 || (diff === total - 1 && total <= 3)) return "coding__card--next";
    if (diff === total - 1 || (diff === 1 && total <= 3)) return "coding__card--prev";
    
    return "coding__card--hidden";
  };

  if (total === 0) return null;

  return (
    <section id="coding" className="coding section" ref={sectionRef}>
      <div className="section__header reveal">
        <h2 className="section__title">Coding Profiles</h2>
        <p className="section__subtitle">My competitive programming journey across platforms</p>
      </div>

      <div
        className="coding__carousel reveal"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Nav Arrows */}
        {total > 1 && (
          <>
            <button className="coding__nav coding__nav--prev" onClick={() => navigate("prev")} aria-label="Previous platform">
              <FaChevronLeft size={18} />
            </button>
            <button className="coding__nav coding__nav--next" onClick={() => navigate("next")} aria-label="Next platform">
              <FaChevronRight size={18} />
            </button>
          </>
        )}

        {/* 3D Cards */}
        <div className="coding__cards">
          {visiblePlatforms.map((platform, index) => {
            const Icon = PLATFORM_ICON_MAP[platform.logo || platform.id] || PLATFORM_ICON_MAP.code;
            const cardClass = getCardClass(index);

            return (
              <div
                key={platform.id || index}
                className={`coding__card glass-card ${cardClass}`}
                style={{ "--platform-color": platform.color }}
                onClick={() => {
                  if (cardClass !== "coding__card--active") {
                    setActiveIndex(index);
                    setShouldCount(true);
                  }
                }}
              >
                {/* Platform Header */}
                <div className="coding__platform-header">
                  {Icon && <Icon size={36} color={platform.color} />}
                  <h3 className="coding__platform-name" style={{ color: platform.color }}>
                    {platform.name}
                  </h3>
                </div>

                {/* Stats */}
                {cardClass === "coding__card--active" && (
                  <>
                    <div className="coding__stats">
                      {platform.stats?.problemsSolved > 0 && (
                        <StatCounter value={platform.stats.problemsSolved} label="Problems Solved" shouldCount={shouldCount} />
                      )}
                      {platform.stats?.contestRating > 0 && (
                        <StatCounter value={platform.stats.contestRating} label="Contest Rating" shouldCount={shouldCount} />
                      )}
                      {platform.stats?.contestCount > 0 && (
                        <StatCounter value={platform.stats.contestCount} label="Contests" shouldCount={shouldCount} />
                      )}
                      {platform.stats?.repos > 0 && (
                        <StatCounter value={platform.stats.repos} label="Repositories" shouldCount={shouldCount} />
                      )}
                      {platform.stats?.contributions > 0 && (
                        <StatCounter value={platform.stats.contributions} label="Contributions" shouldCount={shouldCount} />
                      )}
                      {platform.stats?.highestRank && (
                        <div className="coding__stat">
                          <span className="coding__stat-value">{platform.stats.highestRank}</span>
                          <span className="coding__stat-label">Highest Rank</span>
                        </div>
                      )}
                    </div>

                    {/* Achievements */}
                    <div className="coding__achievements">
                      {(platform.achievements || []).map((a, i) => (
                        <span
                          key={i}
                          className="coding__achievement"
                          style={{ animationDelay: `${i * 0.15}s` }}
                        >
                          <span>{a.icon}</span>
                          <span>{a.label}</span>
                        </span>
                      ))}
                    </div>

                    {/* View Profile */}
                    <a
                      href={platform.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="coding__profile-link"
                      style={{ color: platform.color }}
                    >
                      View Profile <FaExternalLinkAlt size={12} />
                    </a>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Dots */}
        <div className="coding__dots">
          {visiblePlatforms.map((platform, i) => (
            <button
              key={platform.id || i}
              className={`coding__dot ${i === safeActiveIndex ? "coding__dot--active" : ""}`}
              style={i === safeActiveIndex ? { background: visiblePlatforms[safeActiveIndex].color } : {}}
              onClick={() => {
                setActiveIndex(i);
                setShouldCount(true);
              }}
              aria-label={`Go to ${platform.name}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Coding;
