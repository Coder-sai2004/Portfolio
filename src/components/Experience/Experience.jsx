import { useEffect, useRef } from "react";
import { experience } from "../../data/portfolioData";
import { HiOutlineMapPin, HiOutlineClock, HiOutlineDocumentCheck } from "react-icons/hi2";
import "./Experience.css";

const Experience = () => {
  const sectionRef = useRef(null);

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

  return (
    <section id="experience" className="experience section" ref={sectionRef}>
      <div className="section__header reveal">
        <span className="experience__label">EXPERIENCE</span>
        <h2 className="section__title">Work Experience</h2>
        <p className="section__subtitle">My professional journey in the tech industry</p>
      </div>

      <div className="experience__timeline">
        <div className="experience__line" />
        
        {experience.map((exp, index) => (
          <div key={exp.id} className="experience__item reveal" style={{ animationDelay: `${index * 0.15}s` }}>
            <div className="experience__dot">
              <div className="experience__dot-inner" />
            </div>

            <div className="experience__card glass-card">
              {/* Header */}
              <div className="experience__card-header">
                <h3 className="experience__role">{exp.role}</h3>
                <div className="experience__meta">
                  <span className="experience__company">{exp.company}</span>
                  <span className="experience__location">
                    <HiOutlineMapPin size={14} />
                    {exp.location}
                  </span>
                </div>
                <span className="experience__duration-badge">
                  <HiOutlineClock size={14} />
                  {exp.duration} · {exp.durationBadge}
                </span>
              </div>

              {/* Tech Stack */}
              <div className="experience__tech-stack">
                {exp.techStack.map((tech, i) => (
                  <span key={i} className="experience__tech-chip">{tech}</span>
                ))}
              </div>

              {/* Achievements */}
              <ul className="experience__achievements">
                {exp.achievements.map((achievement, i) => (
                  <li key={i} className="experience__achievement">
                    <span className="experience__check">✔</span>
                    {achievement}
                  </li>
                ))}
              </ul>

              {/* Metrics */}
              <div className="experience__metrics">
                {exp.metrics.map((metric, i) => (
                  <div key={i} className="experience__metric">
                    <span className="experience__metric-value">{metric.value}</span>
                    <span className="experience__metric-label">{metric.label}</span>
                  </div>
                ))}
              </div>

              {/* Certificate Button */}
              {exp.certificateUrl && exp.certificateUrl !== "#" && (
                <a href={exp.certificateUrl} target="_blank" rel="noopener noreferrer" className="experience__cert-btn">
                  <HiOutlineDocumentCheck size={16} />
                  View Certificate
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
