import { useState, useEffect, useCallback } from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Projects from "./components/Projects/Projects";
import Coding from "./components/Coding/Coding";
import Journey from "./components/Journey/Journey";
import Certifications from "./components/Certifications/Certifications";
import Contact from "./components/Contact/Contact";
import SnowBackground from "./components/SnowBackground/SnowBackground";

const App = () => {
  // Theme state — persisted in localStorage
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("portfolio-theme") || "dark";
    } catch {
      return "dark";
    }
  });

  // Color theme state — persisted in localStorage (violet, blue, green)
  const [colorTheme, setColorTheme] = useState(() => {
    try {
      return localStorage.getItem("portfolio-color-scheme") || "violet";
    } catch {
      return "violet";
    }
  });

  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });

  // Apply light/dark theme
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {}
  }, [theme]);

  // Apply color scheme theme (violet, blue, green)
  useEffect(() => {
    document.documentElement.setAttribute("data-color-scheme", colorTheme);
    try {
      localStorage.setItem("portfolio-color-scheme", colorTheme);
    } catch {}
  }, [colorTheme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  // Mouse glow tracking
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Active section IntersectionObserver for Active Section Glow requirement
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-active", "true");
          } else {
            entry.target.removeAttribute("data-active");
          }
        });
      },
      { rootMargin: "-25% 0px -35% 0px", threshold: 0.1 }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((sec) => observer.observe(sec));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Background Glow Blobs */}
      <div className="bg-glow">
        <div className="bg-glow__blob bg-glow__blob--1" />
        <div className="bg-glow__blob bg-glow__blob--2" />
        <div className="bg-glow__blob bg-glow__blob--3" />
      </div>

      {/* Snow Particle Background matching reference image */}
      <SnowBackground theme={theme} />

      {/* Light Mode Dot Pattern */}
      <div className="dot-pattern" />

      {/* Mouse Glow */}
      <div
        className="mouse-glow"
        style={{ left: mousePos.x, top: mousePos.y }}
      />

      {/* Main Content */}
      <div className="main-content">
        <Navbar
          theme={theme}
          toggleTheme={toggleTheme}
          colorTheme={colorTheme}
          setColorTheme={setColorTheme}
        />
        <Hero />
        <div className="gradient-divider" />
        <About />
        <div className="gradient-divider" />
        <Skills />
        <div className="gradient-divider" />
        <Experience />
        <div className="gradient-divider" />
        <Projects />
        <div className="gradient-divider" />
        <Coding />
        <div className="gradient-divider" />
        <Journey />
        <div className="gradient-divider" />
        <Certifications />
        <div className="gradient-divider" />
        <Contact />
      </div>
    </>
  );
};

export default App;
