import { useState, useEffect, useRef } from "react";
import { usePortfolio } from "../../context/portfolioStore";
import { resolveAssetUrl } from "../../data/assetRegistry";
import emailjs from "@emailjs/browser";
import {
  FaGithub, FaLinkedinIn, FaEnvelope, FaMapMarkerAlt, FaFileAlt,
  FaPaperPlane
} from "react-icons/fa";
import {
  SiLeetcode, SiGeeksforgeeks, SiCodechef
} from "react-icons/si";
import { HiOutlineCheckCircle } from "react-icons/hi2";
import "./Contact.css";

const Contact = () => {
  const { portfolio } = usePortfolio();
  const { contactInfo, personalInfo } = portfolio;
  const resumeHref = resolveAssetUrl(personalInfo.resumeUrl) || "/resume.pdf";
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle, sending, success, error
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

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_cr5b5fe",
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_9ae8tho",
        e.target,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "86yP0-wOUmLIwVStF"
      );
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      console.error("EmailJS send failed:", error);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  const socialLinks = [
    { icon: FaGithub, label: "GitHub", url: personalInfo.socials.github },
    { icon: FaLinkedinIn, label: "LinkedIn", url: personalInfo.socials.linkedin },
    { icon: SiLeetcode, label: "LeetCode", url: personalInfo.socials.leetcode },
    { icon: SiCodechef, label: "CodeChef", url: personalInfo.socials.codechef },
    { icon: SiGeeksforgeeks, label: "GeeksforGeeks", url: personalInfo.socials.gfg },
    { icon: FaFileAlt, label: "Resume", url: resumeHref },
  ];

  return (
    <section id="contact" className="contact section" ref={sectionRef}>
      <div className="section__header reveal">
        <h2 className="section__title">Let's Connect</h2>
        <p className="section__subtitle">{contactInfo.description}</p>
        <div className="contact__availability-badge">
          <span className="contact__availability-dot" />
          🟢 Available for: {contactInfo.availability.join(" / ")}
        </div>
      </div>

      <div className="contact__grid">
        {/* Left Column — Info & Socials */}
        <div className="contact__info reveal reveal--from-left">
          <div className="contact__info-card glass-card">
            <FaEnvelope size={20} className="contact__info-icon" />
            <div>
              <span className="contact__info-label">Email</span>
              <a href={`mailto:${contactInfo.email}`} className="contact__info-value">
                {contactInfo.email}
              </a>
            </div>
          </div>

          <div className="contact__info-card glass-card">
            <FaMapMarkerAlt size={20} className="contact__info-icon" />
            <div>
              <span className="contact__info-label">Location</span>
              <span className="contact__info-value">{contactInfo.location}</span>
            </div>
          </div>

          <div className="contact__info-card glass-card">
            <FaLinkedinIn size={20} className="contact__info-icon" />
            <div>
              <span className="contact__info-label">LinkedIn</span>
              <a href={personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer" className="contact__info-value">
                Connect on LinkedIn
              </a>
            </div>
          </div>

          <div className="contact__info-card glass-card">
            <FaGithub size={20} className="contact__info-icon" />
            <div>
              <span className="contact__info-label">GitHub</span>
              <a href={personalInfo.socials.github} target="_blank" rel="noopener noreferrer" className="contact__info-value">
                View GitHub Profile
              </a>
            </div>
          </div>

          {/* Floating illustration */}
          <div className="contact__illustration">
            <FaPaperPlane size={60} />
          </div>
        </div>

        {/* Right Column — Form */}
        <div className="contact__form-wrapper glass-card reveal reveal--from-right">
          {status === "success" ? (
            <div className="contact__success">
              <HiOutlineCheckCircle size={60} className="contact__success-icon" />
              <h3>Message Sent Successfully!</h3>
              <p>Thanks for reaching out. I'll get back to you soon.</p>
            </div>
          ) : (
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="contact__field">
                <label htmlFor="contact-name">Name</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="contact__field">
                <label htmlFor="contact-email">Email</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div className="contact__field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your message..."
                  rows={5}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn-primary contact__submit"
                disabled={status === "sending"}
              >
                {status === "sending" ? (
                  <>
                    <span className="contact__spinner" />
                    Sending...
                  </>
                ) : (
                  <>
                    <FaPaperPlane size={14} />
                    Send Message
                  </>
                )}
              </button>

              {status === "error" && (
                <p className="contact__error">Something went wrong. Please try again.</p>
              )}
            </form>
          )}
        </div>
      </div>

      {/* Bottom Social Icons */}
      <div className="contact__socials reveal">
        {socialLinks.map(({ icon: Icon, label, url }, i) => (
          <a
            key={i}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="contact__social-icon tooltip-wrapper"
            data-tooltip={label}
          >
            <Icon size={20} />
          </a>
        ))}
      </div>
    </section>
  );
};

export default Contact;
