import { useState, useEffect, useRef, useCallback } from "react";
import { codingPlatforms } from "../../data/portfolioData";
import { FaChevronLeft, FaChevronRight, FaExternalLinkAlt, FaCode, FaLinkedinIn } from "react-icons/fa";
import {
  SiLeetcode, SiGeeksforgeeks, SiCodechef, SiHackerrank, SiGithub
} from "react-icons/si";
import "./Coding.css";

const platformIcons = {
  leetcode: SiLeetcode,
  codechef: SiCodechef,
  gfg: SiGeeksforgeeks,
  hackerrank: SiHackerrank,
  codolio: FaCode,
  github: SiGithub,
  linkedin: FaLinkedinIn,
};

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
  const [activeIndex, setActiveIndex] = useState(0);
  const [shouldCount, setShouldCount] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef(null);
  const autoSlideRef = useRef(null);

  const total = codingPlatforms.length;

  const navigate = useCallback((dir) => {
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
  }, []);

  // Auto-slide
  useEffect(() => {
    if (isPaused) return;

    autoSlideRef.current = setInterval(() => {
      navigate("next");
    }, 4000);

    return () => clearInterval(autoSlideRef.current);
  }, [isPaused, navigate]);

  const getCardClass = (index) => {
    if (index === activeIndex) return "coding__card--active";
    
    const diff = (index - activeIndex + total) % total;
    if (diff === 1 || (diff === total - 1 && total <= 3)) return "coding__card--next";
    if (diff === total - 1 || (diff === 1 && total <= 3)) return "coding__card--prev";
    
    return "coding__card--hidden";
  };

  const activePlatform = codingPlatforms[activeIndex];
  const PlatformIcon = platformIcons[activePlatform.id];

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
        <button className="coding__nav coding__nav--prev" onClick={() => navigate("prev")} aria-label="Previous platform">
          <FaChevronLeft size={18} />
        </button>
        <button className="coding__nav coding__nav--next" onClick={() => navigate("next")} aria-label="Next platform">
          <FaChevronRight size={18} />
        </button>

        {/* 3D Cards */}
        <div className="coding__cards">
          {codingPlatforms.map((platform, index) => {
            const Icon = platformIcons[platform.id];
            const cardClass = getCardClass(index);

            return (
              <div
                key={platform.id}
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
                      {platform.stats.problemsSolved > 0 && (
                        <StatCounter value={platform.stats.problemsSolved} label="Problems Solved" shouldCount={shouldCount} />
                      )}
                      {platform.stats.contestRating > 0 && (
                        <StatCounter value={platform.stats.contestRating} label="Contest Rating" shouldCount={shouldCount} />
                      )}
                      {platform.stats.contestCount > 0 && (
                        <StatCounter value={platform.stats.contestCount} label="Contests" shouldCount={shouldCount} />
                      )}
                      {platform.stats.repos > 0 && (
                        <StatCounter value={platform.stats.repos} label="Repositories" shouldCount={shouldCount} />
                      )}
                      {platform.stats.contributions > 0 && (
                        <StatCounter value={platform.stats.contributions} label="Contributions" shouldCount={shouldCount} />
                      )}
                      {platform.stats.highestRank && (
                        <div className="coding__stat">
                          <span className="coding__stat-value">{platform.stats.highestRank}</span>
                          <span className="coding__stat-label">Highest Rank</span>
                        </div>
                      )}
                    </div>

                    {/* Achievements */}
                    <div className="coding__achievements">
                      {platform.achievements.map((a, i) => (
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
          {codingPlatforms.map((_, i) => (
            <button
              key={i}
              className={`coding__dot ${i === activeIndex ? "coding__dot--active" : ""}`}
              style={i === activeIndex ? { background: codingPlatforms[activeIndex].color } : {}}
              onClick={() => {
                setActiveIndex(i);
                setShouldCount(true);
              }}
              aria-label={`Go to ${codingPlatforms[i].name}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Coding;
