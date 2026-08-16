import { useEffect, useRef } from "react";
import { skills } from "../../data/portfolioData";
import {
  FaPython, FaJava, FaJsSquare, FaReact, FaNodeJs, FaHtml5, FaCss3Alt,
  FaGitAlt, FaGithub, FaDatabase, FaBrain
} from "react-icons/fa";
import {
  SiFlask, SiExpress, SiPostgresql, SiMongodb, SiScikitlearn
} from "react-icons/si";
import { HiOutlineCodeBracket, HiOutlineCog6Tooth, HiOutlineCpuChip, HiOutlineCommandLine } from "react-icons/hi2";
import { VscVscode } from "react-icons/vsc";
import { BsRobot, BsGearWideConnected, BsLightningCharge } from "react-icons/bs";
import { TbApi, TbBinaryTree } from "react-icons/tb";
import "./Skills.css";

// Map icon keys to actual React icon components
const iconMap = {
  python: { Icon: FaPython, color: "#3776AB" },
  javascript: { Icon: FaJsSquare, color: "#F7DF1E" },
  react: { Icon: FaReact, color: "#61DAFB" },
  nodejs: { Icon: FaNodeJs, color: "#339933" },
  flask: { Icon: SiFlask, color: "#ffffff" },
  express: { Icon: SiExpress, color: "#ffffff" },
  html5: { Icon: FaHtml5, color: "#E34F26" },
  css3: { Icon: FaCss3Alt, color: "#1572B6" },
  ml: { Icon: BsRobot, color: "#8b5cf6" },
  sklearn: { Icon: SiScikitlearn, color: "#F7931E" },
  gemini: { Icon: HiOutlineCpuChip, color: "#4285F4" },
  tfidf: { Icon: HiOutlineCommandLine, color: "#06b6d4" },
  nlp: { Icon: FaBrain, color: "#a855f7" },
  postgresql: { Icon: SiPostgresql, color: "#4169E1" },
  sqlalchemy: { Icon: FaDatabase, color: "#d97706" },
  mongodb: { Icon: SiMongodb, color: "#47A248" },
  mongodbatlas: { Icon: SiMongodb, color: "#13aa52" },
  sql: { Icon: FaDatabase, color: "#00758F" },
  git: { Icon: FaGitAlt, color: "#F05032" },
  github: { Icon: FaGithub, color: "#ffffff" },
  vscode: { Icon: VscVscode, color: "#007ACC" },
  api: { Icon: TbApi, color: "#06b6d4" },
  dsa: { Icon: TbBinaryTree, color: "#22c55e" },
  oop: { Icon: BsGearWideConnected, color: "#f59e0b" },
  dbms: { Icon: FaDatabase, color: "#3b82f6" },
  os: { Icon: HiOutlineCommandLine, color: "#10b981" },
  networks: { Icon: HiOutlineCog6Tooth, color: "#8b5cf6" },
};

const Skills = () => {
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
  }, []);

  return (
    <section id="skills" className="skills section" ref={sectionRef}>
      <div className="section__header reveal">
        <h2 className="section__title">My Skills</h2>
        <p className="section__subtitle">Technologies I work with</p>
      </div>

      <div className="skills__grid">
        {skills.map((category, catIdx) => (
          <div key={catIdx} className="skills__card glass-card reveal" style={{ animationDelay: `${catIdx * 0.1}s` }}>
            <h3 className="skills__card-title">
              <span>{category.icon}</span>
              {category.category}
            </h3>
            <div className="skills__icons">
              {category.items.map((item, itemIdx) => {
                const mapped = iconMap[item.icon];
                if (!mapped) return null;
                const { Icon, color } = mapped;
                return (
                  <div
                    key={itemIdx}
                    className="skills__icon-wrapper tooltip-wrapper"
                    data-tooltip={item.name}
                    style={{
                      "--float-delay": `${itemIdx * 0.5}s`,
                      "--float-duration": `${3 + itemIdx * 0.4}s`,
                      "--icon-color": color,
                    }}
                  >
                    <Icon size={28} color={color} />
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
