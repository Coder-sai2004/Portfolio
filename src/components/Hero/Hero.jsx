import { useState, useEffect, useRef, useMemo } from "react";
import { usePortfolio } from "../../context/portfolioStore";
import { resolveAssetUrl } from "../../data/assetRegistry";
import {
  FaPython, FaReact, FaHtml5, FaCss3Alt, FaGitAlt, FaGithub, FaJsSquare,
  FaLinkedinIn, FaEnvelope, FaDownload
} from "react-icons/fa";
import {
  SiFlask, SiPostgresql
} from "react-icons/si";
import { BsRobot } from "react-icons/bs";
import "./Hero.css";

const orbitIcons = [
  { Icon: FaPython, name: "Python", color: "#3776AB" },
  { Icon: FaJsSquare, name: "JavaScript", color: "#F7DF1E" },
  { Icon: FaReact, name: "React", color: "#61DAFB" },
  { Icon: FaHtml5, name: "HTML5", color: "#E34F26" },
  { Icon: FaCss3Alt, name: "CSS3", color: "#1572B6" },
  { Icon: SiFlask, name: "Flask", color: "var(--text-primary)" },
  { Icon: FaGitAlt, name: "Git", color: "#F05032" },
  { Icon: FaGithub, name: "GitHub", color: "var(--text-primary)" },
  { Icon: SiPostgresql, name: "PostgreSQL", color: "#4169E1" },
  { Icon: BsRobot, name: "AI/ML", color: "#8b5cf6" },
];

const Hero = () => {
  const { portfolio } = usePortfolio();
  const { personalInfo } = portfolio;
  const roles = personalInfo.roles?.length ? personalInfo.roles : ["Developer"];
  const profileImageUrl = resolveAssetUrl(personalInfo.profileImage);
  const resumeHref = resolveAssetUrl(personalInfo.resumeUrl) || "/resume.pdf";

  const [roleIndex, setRoleIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [imgError, setImgError] = useState(false);
  const heroRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setImgError(false);
  }, [profileImageUrl]);

  // Role switcher
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % roles.length);
        setIsTransitioning(false);
      }, 400);
    }, 3000);
    return () => clearInterval(interval);
  }, [roles.length]);

  // Parallax mouse tracking
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      setMousePos({ x, y });
    };

    const el = heroRef.current;
    if (el) el.addEventListener("mousemove", handleMouseMove);
    return () => { if (el) el.removeEventListener("mousemove", handleMouseMove); };
  }, []);

  const orbitElements = useMemo(() => {
    return orbitIcons.map((item, i) => {
      const angleRad = ((360 / orbitIcons.length) * i * Math.PI) / 180;
      const orbitCos = Number(Math.cos(angleRad).toFixed(4));
      const orbitSin = Number(Math.sin(angleRad).toFixed(4));
      const floatDx = (i % 2 === 0 ? 1 : -1) * (7 + (i % 4) * 3);
      const floatDy = (i % 3 === 0 ? -1 : 1) * (9 + (i % 3) * 4);
      const duration = 4.5 + (i % 4) * 0.8;
      const delay = (i * 0.35) % 2.5;

      return (
        <div
          key={item.name}
          className="hero__orbit-icon tooltip-wrapper"
          data-tooltip={item.name}
          style={{
            "--orbit-cos": orbitCos,
            "--orbit-sin": orbitSin,
            "--float-dx": `${floatDx}px`,
            "--float-dy": `${floatDy}px`,
            "--float-duration": `${duration}s`,
            "--float-delay": `${delay}s`,
            "--icon-color": item.color,
          }}
        >
          <item.Icon size={22} color={item.color} />
        </div>
      );
    });
  }, []);

  return (
    <section id="home" className="hero" ref={heroRef}>
      {/* Background layers */}
      <div className="hero__bg">
        <div className="hero__grid" />
        <div className="hero__aurora" />
        <div className="hero__blob hero__blob--1" />
        <div className="hero__blob hero__blob--2" />
      </div>

      <div className="hero__container">
        {/* Left Column — Content */}
        <div className="hero__content">
          {/* Availability Badge */}
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            <span>{personalInfo.availabilityText || "👋 Available for Full-Time Opportunities"}</span>
          </div>

          {/* Name */}
          <h1 className="hero__name">
            {personalInfo.name}
          </h1>

          {/* Role Switcher */}
          <div className="hero__role-container">
            <span className={`hero__role ${isTransitioning ? "hero__role--exit" : "hero__role--enter"}`}>
              {roles[roleIndex % roles.length]}
            </span>
          </div>

          {/* Introduction */}
          <p className="hero__intro">{personalInfo.intro}</p>

          {/* Achievement Chips */}
          <div className="hero__chips">
            {personalInfo.achievements.map((a, i) => (
              <span key={i} className="hero__chip glass-card">
                <span>{a.icon}</span>
                <span>{a.label}</span>
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hero__cta">
            <a href={resumeHref} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <FaDownload size={14} />
              View Resume
            </a>
            <a href="#contact" className="btn-secondary" onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}>
              <FaEnvelope size={14} />
              Let's Connect
            </a>
          </div>

          {/* Social Icons */}
          <div className="hero__socials">
            <a href={personalInfo.socials.github} target="_blank" rel="noopener noreferrer" className="hero__social-icon tooltip-wrapper" data-tooltip="GitHub">
              <FaGithub size={20} />
            </a>
            <a href={personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hero__social-icon tooltip-wrapper" data-tooltip="LinkedIn">
              <FaLinkedinIn size={20} />
            </a>
            <a href={`mailto:${personalInfo.email}`} className="hero__social-icon tooltip-wrapper" data-tooltip="Email">
              <FaEnvelope size={20} />
            </a>
          </div>
        </div>

        {/* Right Column — Visual */}
        <div className="hero__visual">
          <div
            className="hero__photo-wrapper"
            style={{
              transform: `perspective(800px) rotateY(${mousePos.x * 3}deg) rotateX(${-mousePos.y * 3}deg)`,
            }}
          >
            <div className="hero__photo-ring" />
            <div className="hero__photo-glow" />
            <div className="hero__photo">
              {!imgError && profileImageUrl ? (
                <img
                  src={profileImageUrl}
                  alt={personalInfo.fullName}
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="hero__photo-placeholder">
                  {personalInfo.name.charAt(0)}
                </div>
              )}
            </div>
          </div>

          {/* Orbital Icons */}
          <div className="hero__orbit">
            {orbitElements}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hero__scroll-indicator">
        <span>Scroll Down</span>
        <div className="hero__scroll-arrow">⌄</div>
      </div>
    </section>
  );
};

export default Hero;
