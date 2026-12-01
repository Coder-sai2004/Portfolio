/* ============================================================
   portfolioData.js — Single source of truth for all content
   Updated with latest resume & profile data
   ============================================================ */

// ---------- Assets Imports ----------
import ramProfile from "../assets/ram.jpg";

// Project Images
import fakeJobImg from "../assets/fakejob.png";
import resourceRecImg from "../assets/resourceRecommendation.png";
import quizAppImg from "../assets/quizapp.png";

// Certificate Images
import aimsCert from "../assets/AIMS_certificate.png";
import vedxelenceCert from "../assets/vedxelence_certificate.png";
import hqlCert from "../assets/HQL_edutech_certificate.png";
import nptelAiCert from "../assets/NPTEL_AI.png";
import nptelIotCert from "../assets/NPTEL_IOT..png";
import gamingWorkshopCert from "../assets/gaming_workshop_certificate.png";

// ---------- Personal Info ----------
export const personalInfo = {
  name: "Tanuku Ram Sai",
  fullName: "Tanuku Ram Sai",
  roles: [
    "Full Stack Developer",
    "Python Developer",
    "AI/ML Enthusiast"
  ],
  intro:
    "Final-year Computer Science Engineering student with hands-on experience in full-stack development, machine learning, and AI-powered applications. Passionate about building scalable software solutions, developing intelligent applications, and solving real-world problems through technology.",
  email: "dcmeramsai003@gmail.com",
  location: "Andhra Pradesh, India",
  resumeUrl: "/resume.pdf",
  profileImage: ramProfile,
  socials: {
    github: "https://github.com/Coder-sai2004",
    linkedin: "https://www.linkedin.com/in/tanuku-ram-sai-509172339/",
    leetcode: "https://leetcode.com/u/Tanuku_Ram_Sai/",
    gfg: "https://www.geeksforgeeks.org/profile/dcmeram9sj6",
    codechef: "https://www.codechef.com/users/ramsai_003",
    hackerrank: "https://www.hackerrank.com/profile/dcmeramsai0031",
    codolio: "https://codolio.com/profile/tanuku_ram_sai",
  },
  achievements: [
    { icon: "🎓", label: "Final Year CSE Student" },
    { icon: "💻", label: "1000+ DSA Problems" },
    { icon: "🚀", label: "3 Internships" },
    { icon: "🏆", label: "30+ Coding Contests" },
  ],
};

// ---------- About ----------
export const aboutData = {
  whoIAm: "Tanuku Ram Sai",
  role: "Final-Year Computer Science Engineering Student | Full Stack Developer | Python Developer",
  introduction:
    "I am a final-year Computer Science Engineering student with hands-on experience in full-stack development, machine learning, and AI-powered applications. I enjoy building practical software solutions, developing RESTful APIs, working with databases, and applying AI/ML techniques to solve real-world problems.",
  passions: [
    "Built full-stack applications using the MERN stack, Flask, REST APIs, and databases.",
    "Developed AI/ML-powered applications using Python, Scikit-learn, NLP, and Gemini AI.",
    "Solved 1000+ DSA problems across competitive programming platforms.",
  ],
  currentFocus: [
    "Full Stack Development & Scalable Web Architectures",
    "Machine Learning & Intelligent AI Applications",
    "Data Structures, Algorithms & Problem Solving",
    "Building RESTful APIs and System Engineering",
  ],
  openTo:
    "Seeking opportunities to contribute to real-world software engineering challenges and grow as a developer.",
};

// ---------- Skills ----------
export const skills = [
  {
    category: "Languages",
    icon: "💻",
    items: [
      { name: "Python", icon: "python" },
      { name: "JavaScript", icon: "javascript" },
    ],
  },
  {
    category: "Web Development",
    icon: "🌐",
    items: [
      { name: "Flask", icon: "flask" },
      { name: "React.js", icon: "react" },
      { name: "Node.js", icon: "nodejs" },
      { name: "Express.js", icon: "express" },
      { name: "HTML", icon: "html5" },
      { name: "CSS", icon: "css3" },
    ],
  },
  {
    category: "AI / Machine Learning",
    icon: "🤖",
    items: [
      { name: "Machine Learning", icon: "ml" },
      { name: "TF-IDF", icon: "tfidf" },
      { name: "Scikit-learn", icon: "sklearn" },
      { name: "NLP", icon: "nlp" },
      { name: "Gemini API", icon: "gemini" },
    ],
  },
  {
    category: "Databases",
    icon: "🗄️",
    items: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "SQLAlchemy", icon: "sqlalchemy" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "MongoDB Atlas", icon: "mongodbatlas" },
      { name: "SQL", icon: "sql" },
    ],
  },
  {
    category: "APIs & Tools",
    icon: "🔧",
    items: [
      { name: "REST APIs", icon: "api" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "VS Code", icon: "vscode" },
    ],
  },
  {
    category: "Core Concepts",
    icon: "🧠",
    items: [
      { name: "Data Structures & Algorithms", icon: "dsa" },
      { name: "Object-Oriented Programming", icon: "oop" },
      { name: "DBMS", icon: "dbms" },
      { name: "Operating Systems", icon: "os" },
      { name: "Computer Networks", icon: "networks" },
    ],
  },
];

// ---------- Experience ----------
export const experience = [
  {
    id: 1,
    role: "Machine Learning Intern",
    company: "VedXlence",
    location: "Remote",
    duration: "May 2026 – July 2026",
    durationBadge: "Internship",
    techStack: ["Python", "Scikit-learn", "TensorFlow / Keras", "Flask", "NLP"],
    achievements: [
      "Built and evaluated machine learning models using Python, Scikit-learn, and TensorFlow/Keras.",
      "Applied data preprocessing, feature engineering, model evaluation, and hyperparameter tuning techniques.",
      "Developed and deployed end-to-end ML applications using Flask and NLP concepts.",
    ],
    metrics: [
      { label: "Domain", value: "Machine Learning" },
      { label: "Deployment", value: "Flask / NLP" },
      { label: "Focus", value: "AI & ML" },
    ],
    certificateUrl: vedxelenceCert,
  },
  {
    id: 2,
    role: "MERN Stack Intern",
    company: "Aims Technologies",
    location: "Remote",
    duration: "May 2025 – July 2025",
    durationBadge: "Internship",
    techStack: ["React.js", "Node.js", "Express.js", "REST APIs", "JavaScript"],
    achievements: [
      "Developed responsive front-end components using React.js, improving user interaction and UI performance.",
      "Built backend services using Node.js and Express.js to handle API requests and data processing.",
      "Integrated RESTful APIs and optimized backend logic, reducing API errors by 30%.",
      "Collaborated with backend and frontend teams to ensure smooth API integration and application functionality.",
    ],
    metrics: [
      { label: "API Error Reduction", value: "30%" },
      { label: "Stack", value: "MERN" },
      { label: "Focus", value: "Full Stack" },
    ],
    certificateUrl: aimsCert,
  },
  {
    id: 3,
    role: "Software Trainee Intern",
    company: "HQL Edu Tech Pvt. Ltd.",
    location: "Remote",
    duration: "Nov 2023 – May 2024",
    durationBadge: "Internship",
    techStack: ["Software Engineering", "System Workflows", "Debugging", "Code Reviews"],
    achievements: [
      "Identified and resolved critical bugs across multiple modules, improving application stability.",
      "Documented system workflows and technical processes to support maintainability and team collaboration.",
      "Participated in code reviews and daily stand-up meetings to improve code quality and team productivity.",
    ],
    metrics: [
      { label: "System Bugs Fixed", value: "Multiple Modules" },
      { label: "Methodology", value: "Agile / Reviews" },
      { label: "Focus", value: "Core SE" },
    ],
    certificateUrl: hqlCert,
  },
];

// ---------- Projects ----------
export const projects = [
  {
    id: 1,
    title: "Fake Job Detection System",
    category: "AI / Machine Learning / Full Stack",
    description:
      "An AI-powered web application that detects fraudulent job postings and assesses job legitimacy in real time using Machine Learning, NLP, website analysis, and AI-based evaluation.",
    techStack: [
      "Python",
      "Flask",
      "Machine Learning",
      "TF-IDF",
      "Scikit-learn",
      "Gemini API"
    ],
    highlights: [
      "Machine learning-based fraud classification using TF-IDF feature extraction",
      "Over 98% classification accuracy for fraudulent listing detection",
      "Gemini AI integration for detailed threat analysis",
      "Website credibility analysis & social media presence evaluation",
      "Unified real-time fraud detection and risk scoring dashboard",
    ],
    github: "https://github.com/Coder-sai2004/Fake_Job_Detection",
    liveDemo: "https://fake-job-detection-iuxn.onrender.com",
    image: fakeJobImg,
    featured: true,
    year: "2025",
  },
  {
    id: 2,
    title: "Personalized Academic Resource Recommendation Platform",
    category: "AI / NLP / Full Stack",
    description:
      "An AI-powered academic learning platform that analyzes syllabus PDFs, extracts course topics using NLP, and recommends personalized learning resources based on user preferences and interactions.",
    techStack: [
      "Python",
      "Flask",
      "NLP",
      "Gemini AI",
      "PostgreSQL",
      "SQLAlchemy",
      "YouTube API"
    ],
    highlights: [
      "Syllabus PDF analysis & NLP-based topic extraction",
      "Gemini AI integration for personalized resource recommendations",
      "YouTube and educational API integration for dynamic learning media",
      "User authentication, resource management & interaction tracking",
      "Robust PostgreSQL database with SQLAlchemy ORM",
    ],
    github: "https://github.com/Coder-sai2004/Personalized_Academic_Resource_Recommendation_System",
    liveDemo: "https://personalized-academic-resource.onrender.com",
    image: resourceRecImg,
    featured: true,
    year: "2025",
  },
  {
    id: 3,
    title: "Quiz Application",
    category: "Full Stack Web App (MERN)",
    description:
      "A full-stack MERN quiz platform featuring secure authentication, dynamic quiz functionality, and a performance analytics dashboard.",
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js"],
    highlights: [
      "Secure user authentication & JWT authorization",
      "Dynamic quiz creation with category selection & timer tracking",
      "Performance analytics dashboard for tracking user progress",
    ],
    github: "https://github.com/Coder-sai2004/Quiz_App",
    liveDemo: "https://basic-quizz-app.netlify.app/",
    image: quizAppImg,
    featured: false,
    year: "2024",
  },
];

// ---------- Coding Platforms ----------
export const codingPlatforms = [
  {
    id: "leetcode",
    name: "LeetCode",
    logo: "leetcode",
    color: "#FFA116",
    profileUrl: "https://leetcode.com/u/Tanuku_Ram_Sai/",
    stats: {
      problemsSolved: 450,
      contestRating: 0,
      contestCount: 0,
      highestRank: "Top 37%",
    },
    achievements: [
      { icon: "🔥", label: "450+ Problems Solved" },
      { icon: "🏆", label: "Top 37% Global Rank" },
      { icon: "🎯", label: "DSA & Problem Solving" },
    ],
  },
  {
    id: "codechef",
    name: "CodeChef",
    logo: "codechef",
    color: "#5B4638",
    profileUrl: "https://www.codechef.com/users/ramsai_003",
    stats: {
      problemsSolved: 550,
      contestRating: 0,
      contestCount: 0,
      highestRank: "2★ / 2-Star Coder",
    },
    achievements: [
      { icon: "⭐", label: "2★ Rating" },
      { icon: "🏅", label: "550+ Problems Solved" },
      { icon: "📊", label: "Active Contest Competitor" },
    ],
  },
  {
    id: "gfg",
    name: "GeeksforGeeks",
    logo: "gfg",
    color: "#2F8D46",
    profileUrl: "https://www.geeksforgeeks.org/profile/dcmeram9sj6",
    stats: {
      problemsSolved: 450,
      contestRating: 0,
      contestCount: 0,
      highestRank: "Active Coder",
    },
    achievements: [
      { icon: "🎯", label: "450+ Problems Solved" },
      { icon: "📈", label: "Consistent Practice" },
      { icon: "📜", label: "Core Concepts & Algorithms" },
    ],
  },
  {
    id: "hackerrank",
    name: "HackerRank",
    logo: "hackerrank",
    color: "#00EA64",
    profileUrl: "https://www.hackerrank.com/profile/dcmeramsai0031",
    stats: {
      problemsSolved: 100,
      contestRating: 0,
      contestCount: 0,
      highestRank: "Verified Coder",
    },
    achievements: [
      { icon: "⭐", label: "Python & Problem Solving" },
      { icon: "🎖️", label: "Domain Badges" },
    ],
  },
  {
    id: "codolio",
    name: "Codolio",
    logo: "codolio",
    color: "#8b5cf6",
    profileUrl: "https://codolio.com/profile/tanuku_ram_sai",
    stats: {
      problemsSolved: 1000,
      contestRating: 0,
      contestCount: 30,
      highestRank: "30+ Contests",
    },
    achievements: [
      { icon: "🚀", label: "Aggregated Coding Profile" },
      { icon: "🏆", label: "30+ Contests Tracked" },
    ],
  },
  {
    id: "github",
    name: "GitHub",
    logo: "github",
    color: "var(--text-primary)",
    profileUrl: "https://github.com/Coder-sai2004",
    stats: {
      problemsSolved: 0,
      contestRating: 0,
      contestCount: 0,
      highestRank: "Active Contributor",
      repos: 15,
      contributions: 500,
    },
    achievements: [
      { icon: "📦", label: "Full-Stack & ML Repositories" },
      { icon: "🔥", label: "Open Source Codebase" },
    ],
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    logo: "linkedin",
    color: "#0A66C2",
    profileUrl: "https://www.linkedin.com/in/tanuku-ram-sai-509172339/",
    stats: {
      problemsSolved: 0,
      contestRating: 0,
      contestCount: 0,
      highestRank: "Professional Network",
    },
    achievements: [
      { icon: "💼", label: "Professional Profile" },
      { icon: "🌐", label: "Network & Connection" },
    ],
  },
];

// ---------- Contact ----------
export const contactInfo = {
  email: "dcmeramsai003@gmail.com",
  location: "Andhra Pradesh, India",
  availability: ["Full Stack Development", "Python Development", "AI/ML Projects"],
  description:
    "I'm a Final-Year Computer Science Engineering student with hands-on experience in full-stack development, machine learning, and AI-powered applications. Whether you have an internship, full-time opportunity, project collaboration, or just want to connect, feel free to reach out!",
};

// ---------- Journey / Timeline ----------
export const journey = [
  {
    id: 1,
    year: "2019",
    stage: "SSC (10th Grade)",
    title: "Where It All Began",
    description:
      "Completed SSC building a strong academic foundation. This was where my curiosity for technology first sparked.",
    achievements: ["10 CGPA — Perfect Score", "Academic Excellence Award"],
    memories: ["Farewell celebrations with friends", "First exposure to computers"],
    images: [
      { src: "", caption: "School Days" },
    ],
    favoriteMemory: "The excitement of scoring a perfect 10 and celebrating with family.",
  },
  {
    id: 2,
    year: "2020–2023",
    stage: "Diploma in CSE",
    title: "First Steps into Programming",
    description:
      "Scored 92.77% in Diploma — discovered my love for programming here. Wrote my first lines of code and learned fundamental programming concepts.",
    achievements: [
      "92.77% — Distinction",
      "Built foundational coding skills in C & Python",
    ],
    memories: ["First successful program execution"],
    images: [
      { src: "", caption: "Diploma Days" },
    ],
    favoriteMemory: "The moment my first program ran without errors.",
  },
  {
    id: 3,
    year: "2023–2026",
    stage: "B.Tech CSE",
    title: "Full Stack & AI/ML Journey",
    description:
      "Entered B.Tech in Computer Science Engineering. Solved 1000+ DSA problems, completed 3 internships, and built AI/ML & full-stack web applications.",
    achievements: [
      "1000+ DSA Problems Solved",
      "3 Software & ML Internships",
      "Built Fake Job Detection & AI Recommendation Platforms",
    ],
    memories: ["Building real-world applications and hitting 1000+ coding milestone"],
    images: [
      { src: "", caption: "B.Tech Project Demos" },
    ],
    favoriteMemory: "Crossing the 1000+ problems milestone and seeing my AI projects live.",
  },
];

// ---------- Certifications ----------
export const certifications = [
  {
    id: 1,
    name: "Machine Learning with Python",
    issuedBy: "VedXlence",
    issueDate: "July 2026",
    credentialId: "VEDX-ML-2026",
    skills: ["Python", "Machine Learning", "Scikit-Learn", "Flask", "NLP"],
    description:
      "Certification covering end-to-end machine learning model building, evaluation, feature engineering, and deployment with Flask.",
    image: vedxelenceCert,
    verifyUrl: vedxelenceCert,
    verified: true,
  },
  {
    id: 2,
    name: "MERN Stack Development",
    issuedBy: "Aims Technologies / Ethnus",
    issueDate: "July 2025",
    credentialId: "MERN-2025-001",
    skills: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    description:
      "Comprehensive certification covering React, Node.js, Express, REST APIs, and database integration.",
    image: aimsCert,
    verifyUrl: aimsCert,
    verified: true,
  },
  {
    id: 3,
    name: "Software Trainee Internship Certificate",
    issuedBy: "HQL Edu Tech Pvt. Ltd.",
    issueDate: "May 2024",
    credentialId: "HQL-SE-2024",
    skills: ["Software Engineering", "System Workflows", "Debugging", "Code Reviews"],
    description:
      "Internship completion certificate validating software engineering training, bug resolution across system modules, and workflow documentation.",
    image: hqlCert,
    verifyUrl: hqlCert,
    verified: true,
  },
  {
    id: 4,
    name: "An Introduction to Artificial Intelligence",
    issuedBy: "NPTEL / IIT",
    issueDate: "2024",
    credentialId: "NPTEL-AI-2024",
    skills: ["Artificial Intelligence", "Search Algorithms", "Knowledge Representation", "Python"],
    description:
      "NPTEL certification covering fundamental AI algorithms, state-space search, heuristic evaluation, and intelligent systems.",
    image: nptelAiCert,
    verifyUrl: nptelAiCert,
    verified: true,
  },
  {
    id: 5,
    name: "Introduction to Internet of Things (IoT)",
    issuedBy: "NPTEL / IIT",
    issueDate: "2024",
    credentialId: "NPTEL-IOT-2024",
    skills: ["IoT Architecture", "Sensors & Actuators", "Embedded Systems", "Protocols"],
    description:
      "NPTEL certification covering Internet of Things architecture, sensor integration, network protocols, and smart systems design.",
    image: nptelIotCert,
    verifyUrl: nptelIotCert,
    verified: true,
  },
  {
    id: 6,
    name: "Game Development & Logic Workshop",
    issuedBy: "Game Design Workshop",
    issueDate: "2024",
    credentialId: "GW-2024-01",
    skills: ["Game Design", "Game Physics", "Interactive Graphics", "Logic Building"],
    description:
      "Hands-on workshop certification in game development principles, interactive mechanics, and logic design.",
    image: gamingWorkshopCert,
    verifyUrl: gamingWorkshopCert,
    verified: true,
  },
];
