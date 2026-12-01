import { useEffect, useRef } from "react";
import { usePortfolio } from "../../context/portfolioStore";
import { HiOutlineRocketLaunch, HiOutlineAcademicCap } from "react-icons/hi2";
import { FaHandshake } from "react-icons/fa";
import "./About.css";

const About = () => {
  const { portfolio } = usePortfolio();
  const { aboutData } = portfolio;
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = sectionRef.current?.querySelectorAll(".reveal");
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="about section" ref={sectionRef}>
      <div className="section__header reveal">
        <h2 className="section__title">About Me</h2>
        <p className="section__subtitle">{aboutData.role}</p>
      </div>

      <div className="about__grid">
        {/* Introduction Card — Full Width */}
        <div className="about__card about__card--intro glass-card reveal">
          <div className="about__card-icon">👋</div>
          <div className="about__card-content">
            <h3 className="about__card-title">Who I Am — {aboutData.whoIAm}</h3>
            <p className="about__card-text">{aboutData.introduction}</p>
          </div>
        </div>

        {/* Two Side-by-Side Cards */}
        <div className="about__card about__card--half glass-card reveal">
          <div className="about__card-icon-wrapper">
            <HiOutlineRocketLaunch size={28} className="about__icon" />
          </div>
          <h3 className="about__card-title">🚀 Experience Journey</h3>
          <ul className="about__list">
            {aboutData.passions.map((item, i) => (
              <li key={i} className="about__list-item">
                <span className="about__list-dot" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="about__card about__card--half glass-card reveal">
          <div className="about__card-icon-wrapper">
            <HiOutlineAcademicCap size={28} className="about__icon" />
          </div>
          <h3 className="about__card-title">🎯 Current Focus</h3>
          <ul className="about__list">
            {aboutData.currentFocus.map((item, i) => (
              <li key={i} className="about__list-item">
                <span className="about__list-dot" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Open to Opportunities — Full Width */}
        <div className="about__card about__card--open glass-card reveal">
          <div className="about__open-header">
            <FaHandshake size={24} className="about__icon" />
            <h3 className="about__card-title">🤝 Open to Opportunities</h3>
            <span className="about__status-badge">
              <span className="about__status-dot" />
              Available
            </span>
          </div>
          <p className="about__card-text">{aboutData.openTo}</p>
        </div>
      </div>
    </section>
  );
};

export default About;
