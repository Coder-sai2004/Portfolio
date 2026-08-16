import { useState, useEffect, useRef } from "react";
import { projects } from "../../data/portfolioData";
import { FaGithub, FaExternalLinkAlt, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./Projects.css";

const Projects = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState("next");
  const [isAnimating, setIsAnimating] = useState(false);
  const sectionRef = useRef(null);

  const total = projects.length;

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

  const goToProject = (index) => {
    if (isAnimating || index === current) return;
    setIsAnimating(true);
    setDirection(index > current ? "next" : "prev");
    setTimeout(() => {
      setCurrent(index);
      setIsAnimating(false);
    }, 400);
  };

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
  }, []);

  const project = projects[current];

  return (
    <section id="projects" className="projects section" ref={sectionRef}>
      <div className="section__header reveal">
        <h2 className="section__title">Projects</h2>
        <p className="section__subtitle">
          A selection of projects that showcase my skills in Full Stack Development, AI, and Problem Solving.
        </p>
      </div>

      <div className="projects__showcase reveal">
        {/* Progress */}
        <div className="projects__progress">
          <span className="projects__counter">
            {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <div className="projects__dots">
            {projects.map((_, i) => (
              <button
                key={i}
                className={`projects__dot ${i === current ? "projects__dot--active" : ""}`}
                onClick={() => goToProject(i)}
                aria-label={`Go to project ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Navigation Arrows */}
        <button className="projects__nav projects__nav--prev" onClick={() => navigate("prev")} aria-label="Previous project">
          <FaChevronLeft size={18} />
        </button>
        <button className="projects__nav projects__nav--next" onClick={() => navigate("next")} aria-label="Next project">
          <FaChevronRight size={18} />
        </button>

        {/* Project Card */}
        <div className={`projects__card glass-card ${isAnimating ? `projects__card--exit-${direction}` : "projects__card--enter"}`}>
          {/* Featured Badge */}
          {project.featured && (
            <span className="projects__featured-badge">⭐ Featured Project</span>
          )}

          {/* Screenshot */}
          <div className="projects__image">
            {project.image ? (
              <img src={project.image} alt={project.title} />
            ) : (
              <div className="projects__image-placeholder">
                <span>📁</span>
                <span>{project.title}</span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="projects__content">
            <span className="projects__category">{project.category}</span>
            <h3 className="projects__title">{project.title}</h3>
            <p className="projects__description">{project.description}</p>

            {/* Tech Stack */}
            <div className="projects__tech-stack">
              {project.techStack.map((tech, i) => (
                <span key={i} className="projects__tech-chip">{tech}</span>
              ))}
            </div>

            {/* Highlights */}
            <ul className="projects__highlights">
              {project.highlights.map((h, i) => (
                <li key={i} className="projects__highlight">
                  <span className="projects__highlight-check">✔</span>
                  {h}
                </li>
              ))}
            </ul>

            {/* Footer Row */}
            <div className="projects__footer">
              <span className="projects__year-badge">Built in {project.year}</span>
              <div className="projects__actions">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <FaGithub size={16} />
                  GitHub
                </a>
                {project.liveDemo && project.liveDemo !== "#" && (
                  <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                    <FaExternalLinkAlt size={14} />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
