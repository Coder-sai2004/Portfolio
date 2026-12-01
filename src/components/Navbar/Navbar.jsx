import { useState, useEffect, useCallback } from "react";
import { navLinks } from "./navbarData";
import { usePortfolio } from "../../context/portfolioStore";
import { resolveAssetUrl } from "../../data/assetRegistry";
import { HiOutlineSun, HiOutlineMoon } from "react-icons/hi2";
import { HiOutlineDocumentText, HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import "./Navbar.css";

const Navbar = ({ theme, toggleTheme, colorTheme = "violet", setColorTheme }) => {
  const { portfolio } = usePortfolio();
  const { personalInfo } = portfolio;
  const resumeHref = resolveAssetUrl(personalInfo.resumeUrl) || "/resume.pdf";
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Detect scroll for shadow
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection Observer for active section
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.id);
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Smooth scroll handler
  const handleNavClick = useCallback(
    (e, href) => {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
      setMobileOpen(false);
    },
    []
  );

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__container">
        {/* Logo */}
        <a href="#home" className="navbar__logo" onClick={(e) => handleNavClick(e, "#home")}>
          <span className="navbar__logo-text">
            <span className="navbar__logo-accent">{personalInfo.name}</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <ul className="navbar__links">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className={`navbar__link ${activeSection === link.id ? "navbar__link--active" : ""}`}
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Side Actions */}
        <div className="navbar__actions">
          <button
            className="navbar__theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <HiOutlineSun size={20} /> : <HiOutlineMoon size={20} />}
          </button>

          <a
            href={resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar__resume-btn"
          >
            <HiOutlineDocumentText size={18} />
            <span>Resume</span>
          </a>

          {/* Theme Color Switcher — 3 small circular buttons representing theme colors: violet, blue, green */}
          <div className="navbar__color-switcher" role="group" aria-label="Theme color switcher">
            <button
              type="button"
              className={`navbar__color-btn navbar__color-btn--violet ${colorTheme === "violet" ? "navbar__color-btn--active" : ""}`}
              onClick={() => setColorTheme?.("violet")}
              aria-label="Violet Theme"
              title="Violet Theme"
            />
            <button
              type="button"
              className={`navbar__color-btn navbar__color-btn--blue ${colorTheme === "blue" ? "navbar__color-btn--active" : ""}`}
              onClick={() => setColorTheme?.("blue")}
              aria-label="Blue Theme"
              title="Blue Theme"
            />
            <button
              type="button"
              className={`navbar__color-btn navbar__color-btn--green ${colorTheme === "green" ? "navbar__color-btn--active" : ""}`}
              onClick={() => setColorTheme?.("green")}
              aria-label="Green Theme"
              title="Green Theme"
            />
          </div>

          {/* Mobile Hamburger */}
          <button
            className="navbar__hamburger"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <HiOutlineX size={24} /> : <HiOutlineMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`navbar__mobile ${mobileOpen ? "navbar__mobile--open" : ""}`}>
        <ul className="navbar__mobile-links">
          {navLinks.map((link, i) => (
            <li key={link.id} style={{ animationDelay: `${i * 0.05}s` }}>
              <a
                href={link.href}
                className={`navbar__mobile-link ${activeSection === link.id ? "navbar__mobile-link--active" : ""}`}
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="navbar__mobile-actions">
          <button className="navbar__theme-toggle" onClick={toggleTheme}>
            {theme === "dark" ? <HiOutlineSun size={22} /> : <HiOutlineMoon size={22} />}
            <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
          </button>

          {/* Mobile Theme Color Switcher */}
          <div className="navbar__color-switcher navbar__color-switcher--mobile" role="group" aria-label="Theme color switcher">
            <button
              type="button"
              className={`navbar__color-btn navbar__color-btn--violet ${colorTheme === "violet" ? "navbar__color-btn--active" : ""}`}
              onClick={() => { setColorTheme?.("violet"); setMobileOpen(false); }}
              aria-label="Violet Theme"
              title="Violet Theme"
            />
            <button
              type="button"
              className={`navbar__color-btn navbar__color-btn--blue ${colorTheme === "blue" ? "navbar__color-btn--active" : ""}`}
              onClick={() => { setColorTheme?.("blue"); setMobileOpen(false); }}
              aria-label="Blue Theme"
              title="Blue Theme"
            />
            <button
              type="button"
              className={`navbar__color-btn navbar__color-btn--green ${colorTheme === "green" ? "navbar__color-btn--active" : ""}`}
              onClick={() => { setColorTheme?.("green"); setMobileOpen(false); }}
              aria-label="Green Theme"
              title="Green Theme"
            />
          </div>

          <a
            href={resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <HiOutlineDocumentText size={18} />
            Resume
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
