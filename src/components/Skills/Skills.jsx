import { useEffect, useRef } from "react";
import { usePortfolio } from "../../context/portfolioStore";
import { SKILL_ICON_MAP } from "../../data/iconRegistry";
import DynamicIcon from "../common/DynamicIcon";
import "./Skills.css";

const Skills = () => {
  const { portfolio } = usePortfolio();
  const visibleCategories = (portfolio.skills || []).filter((c) => c.visible !== false);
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

    const cards = sectionRef.current?.querySelectorAll(".reveal");
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, [visibleCategories.length]);

  return (
    <section id="skills" className="skills section" ref={sectionRef}>
      <div className="section__header reveal">
        <h2 className="section__title">My Skills</h2>
        <p className="section__subtitle">Technologies I work with</p>
      </div>

      <div className="skills__grid">
        {visibleCategories.map((category, catIdx) => {
          const visibleItems = (category.items || []).filter((item) => item.visible !== false);
          return (
            <div key={catIdx} className="skills__card glass-card reveal" style={{ animationDelay: `${catIdx * 0.1}s` }}>
              <h3 className="skills__card-title">
                <span>{category.icon}</span>
                {category.category}
              </h3>
              <div className="skills__icons">
                {visibleItems.map((item, itemIdx) => {
                  const mapped = SKILL_ICON_MAP[item.icon];
                  const iconColor = item.color || mapped?.color || "var(--accent-blue)";
                  if (!mapped && !item.customIconUrl && !item.icon) return null;
                  return (
                    <div
                      key={itemIdx}
                      className="skills__icon-wrapper tooltip-wrapper"
                      data-tooltip={item.name}
                      style={{
                        "--float-delay": `${itemIdx * 0.5}s`,
                        "--float-duration": `${3 + itemIdx * 0.4}s`,
                        "--icon-color": iconColor,
                      }}
                    >
                      <DynamicIcon
                        iconKey={item.icon}
                        customUrl={item.customIconUrl}
                        color={iconColor}
                        size={28}
                        registry="skill"
                        alt={item.name}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
