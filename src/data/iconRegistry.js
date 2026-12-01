import {
  FaPython, FaJava, FaJsSquare, FaReact, FaNodeJs, FaHtml5, FaCss3Alt,
  FaGitAlt, FaGithub, FaDatabase, FaBrain, FaAws, FaDocker, FaLinux,
  FaAward, FaCertificate, FaGraduationCap, FaMicrosoft, FaGoogle,
  FaCode, FaLinkedinIn
} from "react-icons/fa";
import {
  SiFlask, SiExpress, SiPostgresql, SiMongodb, SiScikitlearn,
  SiTypescript, SiNextdotjs, SiTailwindcss, SiFastapi, SiTensorflow,
  SiPytorch, SiFirebase, SiCplusplus, SiGooglecloud, SiUdemy,
  SiCoursera, SiRedux, SiGraphql, SiRedis, SiKubernetes,
  SiVercel, SiNetlify, SiHuggingface,
  SiLeetcode, SiGeeksforgeeks, SiCodechef, SiHackerrank
} from "react-icons/si";
import {
  HiOutlineCog6Tooth, HiOutlineCpuChip, HiOutlineCommandLine
} from "react-icons/hi2";
import { VscVscode } from "react-icons/vsc";
import { BsRobot, BsGearWideConnected } from "react-icons/bs";
import { TbApi, TbBinaryTree } from "react-icons/tb";

export const SKILL_ICON_LIST = [
  { key: "python", label: "Python", Icon: FaPython, color: "#3776AB" },
  { key: "javascript", label: "JavaScript", Icon: FaJsSquare, color: "#F7DF1E" },
  { key: "typescript", label: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { key: "java", label: "Java", Icon: FaJava, color: "#ED8B00" },
  { key: "cplusplus", label: "C++", Icon: SiCplusplus, color: "#00599C" },
  { key: "react", label: "React", Icon: FaReact, color: "#61DAFB" },
  { key: "nextjs", label: "Next.js", Icon: SiNextdotjs, color: "var(--text-primary)" },
  { key: "redux", label: "Redux", Icon: SiRedux, color: "#764ABC" },
  { key: "tailwind", label: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
  { key: "nodejs", label: "Node.js", Icon: FaNodeJs, color: "#339933" },
  { key: "express", label: "Express.js", Icon: SiExpress, color: "var(--text-primary)" },
  { key: "flask", label: "Flask", Icon: SiFlask, color: "var(--text-primary)" },
  { key: "fastapi", label: "FastAPI", Icon: SiFastapi, color: "#009688" },
  { key: "html5", label: "HTML5", Icon: FaHtml5, color: "#E34F26" },
  { key: "css3", label: "CSS3", Icon: FaCss3Alt, color: "#1572B6" },
  { key: "graphql", label: "GraphQL", Icon: SiGraphql, color: "#E10098" },
  { key: "ml", label: "Machine Learning", Icon: BsRobot, color: "#8b5cf6" },
  { key: "sklearn", label: "Scikit-learn", Icon: SiScikitlearn, color: "#F7931E" },
  { key: "tensorflow", label: "TensorFlow", Icon: SiTensorflow, color: "#FF6F00" },
  { key: "pytorch", label: "PyTorch", Icon: SiPytorch, color: "#EE4C2C" },
  { key: "huggingface", label: "Hugging Face", Icon: SiHuggingface, color: "#FFD21E" },
  { key: "gemini", label: "Gemini / AI Chip", Icon: HiOutlineCpuChip, color: "#4285F4" },
  { key: "tfidf", label: "TF-IDF / CLI", Icon: HiOutlineCommandLine, color: "#06b6d4" },
  { key: "nlp", label: "NLP / Brain", Icon: FaBrain, color: "#a855f7" },
  { key: "postgresql", label: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
  { key: "sqlalchemy", label: "SQLAlchemy", Icon: FaDatabase, color: "#d97706" },
  { key: "mongodb", label: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  { key: "mongodbatlas", label: "MongoDB Atlas", Icon: SiMongodb, color: "#13aa52" },
  { key: "redis", label: "Redis", Icon: SiRedis, color: "#DC382D" },
  { key: "firebase", label: "Firebase", Icon: SiFirebase, color: "#FFCA28" },
  { key: "sql", label: "SQL / Database", Icon: FaDatabase, color: "#00758F" },
  { key: "api", label: "REST API", Icon: TbApi, color: "#06b6d4" },
  { key: "git", label: "Git", Icon: FaGitAlt, color: "#F05032" },
  { key: "github", label: "GitHub", Icon: FaGithub, color: "var(--text-primary)" },
  { key: "vscode", label: "VS Code", Icon: VscVscode, color: "#007ACC" },
  { key: "docker", label: "Docker", Icon: FaDocker, color: "#2496ED" },
  { key: "kubernetes", label: "Kubernetes", Icon: SiKubernetes, color: "#326CE5" },
  { key: "aws", label: "AWS", Icon: FaAws, color: "#FF9900" },
  { key: "gcp", label: "Google Cloud", Icon: SiGooglecloud, color: "#4285F4" },
  { key: "vercel", label: "Vercel", Icon: SiVercel, color: "var(--text-primary)" },
  { key: "netlify", label: "Netlify", Icon: SiNetlify, color: "#00C7B7" },
  { key: "linux", label: "Linux", Icon: FaLinux, color: "#FCC624" },
  { key: "dsa", label: "DSA / Trees", Icon: TbBinaryTree, color: "#22c55e" },
  { key: "oop", label: "OOP / Gears", Icon: BsGearWideConnected, color: "#f59e0b" },
  { key: "dbms", label: "DBMS", Icon: FaDatabase, color: "#3b82f6" },
  { key: "os", label: "Operating Systems", Icon: HiOutlineCommandLine, color: "#10b981" },
  { key: "networks", label: "Networks", Icon: HiOutlineCog6Tooth, color: "#8b5cf6" },
];

export const SKILL_ICON_MAP = Object.fromEntries(
  SKILL_ICON_LIST.map((item) => [item.key, item])
);

export const CERT_ICON_LIST = [
  { key: "", label: "None", Icon: null, color: "var(--accent-blue)" },
  { key: "certificate", label: "Certificate", Icon: FaCertificate, color: "#8b5cf6" },
  { key: "award", label: "Award / Medal", Icon: FaAward, color: "#f59e0b" },
  { key: "graduation", label: "Academic / IIT", Icon: FaGraduationCap, color: "#3b82f6" },
  { key: "python", label: "Python", Icon: FaPython, color: "#3776AB" },
  { key: "ai", label: "AI / Chip", Icon: HiOutlineCpuChip, color: "#4285F4" },
  { key: "ml", label: "Machine Learning", Icon: BsRobot, color: "#8b5cf6" },
  { key: "react", label: "React", Icon: FaReact, color: "#61DAFB" },
  { key: "nodejs", label: "Node.js", Icon: FaNodeJs, color: "#339933" },
  { key: "aws", label: "AWS", Icon: FaAws, color: "#FF9900" },
  { key: "google", label: "Google", Icon: FaGoogle, color: "#4285F4" },
  { key: "gcp", label: "Google Cloud", Icon: SiGooglecloud, color: "#4285F4" },
  { key: "microsoft", label: "Microsoft", Icon: FaMicrosoft, color: "#00A4EF" },
  { key: "coursera", label: "Coursera", Icon: SiCoursera, color: "#0056D2" },
  { key: "udemy", label: "Udemy", Icon: SiUdemy, color: "#A435F0" },
  { key: "github", label: "GitHub", Icon: FaGithub, color: "var(--text-primary)" },
  { key: "code", label: "Code", Icon: FaCode, color: "#10b981" },
];

export const CERT_ICON_MAP = Object.fromEntries(
  CERT_ICON_LIST.filter((i) => i.key).map((item) => [item.key, item])
);

export const PLATFORM_ICON_MAP = {
  leetcode: SiLeetcode,
  codechef: SiCodechef,
  gfg: SiGeeksforgeeks,
  hackerrank: SiHackerrank,
  codolio: FaCode,
  github: FaGithub,
  linkedin: FaLinkedinIn,
  code: FaCode,
};
