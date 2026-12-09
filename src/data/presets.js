import { DEFAULT_PORTFOLIO_DATA } from "../context/portfolioStore";

const skill = (name, icon) => ({ name, icon, visible: true });

const COMMON_JOURNEY_2027 = [
  {
    id: 1,
    year: "2021",
    stage: "10th — Sree Sreemannarayana High School",
    title: "Strong Academic Foundation",
    description:
      "Completed 10th grade at Sree Sreemannarayana High School with a perfect 10/10 CGPA, sparking my interest in technology.",
    achievements: ["CGPA: 10 / 10", "Academic Excellence"],
    memories: [],
    images: [],
    favoriteMemory: "Scoring a perfect 10/10 CGPA.",
    visible: true,
  },
  {
    id: 2,
    year: "2021–2024",
    stage: "Diploma in Computer Engineering — BVC College of Engineering",
    title: "Core Programming & Technical Foundations",
    description:
      "Completed Diploma in Computer Engineering at BVC College of Engineering, Palacharla with 92.77%, building core programming and system fundamentals.",
    achievements: [
      "Percentage: 92.77%",
      "Software Trainee Internship at HQL Edu Tech Pvt. Ltd.",
    ],
    memories: [],
    images: [],
    favoriteMemory: "Building strong foundations in programming and debugging.",
    visible: true,
  },
  {
    id: 3,
    year: "2024–2027",
    stage: "B.Tech CSE — Aditya University, Surampalem",
    title: "Core CS, Software Engineering & AI Projects",
    description:
      "Pursuing Bachelor of Technology in Computer Science and Engineering (Expected May 2027, CGPA 9.03/10). Strengthened DSA, OOP, DBMS, OS, Computer Networks, and solved 1500+ coding problems.",
    achievements: [
      "CGPA: 9.03 / 10 (Expected May 2027)",
      "1500+ DSA Problems Solved · 30+ Contests",
      "Top 37% on LeetCode · 2★ CodeChef Rating",
    ],
    memories: [],
    images: [],
    favoriteMemory: "Solving 1500+ coding problems and shipping end-to-end projects.",
    visible: true,
  },
];

const CODING_1500 = DEFAULT_PORTFOLIO_DATA.codingPlatforms.map((platform) =>
  platform.id === "codolio"
    ? {
        ...platform,
        stats: {
          ...platform.stats,
          problemsSolved: 1500,
        },
        achievements: [
          { icon: "💻", label: "1500+ DSA Problems Solved" },
          { icon: "🏆", label: "30+ Contests Tracked" },
        ],
      }
    : platform
);

const QUIZ_APP_HIDDEN = {
  ...DEFAULT_PORTFOLIO_DATA.projects[2],
  visible: false,
};

const EXP_HQL_BASE = {
  id: 3,
  role: "Software Trainee Intern",
  company: "HQL Edu Tech Pvt. Ltd.",
  location: "Remote",
  duration: "Nov 2023 – May 2024",
  durationBadge: "Internship",
  techStack: ["Root Cause Analysis", "System Stability", "Workflow Docs", "Code Reviews"],
  achievements: [
    "Analyzed application issues across multiple modules and identified root causes to improve overall system stability.",
    "Documented system workflows and technical processes to improve clarity and support team collaboration.",
    "Participated in daily stand-up meetings and code reviews, coordinating with team members to resolve technical issues.",
  ],
  metrics: [
    { label: "Stability", value: "Root Cause Fixes" },
    { label: "Process", value: "Workflow Docs" },
    { label: "Teamwork", value: "Stand-ups & Reviews" },
  ],
  certificateUrl: "asset:hqlCert",
  visible: true,
};

const EXP_AIMS_BASE = {
  id: 2,
  role: "MERN Stack Intern",
  company: "Aims Technologies",
  location: "Remote",
  duration: "May 2025 – July 2025",
  durationBadge: "Internship",
  techStack: ["React.js", "REST APIs", "Backend Logic", "JavaScript"],
  achievements: [
    "Developed responsive application components using React.js to improve user interaction and application usability.",
    "Analyzed and resolved API integration issues, optimizing backend logic and reducing API errors by 30%.",
    "Collaborated with frontend and backend teams to coordinate integration and verify end-to-end functionality.",
  ],
  metrics: [
    { label: "API Error Reduction", value: "30%" },
    { label: "Stack", value: "MERN / REST" },
    { label: "Focus", value: "UI & Integration" },
  ],
  certificateUrl: "asset:aimsCert",
  visible: true,
};

const EXP_VEDX_BASE = {
  id: 1,
  role: "Machine Learning Intern",
  company: "VedXlence",
  location: "Remote",
  duration: "May 2026 – July 2026",
  durationBadge: "Internship",
  techStack: ["Python", "Scikit-learn", "Flask", "NLP"],
  achievements: [
    "Worked with datasets to identify patterns and develop machine learning solutions using Python and Scikit-learn.",
    "Performed data preprocessing, feature engineering, model evaluation, and hyperparameter tuning to improve model performance.",
    "Developed and deployed end-to-end applications using Flask and NLP techniques to address real-world problems.",
  ],
  metrics: [
    { label: "Domain", value: "Python & ML" },
    { label: "Deployment", value: "Flask / NLP" },
    { label: "Focus", value: "Model Tuning" },
  ],
  certificateUrl: "asset:vedxelenceCert",
  visible: true,
};

const makePreset = ({
  id,
  name,
  roles,
  availabilityText = "👋 2027 Batch CSE · Open for Opportunities",
  summary,
  chips,
  aboutRole,
  passions,
  currentFocus,
  openTo,
  skills,
  experience,
  projects,
  contactAvailability,
  contactDescription,
}) => ({
  id,
  name,
  isBuiltIn: true,
  content: {
    ...DEFAULT_PORTFOLIO_DATA,
    personalInfo: {
      ...DEFAULT_PORTFOLIO_DATA.personalInfo,
      name: "Tanuku Ram Sai",
      fullName: "Tanuku Ram Sai",
      availabilityText,
      roles,
      intro: summary,
      email: "dcmeramsai003@gmail.com",
      location: "Kovvur, East Godavari, Andhra Pradesh",
      achievements: chips || [
        { icon: "🎓", label: "B.Tech CSE · 9.03 CGPA" },
        { icon: "💻", label: "1500+ DSA Problems" },
        { icon: "🚀", label: "3 Internships" },
        { icon: "🏆", label: "Top 37% LeetCode · 2★ CodeChef" },
      ],
    },
    aboutData: {
      whoIAm: "Tanuku Ram Sai",
      role: aboutRole,
      introduction: summary,
      passions,
      currentFocus,
      openTo,
    },
    skills,
    experience,
    projects,
    codingPlatforms: CODING_1500,
    journey: COMMON_JOURNEY_2027,
    contactInfo: {
      email: "dcmeramsai003@gmail.com",
      location: "Kovvur, East Godavari, Andhra Pradesh",
      availability: contactAvailability,
      description: contactDescription || summary,
    },
  },
});

export const BUILT_IN_PRESETS = [
  makePreset({
    id: "upcoming-drive",
    name: "Upcoming Drive (Core CS / Support & Python)",
    roles: [
      "Core CS & Technical Troubleshooting",
      "Python & SQL Developer",
      "Systems & Application Stability",
    ],
    summary:
      "Final-year Computer Science Engineering student (2027 batch) with a strong foundation in Computer Networks, Operating Systems, DBMS, and technical troubleshooting. Experienced through internships in analyzing application issues, identifying root causes to improve system stability, reducing integration errors, and documenting technical workflows.",
    chips: [
      { icon: "🎓", label: "B.Tech CSE · 9.03 CGPA" },
      { icon: "💻", label: "1500+ Coding Problems" },
      { icon: "🚀", label: "3 Internships" },
      { icon: "🛠️", label: "Python · SQL · Core CS" },
    ],
    aboutRole: "Final-Year CSE Student (2027 Batch) | Computer Networks, OS, DBMS & Python/SQL",
    passions: [
      "Analyzed application issues across modules and identified root causes to improve overall system stability.",
      "Resolved API integration issues, optimizing backend logic and reducing API errors by 30%.",
      "Documented system workflows and technical processes while solving 1500+ coding problems.",
    ],
    currentFocus: [
      "Computer Networks, Operating Systems & DBMS",
      "Technical Troubleshooting & Root Cause Analysis",
      "Python, SQL & PostgreSQL Development",
      "API Integration & System Stability",
    ],
    openTo:
      "Seeking opportunities in technical troubleshooting, systems, support engineering, or software development where I can contribute analytical problem-solving, core CS fundamentals, and collaborative teamwork.",
    skills: [
      {
        category: "Core Concepts",
        icon: "🧠",
        visible: true,
        items: [
          skill("Computer Networks", "networks"),
          skill("Operating Systems", "os"),
          skill("DBMS", "dbms"),
          skill("Object-Oriented Programming", "oop"),
          skill("Data Structures & Algorithms", "dsa"),
        ],
      },
      {
        category: "Languages & Databases",
        icon: "💻",
        visible: true,
        items: [
          skill("Python", "python"),
          skill("JavaScript", "javascript"),
          skill("SQL", "sql"),
          skill("PostgreSQL", "postgresql"),
        ],
      },
      {
        category: "Tools & APIs",
        icon: "🔧",
        visible: true,
        items: [
          skill("Git", "git"),
          skill("GitHub", "github"),
          skill("VS Code", "vscode"),
          skill("REST APIs", "api"),
          skill("Gemini API", "gemini"),
        ],
      },
      {
        category: "Web & ML Technologies",
        icon: "🌐",
        visible: true,
        items: [
          skill("Flask", "flask"),
          skill("HTML", "html5"),
          skill("CSS", "css3"),
          skill("Scikit-learn", "sklearn"),
          skill("NLP", "nlp"),
          skill("Basic ML Concepts", "ml"),
        ],
      },
    ],
    experience: [
      {
        ...EXP_VEDX_BASE,
        achievements: [
          "Analyzed datasets to identify patterns and build Python and Scikit-learn models through preprocessing, feature engineering, and evaluation.",
          "Developed and deployed end-to-end applications using Flask and NLP techniques to solve practical problems.",
        ],
      },
      {
        ...EXP_AIMS_BASE,
        achievements: [
          "Analyzed and resolved API integration issues, optimizing backend logic and reducing API errors by 30%.",
          "Collaborated with frontend and backend teams to coordinate integration and ensure reliable application functionality.",
          "Built responsive user interface components to improve application usability.",
        ],
      },
      EXP_HQL_BASE,
    ],
    projects: [
      {
        id: 1,
        title: "Fake Job Detection System",
        category: "Python / Flask / NLP & ML",
        description:
          "A data-driven fraud assessment system analyzing job postings with NLP and Machine Learning, integrating website credibility checks, social media presence, and Gemini AI evaluation.",
        techStack: ["Python", "Flask", "Gemini API", "NLP", "Scikit-learn"],
        highlights: [
          "Built a data-driven fraud assessment system analyzing job postings with NLP and ML, achieving over 98% classification accuracy.",
          "Integrated website credibility checks, social media presence, and AI evaluation to generate multi-indicator risk scores.",
        ],
        github: "https://github.com/Coder-sai2004/Fake_Job_Detection",
        liveDemo: "https://fake-job-detection-iuxn.onrender.com",
        image: "asset:fakeJobImg",
        featured: true,
        year: "2026",
        visible: true,
      },
      {
        id: 2,
        title: "Personalized Academic Resource Recommendation Platform",
        category: "Python / Flask / PostgreSQL",
        description:
          "An academic platform using NLP, Gemini AI, and educational APIs to extract syllabus topics, backed by PostgreSQL to deliver personalized learning recommendations.",
        techStack: ["Python", "Flask", "Gemini AI", "PostgreSQL", "NLP"],
        highlights: [
          "Developed a platform using NLP, Gemini AI, and educational APIs to extract syllabus topics and match relevant learning resources.",
          "Integrated PostgreSQL to manage resource data and deliver personalized recommendations from user interactions.",
        ],
        github: "https://github.com/Coder-sai2004/Personalized_Academic_Resource_Recommendation_System",
        liveDemo: "https://personalized-academic-resource.onrender.com",
        image: "asset:resourceRecImg",
        featured: true,
        year: "2026",
        visible: true,
      },
      QUIZ_APP_HIDDEN,
    ],
    contactAvailability: [
      "Technical Troubleshooting",
      "Core CS & Systems",
      "Python & SQL Development",
    ],
  }),

  makePreset({
    id: "it-ops-linux-cloud",
    name: "IT Operations / Linux & Cloud Support",
    roles: [
      "IT Operations & Cloud Infrastructure",
      "Linux Systems & Networking",
      "Python & Debugging Engineer",
    ],
    summary:
      "Final-year Computer Science Engineering student with a strong foundation in Operating Systems, Computer Networks, DBMS, and programming. Experienced in Python, software development, debugging, and troubleshooting through academic projects and internships. Familiar with database management and REST APIs, with an interest in Linux administration, cloud infrastructure, and IT operations.",
    aboutRole: "Final-Year CSE Student | Operating Systems, Networking, Linux & Cloud Operations",
    passions: [
      "Identified and resolved critical bugs across multiple modules, improving application stability.",
      "Built RESTful APIs and database integrations using Python, Flask, Node.js, and PostgreSQL.",
      "Solved 1500+ DSA problems and participated in 30+ contests (Top 37% LeetCode, 2★ CodeChef).",
    ],
    currentFocus: [
      "Linux Administration & Operating Systems (Linux / Windows)",
      "Networking Protocols (TCP/IP, DNS, DHCP, HTTP/HTTPS)",
      "Cloud Computing & AWS Fundamentals",
      "Debugging, Troubleshooting & System Reliability",
    ],
    openTo:
      "Seeking IT operations, cloud support, systems administration, or technical support engineering roles where I can apply OS, networking, Linux, and debugging skills.",
    skills: [
      {
        category: "Programming",
        icon: "💻",
        visible: true,
        items: [
          skill("Python", "python"),
          skill("JavaScript", "javascript"),
          skill("Bash (Basics)", "linux"),
        ],
      },
      {
        category: "Operating Systems & Networking",
        icon: "🌐",
        visible: true,
        items: [
          skill("Linux", "linux"),
          skill("Windows", "os"),
          skill("Computer Networks", "networks"),
          skill("TCP/IP · DNS · DHCP · HTTP/HTTPS", "api"),
        ],
      },
      {
        category: "Cloud & Database",
        icon: "☁️",
        visible: true,
        items: [
          skill("Cloud Computing Fundamentals", "aws"),
          skill("AWS Fundamentals", "aws"),
          skill("PostgreSQL", "postgresql"),
          skill("SQL", "sql"),
        ],
      },
      {
        category: "Web, APIs & Tools",
        icon: "🔧",
        visible: true,
        items: [
          skill("Flask", "flask"),
          skill("React.js", "react"),
          skill("HTML", "html5"),
          skill("CSS", "css3"),
          skill("REST APIs", "api"),
          skill("Gemini API", "gemini"),
          skill("Git", "git"),
          skill("GitHub", "github"),
          skill("VS Code", "vscode"),
        ],
      },
      {
        category: "Core Concepts",
        icon: "🧠",
        visible: true,
        items: [
          skill("Data Structures & Algorithms", "dsa"),
          skill("Object-Oriented Programming", "oop"),
          skill("DBMS", "dbms"),
        ],
      },
    ],
    experience: [
      {
        ...EXP_HQL_BASE,
        achievements: [
          "Identified and resolved critical bugs across multiple modules, improving application stability.",
          "Documented system workflows and technical processes to support maintainability and team collaboration.",
          "Participated in code reviews and daily stand-up meetings to improve code quality and team productivity.",
        ],
      },
      {
        ...EXP_AIMS_BASE,
        techStack: ["React.js", "Node.js", "Express.js", "REST APIs"],
        achievements: [
          "Developed responsive front-end components using React.js, improving user interaction and UI performance.",
          "Built backend services using Node.js and Express.js to handle API requests and data processing.",
          "Collaborated with backend and frontend teams to ensure smooth API integration and application functionality.",
        ],
      },
      {
        ...EXP_VEDX_BASE,
        techStack: ["Python", "Scikit-learn", "TensorFlow / Keras", "Flask", "NLP"],
        achievements: [
          "Built and evaluated machine learning models using Python, Scikit-learn, and TensorFlow/Keras.",
          "Applied data preprocessing, feature engineering, model evaluation, and hyperparameter tuning techniques.",
          "Developed and deployed end-to-end ML applications using Flask and NLP concepts.",
        ],
      },
    ],
    projects: [
      {
        id: 1,
        title: "Fake Job Detection System",
        category: "Python / Flask / ML & Gemini API",
        description:
          "An AI-powered web application to detect fraudulent job postings and assess job legitimacy in real time with TF-IDF ML classification (>98% accuracy) and Gemini AI.",
        techStack: ["Python", "Flask", "Machine Learning", "TF-IDF", "Gemini API"],
        highlights: [
          "Developed an AI-powered web application to detect fraudulent job postings and assess job legitimacy in real time.",
          "Trained and evaluated Machine Learning models with TF-IDF feature extraction, achieving over 98% classification accuracy.",
          "Integrated Gemini AI with website and social media analysis into a unified fraud detection and risk scoring system.",
        ],
        github: "https://github.com/Coder-sai2004/Fake_Job_Detection",
        liveDemo: "https://fake-job-detection-iuxn.onrender.com",
        image: "asset:fakeJobImg",
        featured: true,
        year: "2026",
        visible: true,
      },
      {
        id: 2,
        title: "Personalized Academic Resource Recommendation Platform",
        category: "Python / Flask / PostgreSQL",
        description:
          "A full-stack Flask application analyzing syllabus PDFs with NLP and Gemini AI, featuring authentication, resource management, and PostgreSQL integration.",
        techStack: ["Python", "Flask", "NLP", "Gemini AI", "PostgreSQL", "YouTube API"],
        highlights: [
          "Developed an AI-powered academic recommendation platform that analyzes syllabus PDFs and generates learning resources.",
          "Built a full-stack Flask application with user authentication, resource management, and PostgreSQL database integration.",
          "Integrated YouTube and educational APIs with a personalized recommendation engine based on user interactions.",
        ],
        github: "https://github.com/Coder-sai2004/Personalized_Academic_Resource_Recommendation_System",
        liveDemo: "https://personalized-academic-resource.onrender.com",
        image: "asset:resourceRecImg",
        featured: true,
        year: "2026",
        visible: true,
      },
      QUIZ_APP_HIDDEN,
    ],
    contactAvailability: ["IT Operations", "Linux & Cloud Support", "Python & Systems"],
  }),

  makePreset({
    id: "python-backend-flask",
    name: "Python Backend Developer (Flask & SQL)",
    roles: [
      "Python Backend Developer",
      "Flask & REST API Architect",
      "PostgreSQL & SQLAlchemy Engineer",
    ],
    summary:
      "Final-year Computer Science Engineering student focused on Python backend development using Flask, REST APIs, SQLAlchemy, and PostgreSQL. Strong problem-solving foundation with 1500+ coding problems solved across competitive programming platforms. Experienced in designing modular Blueprint architectures, database caching, third-party API integrations, and optimizing server-side logic across internships and projects.",
    aboutRole: "Python Backend Developer | Flask, REST APIs, SQLAlchemy & PostgreSQL",
    passions: [
      "Designed modular Flask Blueprint backends with Flask-Login, Flask-Migrate, Gunicorn, and CORS.",
      "Built PostgreSQL database models using SQLAlchemy ORM with caching and server-side ranking logic.",
      "Solved 1500+ coding problems and reduced API errors by 30% during internship backend optimization.",
    ],
    currentFocus: [
      "Modular Python & Flask Blueprint Architectures",
      "PostgreSQL, SQLAlchemy ORM & Database Caching",
      "REST API Design & Third-Party API Integrations",
      "Production Deployment (Gunicorn, CORS, Fallback Pipelines)",
    ],
    openTo:
      "Seeking Python Backend Developer or Software Engineer roles focused on scalable APIs, relational databases, and server-side architecture.",
    skills: [
      {
        category: "Languages",
        icon: "💻",
        visible: true,
        items: [
          skill("Python", "python"),
          skill("SQL", "sql"),
          skill("JavaScript", "javascript"),
        ],
      },
      {
        category: "Backend & APIs",
        icon: "⚙️",
        visible: true,
        items: [
          skill("Flask", "flask"),
          skill("REST APIs", "api"),
          skill("Flask-Login", "flask"),
          skill("Flask-Migrate", "flask"),
          skill("Gunicorn", "python"),
          skill("CORS", "networks"),
        ],
      },
      {
        category: "Databases & ORM",
        icon: "🗄️",
        visible: true,
        items: [
          skill("PostgreSQL", "postgresql"),
          skill("SQLAlchemy", "sqlalchemy"),
          skill("MongoDB Atlas", "mongodbatlas"),
        ],
      },
      {
        category: "AI, Data & Parsing",
        icon: "🤖",
        visible: true,
        items: [
          skill("Scikit-learn", "sklearn"),
          skill("Pandas", "python"),
          skill("NumPy", "python"),
          skill("Gemini API", "gemini"),
        ],
      },
      {
        category: "Core Concepts & Tools",
        icon: "🧠",
        visible: true,
        items: [
          skill("Data Structures & Algorithms", "dsa"),
          skill("OOP", "oop"),
          skill("DBMS", "dbms"),
          skill("Operating Systems", "os"),
          skill("Computer Networks", "networks"),
          skill("Git", "git"),
          skill("GitHub", "github"),
          skill("VS Code", "vscode"),
        ],
      },
    ],
    experience: [EXP_VEDX_BASE, EXP_AIMS_BASE, EXP_HQL_BASE],
    projects: [
      {
        id: 2,
        title: "Personalized Academic Resource Recommendation Platform",
        category: "Python / Flask / PostgreSQL / SQLAlchemy",
        description:
          "Modular Python and Flask backend with user authentication, syllabus PDF processing, PostgreSQL SQLAlchemy ORM caching, Gemini AI topic extraction, and personalized ranking.",
        techStack: ["Python", "Flask", "PostgreSQL", "SQLAlchemy", "Gemini AI"],
        highlights: [
          "Built a modular Python and Flask backend with user authentication, syllabus PDF processing, and resource management.",
          "Designed PostgreSQL database models using SQLAlchemy ORM with caching to store topics, resources, and user interactions.",
          "Integrated Gemini AI for automated syllabus topic extraction along with YouTube and educational APIs.",
          "Implemented server-side personalization logic to rank and recommend relevant resources based on user preferences.",
        ],
        github: "https://github.com/Coder-sai2004/Personalized_Academic_Resource_Recommendation_System",
        liveDemo: "https://personalized-academic-resource.onrender.com",
        image: "asset:resourceRecImg",
        featured: true,
        year: "2026",
        visible: true,
      },
      {
        id: 1,
        title: "Fake Job Detection System",
        category: "Python / Flask / REST APIs / ML",
        description:
          "Flask REST APIs powering real-time job fraud analysis for both web app and Chrome extension, combining TF-IDF ML (>98% accuracy), Gemini AI fallback, and weighted scoring.",
        techStack: ["Python", "Flask", "Scikit-learn", "Gemini API"],
        highlights: [
          "Developed Flask REST APIs to power real-time job fraud analysis across both the web application and Chrome extension.",
          "Built a Python machine learning pipeline using TF-IDF and Scikit-learn achieving over 98% classification accuracy.",
          "Integrated Gemini AI threat analysis with automatic ML fallback, alongside automated website scraping and company extraction.",
          "Implemented weighted backend scoring logic combining ML, AI, website credibility, and social presence signals.",
        ],
        github: "https://github.com/Coder-sai2004/Fake_Job_Detection",
        liveDemo: "https://fake-job-detection-iuxn.onrender.com",
        image: "asset:fakeJobImg",
        featured: true,
        year: "2026",
        visible: true,
      },
      QUIZ_APP_HIDDEN,
    ],
    contactAvailability: ["Python Backend Development", "Flask & REST APIs", "PostgreSQL & SQL"],
  }),

  makePreset({
    id: "backend-server-engineer",
    name: "Backend / Server-Side & API Engineer",
    roles: [
      "Backend Engineer",
      "REST API & Database Architect",
      "Server-Side Python Developer",
    ],
    summary:
      "Final-year Computer Science Engineering student specializing in server-side development, REST API design, relational and NoSQL databases (PostgreSQL, MongoDB Atlas, SQL), and multi-module debugging. Strong foundation in DBMS, OOP, Operating Systems, Computer Networks, and DSA (1500+ coding problems solved).",
    aboutRole: "Backend Engineer | Server-Side Systems, REST APIs & SQL/NoSQL Databases",
    passions: [
      "Architected modular Flask backends with authentication, input validation, CORS, and weighted scoring engines.",
      "Managed relational and NoSQL databases across PostgreSQL (SQLAlchemy ORM) and MongoDB Atlas.",
      "Resolved multi-module backend and API integration bugs, cutting API error rates by 30%.",
    ],
    currentFocus: [
      "Server-Side Architecture & REST API Design",
      "PostgreSQL, SQLAlchemy ORM & MongoDB Atlas",
      "Resilient External API Integrations & Fallback Handling",
      "Core CS Systems (DBMS, OS, Networks, DSA)",
    ],
    openTo:
      "Seeking Backend Engineer or Server-Side Software Developer opportunities focused on API reliability, database design, and scalable backend services.",
    skills: [
      {
        category: "Backend & APIs",
        icon: "⚙️",
        visible: true,
        items: [
          skill("Python", "python"),
          skill("Flask", "flask"),
          skill("REST APIs", "api"),
          skill("Flask-Login", "flask"),
          skill("CORS", "networks"),
          skill("Gunicorn", "python"),
        ],
      },
      {
        category: "Databases & Storage",
        icon: "🗄️",
        visible: true,
        items: [
          skill("PostgreSQL", "postgresql"),
          skill("SQL", "sql"),
          skill("MongoDB Atlas", "mongodbatlas"),
        ],
      },
      {
        category: "Core CS Concepts",
        icon: "🧠",
        visible: true,
        items: [
          skill("DBMS", "dbms"),
          skill("Data Structures & Algorithms", "dsa"),
          skill("OOP", "oop"),
          skill("Operating Systems", "os"),
          skill("Computer Networks", "networks"),
        ],
      },
      {
        category: "Integrations, Tools & ML",
        icon: "🔧",
        visible: true,
        items: [
          skill("Gemini API", "gemini"),
          skill("YouTube Data API v3", "api"),
          skill("Git", "git"),
          skill("GitHub", "github"),
          skill("VS Code", "vscode"),
          skill("Scikit-learn", "sklearn"),
          skill("Pandas", "python"),
          skill("NumPy", "python"),
        ],
      },
    ],
    experience: [EXP_AIMS_BASE, EXP_VEDX_BASE, EXP_HQL_BASE],
    projects: [
      {
        id: 2,
        title: "Personalized Academic Resource Recommendation Platform",
        category: "Backend / PostgreSQL / SQLAlchemy",
        description:
          "Modular Flask backend handling authentication, syllabus PDF ingestion, PostgreSQL caching, external API validation, and backend recommendation scoring.",
        techStack: ["Python", "Flask", "PostgreSQL", "SQLAlchemy", "YouTube API"],
        highlights: [
          "Architected a modular Flask backend supporting authentication, syllabus PDF ingestion, and personalized resource delivery.",
          "Managed structured data, user interactions, and resource caching in PostgreSQL using SQLAlchemy ORM.",
          "Integrated Gemini AI, YouTube API, and educational search APIs with link validation and duplicate filtering.",
          "Implemented backend recommendation scoring based on user clicks, bookmarks, ratings, and topic relevance.",
        ],
        github: "https://github.com/Coder-sai2004/Personalized_Academic_Resource_Recommendation_System",
        liveDemo: "https://personalized-academic-resource.onrender.com",
        image: "asset:resourceRecImg",
        featured: true,
        year: "2026",
        visible: true,
      },
      {
        id: 1,
        title: "Fake Job Detection System",
        category: "Backend / REST APIs / ML & AI",
        description:
          "Flask REST endpoints with input validation and CORS supporting web and Chrome extension clients, combining ML (>98% accuracy), Gemini AI fallback, and website scraping.",
        techStack: ["Python", "Flask", "REST APIs", "Scikit-learn", "Gemini API"],
        highlights: [
          "Built REST API endpoints in Flask with input validation and CORS support for web and Chrome extension clients.",
          "Integrated a Scikit-learn ML classifier (>98% accuracy) and Gemini AI auditing with resilient fallback handling.",
          "Added automated website scraping and weighted server-side risk scoring combining multiple legitimacy signals.",
        ],
        github: "https://github.com/Coder-sai2004/Fake_Job_Detection",
        liveDemo: "https://fake-job-detection-iuxn.onrender.com",
        image: "asset:fakeJobImg",
        featured: true,
        year: "2026",
        visible: true,
      },
      QUIZ_APP_HIDDEN,
    ],
    contactAvailability: ["Backend Engineering", "REST API Design", "SQL & NoSQL Databases"],
  }),

  makePreset({
    id: "frontend-react-ui",
    name: "Frontend / React.js & UI Developer",
    roles: [
      "Frontend Developer",
      "React.js & JavaScript Engineer",
      "UI & Chrome Extension Developer",
    ],
    summary:
      "Final-year Computer Science Engineering student with practical internship experience building responsive, component-based user interfaces using React.js, JavaScript, HTML, and CSS. Experienced in REST API integration, client-side state handling, and collaborating across frontend and backend teams, backed by 1500+ coding problems solved.",
    aboutRole: "Frontend Developer | React.js, JavaScript, Responsive UI & REST API Integration",
    passions: [
      "Built responsive, component-based interfaces in React.js and interactive dashboards with dark/light theming.",
      "Implemented asynchronous REST API integrations, DOM workflows, localStorage history, and Chrome Extensions (Manifest V3).",
      "Collaborated with backend teams to streamline API consumption and cut integration errors by 30%.",
    ],
    currentFocus: [
      "Component-Based UI Architecture with React.js",
      "Modern JavaScript (Async Fetch / AJAX, DOM, Client State)",
      "Responsive Design & Interactive User Experiences",
      "Chrome Extensions (Manifest V3) & REST API Integration",
    ],
    openTo:
      "Seeking Frontend Developer or React.js Developer roles focused on clean UI engineering, responsive design, and smooth API integration.",
    skills: [
      {
        category: "Frontend & React",
        icon: "🎨",
        visible: true,
        items: [
          skill("React.js", "react"),
          skill("JavaScript", "javascript"),
          skill("HTML", "html5"),
          skill("CSS", "css3"),
          skill("Responsive Design", "tailwind"),
        ],
      },
      {
        category: "APIs & Browser Tech",
        icon: "🌐",
        visible: true,
        items: [
          skill("REST APIs", "api"),
          skill("Async Fetch / AJAX", "javascript"),
          skill("DOM Manipulation", "javascript"),
          skill("localStorage", "javascript"),
          skill("Bootstrap", "css3"),
          skill("Chrome Extension (MV3)", "api"),
        ],
      },
      {
        category: "Supporting Stack",
        icon: "🗄️",
        visible: true,
        items: [
          skill("Python", "python"),
          skill("Flask", "flask"),
          skill("Jinja2", "flask"),
          skill("PostgreSQL", "postgresql"),
          skill("MongoDB Atlas", "mongodbatlas"),
          skill("SQL", "sql"),
        ],
      },
      {
        category: "Core CS & Tools",
        icon: "🔧",
        visible: true,
        items: [
          skill("Data Structures & Algorithms", "dsa"),
          skill("OOP", "oop"),
          skill("Git", "git"),
          skill("GitHub", "github"),
          skill("VS Code", "vscode"),
        ],
      },
    ],
    experience: [
      EXP_AIMS_BASE,
      {
        ...EXP_VEDX_BASE,
        achievements: [
          "Built and deployed end-to-end web applications with Flask backends and NLP pipelines to address real-world problems.",
          "Performed data preprocessing, feature engineering, and model evaluation using Python and Scikit-learn.",
        ],
      },
      EXP_HQL_BASE,
    ],
    projects: [
      {
        id: 1,
        title: "Fake Job Detection System — Web UI & Chrome Extension",
        category: "Frontend / JavaScript / Chrome Extension",
        description:
          "Multi-view frontend application with client-side navigation, dynamic score gauges, browser-stored scan history modals, and a Manifest V3 Chrome extension popup.",
        techStack: ["JavaScript", "HTML", "CSS", "REST APIs", "Chrome Extension"],
        highlights: [
          "Built a multi-view frontend application with client-side navigation, dynamic score gauges, and reusable UI rendering.",
          "Implemented browser-stored scan history with interactive detail modals, clipboard copy, and quick re-scan workflows.",
          "Developed a Chrome extension popup in JavaScript connected to REST APIs with loading, result, and error states.",
        ],
        github: "https://github.com/Coder-sai2004/Fake_Job_Detection",
        liveDemo: "https://fake-job-detection-iuxn.onrender.com",
        image: "asset:fakeJobImg",
        featured: true,
        year: "2026",
        visible: true,
      },
      {
        id: 2,
        title: "Personalized Academic Resource Recommendation Platform — Web UI",
        category: "Frontend / JavaScript / Bootstrap",
        description:
          "Responsive student dashboard and topic roadmap featuring persistent dark/light mode switching, live filtering, async bookmarking/rating, and interactive video/PDF modals.",
        techStack: ["JavaScript", "HTML", "CSS", "Bootstrap", "Flask"],
        highlights: [
          "Created responsive student dashboards and topic roadmaps with persistent dark/light theme switching and live filtering.",
          "Implemented asynchronous JavaScript API calls for bookmarking, rating, and tracking study progress in real time.",
          "Built interactive video/PDF modals and visual progress summaries for tracking subject completion.",
        ],
        github: "https://github.com/Coder-sai2004/Personalized_Academic_Resource_Recommendation_System",
        liveDemo: "https://personalized-academic-resource.onrender.com",
        image: "asset:resourceRecImg",
        featured: true,
        year: "2026",
        visible: true,
      },
      QUIZ_APP_HIDDEN,
    ],
    contactAvailability: ["Frontend Development", "React.js & JavaScript", "UI Engineering"],
  }),

  makePreset({
    id: "software-engineer-swe",
    name: "Software Engineer (SDE / Python & React)",
    roles: [
      "Software Engineer",
      "Full Stack & DSA Problem Solver",
      "Python, Flask & React Developer",
    ],
    summary:
      "Final-year Computer Science Engineering student with hands-on experience building software applications using Python, Flask, REST APIs, React.js, and PostgreSQL. Strong foundation in Data Structures & Algorithms, Object-Oriented Programming, and problem-solving, with 1500+ coding problems solved across competitive programming platforms. Experienced in debugging multi-module systems, integrating APIs, and shipping ML-backed web applications through internships and end-to-end projects.",
    aboutRole: "Final-Year CSE Student | Software Engineering, DSA, Python, React & PostgreSQL",
    passions: [
      "Solved 1500+ DSA problems across LeetCode, CodeChef, and GeeksforGeeks with strong OOP & DBMS foundations.",
      "Engineered end-to-end web applications and Chrome extensions with Python, Flask, React.js, and PostgreSQL.",
      "Debugged multi-module systems and optimized API integrations across three engineering internships.",
    ],
    currentFocus: [
      "Data Structures, Algorithms & Problem Solving",
      "Software Engineering with Python, Flask & React.js",
      "Relational & NoSQL Databases (PostgreSQL, MongoDB Atlas)",
      "Multi-Module Debugging & API Integration",
    ],
    openTo:
      "Seeking Software Engineer / SDE roles where I can contribute strong DSA fundamentals, full-stack engineering skills, and clean maintainable code.",
    skills: [
      {
        category: "Languages",
        icon: "💻",
        visible: true,
        items: [
          skill("Python", "python"),
          skill("JavaScript", "javascript"),
        ],
      },
      {
        category: "Core Concepts",
        icon: "🧠",
        visible: true,
        items: [
          skill("Data Structures & Algorithms", "dsa"),
          skill("Object-Oriented Programming", "oop"),
          skill("DBMS", "dbms"),
          skill("Operating Systems", "os"),
          skill("Computer Networks", "networks"),
        ],
      },
      {
        category: "Web & Backend",
        icon: "🌐",
        visible: true,
        items: [
          skill("Flask", "flask"),
          skill("React.js", "react"),
          skill("HTML", "html5"),
          skill("CSS", "css3"),
          skill("REST APIs", "api"),
        ],
      },
      {
        category: "Databases",
        icon: "🗄️",
        visible: true,
        items: [
          skill("PostgreSQL", "postgresql"),
          skill("MongoDB Atlas", "mongodbatlas"),
          skill("SQL", "sql"),
          skill("SQLAlchemy", "sqlalchemy"),
        ],
      },
      {
        category: "AI, ML & Tools",
        icon: "🤖",
        visible: true,
        items: [
          skill("Scikit-learn", "sklearn"),
          skill("NLP", "nlp"),
          skill("TF-IDF", "tfidf"),
          skill("Gemini API", "gemini"),
          skill("Git", "git"),
          skill("GitHub", "github"),
          skill("VS Code", "vscode"),
        ],
      },
    ],
    experience: [EXP_VEDX_BASE, EXP_AIMS_BASE, EXP_HQL_BASE],
    projects: [
      {
        id: 1,
        title: "Fake Job Detection System",
        category: "Software Engineering / Python / ML",
        description:
          "AI-powered web application and Chrome extension detecting fraudulent job postings in real time using TF-IDF, Scikit-learn (>98% accuracy), Gemini AI, and website credibility scoring.",
        techStack: ["Python", "Flask", "Scikit-learn", "Gemini API"],
        highlights: [
          "Built an AI-powered web application and Chrome extension to detect fraudulent job postings and assess job legitimacy in real time.",
          "Implemented machine learning fraud classification using TF-IDF and Scikit-learn, achieving over 98% accuracy.",
          "Integrated Gemini AI, website credibility analysis, and social media presence checks to generate unified risk scores.",
          "Designed a clean risk-scoring dashboard to help users evaluate multiple indicators of job authenticity.",
        ],
        github: "https://github.com/Coder-sai2004/Fake_Job_Detection",
        liveDemo: "https://fake-job-detection-iuxn.onrender.com",
        image: "asset:fakeJobImg",
        featured: true,
        year: "2026",
        visible: true,
      },
      {
        id: 2,
        title: "Personalized Academic Resource Recommendation Platform",
        category: "Full Stack / Python / PostgreSQL",
        description:
          "Full-stack academic platform analyzing syllabus PDFs with NLP and Gemini AI, integrating YouTube and educational APIs with PostgreSQL SQLAlchemy ORM tracking.",
        techStack: ["Python", "Flask", "PostgreSQL", "SQLAlchemy", "Gemini AI"],
        highlights: [
          "Developed a full-stack academic platform that analyzes syllabus PDFs and recommends personalized study resources.",
          "Extracted and structured course topics from uploaded syllabi using NLP and Gemini AI.",
          "Integrated YouTube Data API and educational search APIs to fetch relevant videos, articles, and study PDFs.",
          "Built user authentication, interaction tracking, and a PostgreSQL database using SQLAlchemy ORM.",
        ],
        github: "https://github.com/Coder-sai2004/Personalized_Academic_Resource_Recommendation_System",
        liveDemo: "https://personalized-academic-resource.onrender.com",
        image: "asset:resourceRecImg",
        featured: true,
        year: "2026",
        visible: true,
      },
      QUIZ_APP_HIDDEN,
    ],
    contactAvailability: ["Software Engineering (SDE)", "Python & React", "Full Stack Systems"],
  }),

  makePreset({
    id: "ai-fullstack-developer",
    name: "AI-Integrated Full Stack Developer",
    roles: [
      "AI-Integrated Full Stack Developer",
      "LLM & Flask / React Engineer",
      "End-to-End AI Web Builder",
    ],
    summary:
      "Final-year Computer Science Engineering student building AI-integrated full-stack web applications using Python, Flask, React.js, HTML/CSS/JavaScript, PostgreSQL, Gemini API, and Scikit-learn. Experienced in end-to-end REST API architecture, responsive UIs, structured LLM workflows, and resilient ML fallback systems (1500+ coding problems solved).",
    aboutRole: "AI-Integrated Full Stack Developer | Gemini AI, Scikit-learn, Flask, React & PostgreSQL",
    passions: [
      "Combined Gemini AI structured workflows with Scikit-learn ML models and graceful fallback handling.",
      "Built end-to-end REST APIs, Chrome extensions (Manifest V3), scraping pipelines (BeautifulSoup, PyMuPDF), and responsive UIs.",
      "Backed full-stack AI systems with PostgreSQL, MongoDB Atlas, and 1500+ solved DSA problems.",
    ],
    currentFocus: [
      "Structured LLM Workflows & Gemini API Integration",
      "Resilient Hybrid ML + AI Fallback Architectures",
      "Full Stack Web (Python, Flask, React.js, PostgreSQL)",
      "Document Parsing (PyMuPDF), Scraping & Chrome Extensions",
    ],
    openTo:
      "Seeking AI-Integrated Full Stack or AI Application Engineer roles building practical, resilient LLM and ML-powered web products.",
    skills: [
      {
        category: "Full Stack Web",
        icon: "🌐",
        visible: true,
        items: [
          skill("Python", "python"),
          skill("Flask", "flask"),
          skill("React.js", "react"),
          skill("JavaScript", "javascript"),
          skill("HTML", "html5"),
          skill("CSS", "css3"),
          skill("Bootstrap", "css3"),
          skill("REST APIs", "api"),
        ],
      },
      {
        category: "AI & ML Integration",
        icon: "🤖",
        visible: true,
        items: [
          skill("Gemini API", "gemini"),
          skill("Scikit-learn", "sklearn"),
          skill("NLP", "nlp"),
          skill("TF-IDF", "tfidf"),
          skill("Hybrid Recommendation", "ml"),
          skill("Structured AI Output", "gemini"),
        ],
      },
      {
        category: "Databases & Scraping",
        icon: "🗄️",
        visible: true,
        items: [
          skill("PostgreSQL", "postgresql"),
          skill("MongoDB Atlas", "mongodbatlas"),
          skill("SQL", "sql"),
          skill("BeautifulSoup", "python"),
          skill("PyMuPDF", "python"),
          skill("Chrome Extension (MV3)", "api"),
          skill("CORS", "networks"),
        ],
      },
      {
        category: "Core CS & Tools",
        icon: "🧠",
        visible: true,
        items: [
          skill("Data Structures & Algorithms", "dsa"),
          skill("OOP", "oop"),
          skill("DBMS", "dbms"),
          skill("Git", "git"),
          skill("GitHub", "github"),
          skill("VS Code", "vscode"),
        ],
      },
    ],
    experience: [EXP_VEDX_BASE, EXP_AIMS_BASE, EXP_HQL_BASE],
    projects: [
      {
        id: 1,
        title: "Fake Job Detection System",
        category: "AI Full Stack / Flask / Gemini API",
        description:
          "Full-stack AI web application and Chrome extension combining a Scikit-learn ML classifier (>98% accuracy) with Gemini AI threat analysis and graceful fallback handling.",
        techStack: ["Python", "Flask", "Scikit-learn", "Gemini API", "HTML/CSS/JS"],
        highlights: [
          "Built a full-stack AI web application and Chrome extension to detect fraudulent job postings and compute legitimacy scores in real time.",
          "Combined a Scikit-learn ML classifier (>98% accuracy) with Gemini AI threat analysis and graceful fallback handling.",
          "Integrated website credibility checks, social presence evaluation, and a responsive risk-scoring dashboard.",
        ],
        github: "https://github.com/Coder-sai2004/Fake_Job_Detection",
        liveDemo: "https://fake-job-detection-iuxn.onrender.com",
        image: "asset:fakeJobImg",
        featured: true,
        year: "2026",
        visible: true,
      },
      {
        id: 2,
        title: "Personalized Academic Resource Recommendation Platform",
        category: "AI Full Stack / PostgreSQL / Hybrid ML",
        description:
          "AI-integrated learning platform with authentication, syllabus PDF upload, Gemini AI topic extraction, interactive Bootstrap/JS dashboard, and hybrid ML ranking.",
        techStack: ["Python", "Flask", "PostgreSQL", "Gemini AI", "Scikit-learn"],
        highlights: [
          "Developed an AI-integrated learning platform with authentication, syllabus PDF upload, and an interactive Bootstrap/JS dashboard.",
          "Used Gemini AI and NLP to extract structured course topics and connect YouTube and educational APIs for study materials.",
          "Implemented a PostgreSQL database (SQLAlchemy ORM) and hybrid ML ranking to personalize recommendations from user interactions.",
        ],
        github: "https://github.com/Coder-sai2004/Personalized_Academic_Resource_Recommendation_System",
        liveDemo: "https://personalized-academic-resource.onrender.com",
        image: "asset:resourceRecImg",
        featured: true,
        year: "2026",
        visible: true,
      },
      QUIZ_APP_HIDDEN,
    ],
    contactAvailability: ["AI Full Stack Development", "LLM Integration", "Python & React"],
  }),

  makePreset({
    id: "ai-ml-nlp-engineer",
    name: "AI / ML & NLP Engineer",
    roles: [
      "AI / ML & NLP Engineer",
      "Generative AI & Python Developer",
      "Data & Model Evaluation Engineer",
    ],
    summary:
      "Final-year Computer Science Engineering student with internship and project experience in machine learning, NLP, and generative AI using Python, Scikit-learn, TF-IDF, and Gemini API. Skilled in data preprocessing, feature engineering, imbalanced classification, cross-validation, and deploying ML-backed Flask systems (1500+ coding problems solved).",
    aboutRole: "AI / ML & NLP Engineer | Scikit-learn, TF-IDF, Gemini API & Flask ML Systems",
    passions: [
      "Built ML & NLP pipelines (Random Forest, Logistic Regression, TF-IDF) evaluated with ROC-AUC and Precision/Recall/F1.",
      "Applied threshold calibration for imbalanced classification alongside structured JSON extraction with Gemini API.",
      "Deployed production ML-backed Flask APIs and hybrid engagement ranking models with PostgreSQL.",
    ],
    currentFocus: [
      "Machine Learning, NLP & TF-IDF Pipelines (Scikit-learn)",
      "Imbalanced Classification & Model Evaluation (ROC-AUC, F1)",
      "Generative AI, Structured JSON Extraction & Prompt Engineering",
      "Deploying ML Systems with Python, Joblib, Flask & PostgreSQL",
    ],
    openTo:
      "Seeking Machine Learning Engineer, AI Engineer, or NLP / Data Science roles building and deploying intelligent models.",
    skills: [
      {
        category: "ML & NLP",
        icon: "🤖",
        visible: true,
        items: [
          skill("Scikit-learn", "sklearn"),
          skill("TF-IDF", "tfidf"),
          skill("NLP", "nlp"),
          skill("Random Forest & Logistic Regression", "ml"),
          skill("Feature Engineering & Tuning", "ml"),
        ],
      },
      {
        category: "Model Evaluation",
        icon: "📊",
        visible: true,
        items: [
          skill("ROC-AUC", "ml"),
          skill("Precision / Recall / F1", "ml"),
          skill("Threshold Calibration", "ml"),
        ],
      },
      {
        category: "Generative AI",
        icon: "✨",
        visible: true,
        items: [
          skill("Gemini API", "gemini"),
          skill("Structured JSON Extraction", "gemini"),
          skill("Prompt Engineering", "nlp"),
        ],
      },
      {
        category: "Data & Deployment",
        icon: "🐍",
        visible: true,
        items: [
          skill("Python", "python"),
          skill("Pandas", "python"),
          skill("NumPy", "python"),
          skill("Joblib", "python"),
          skill("Flask", "flask"),
          skill("REST APIs", "api"),
          skill("PostgreSQL", "postgresql"),
          skill("SQL", "sql"),
        ],
      },
      {
        category: "Core CS & Tools",
        icon: "🧠",
        visible: true,
        items: [
          skill("Data Structures & Algorithms", "dsa"),
          skill("OOP", "oop"),
          skill("Git", "git"),
          skill("GitHub", "github"),
        ],
      },
    ],
    experience: [EXP_VEDX_BASE, EXP_AIMS_BASE, EXP_HQL_BASE],
    projects: [
      {
        id: 1,
        title: "Fake Job Detection System",
        category: "ML / NLP / Generative AI",
        description:
          "ML and NLP fraud classification pipeline using TF-IDF feature extraction and Scikit-learn (>98% accuracy), tuned on imbalanced data with Gemini AI semantic threat analysis.",
        techStack: ["Python", "Scikit-learn", "TF-IDF", "NLP", "Gemini API", "Flask"],
        highlights: [
          "Built an ML and NLP fraud classification pipeline using TF-IDF feature extraction and Scikit-learn, achieving over 98% accuracy.",
          "Evaluated model performance on imbalanced job posting data and tuned classification thresholds to improve scam detection.",
          "Integrated Gemini AI for semantic threat analysis alongside website credibility and social presence scoring.",
          "Deployed the unified real-time risk scoring system through a Flask web application.",
        ],
        github: "https://github.com/Coder-sai2004/Fake_Job_Detection",
        liveDemo: "https://fake-job-detection-iuxn.onrender.com",
        image: "asset:fakeJobImg",
        featured: true,
        year: "2026",
        visible: true,
      },
      {
        id: 2,
        title: "Personalized Academic Resource Recommendation Platform",
        category: "Hybrid ML / NLP / Generative AI",
        description:
          "AI-powered recommendation engine combining TF-IDF similarity, a Scikit-learn engagement model, Gemini AI syllabus extraction, and PostgreSQL interaction tracking.",
        techStack: ["Python", "Scikit-learn", "NLP", "TF-IDF", "Gemini AI", "PostgreSQL"],
        highlights: [
          "Built an AI-powered recommendation engine combining TF-IDF similarity and a Scikit-learn engagement model to rank learning resources.",
          "Used NLP and Gemini AI to extract and organize structured academic topics from uploaded syllabus PDFs.",
          "Tracked user interactions (clicks, bookmarks, completions, ratings) in PostgreSQL to personalize study recommendations.",
        ],
        github: "https://github.com/Coder-sai2004/Personalized_Academic_Resource_Recommendation_System",
        liveDemo: "https://personalized-academic-resource.onrender.com",
        image: "asset:resourceRecImg",
        featured: true,
        year: "2026",
        visible: true,
      },
      QUIZ_APP_HIDDEN,
    ],
    contactAvailability: ["AI / ML Engineering", "NLP & Generative AI", "Python ML Systems"],
  }),

  makePreset({
    id: "web-ui-frontend-engineer",
    name: "Web UI / Frontend Engineer (HTML, CSS, JS & React)",
    roles: [
      "Web UI & Frontend Engineer",
      "React, JavaScript & Bootstrap Developer",
      "Interactive Web Interface Builder",
    ],
    summary:
      "Final-year Computer Science Engineering student with hands-on experience building responsive, interactive web interfaces using React.js, JavaScript, HTML, CSS, and Bootstrap. Experienced in consuming REST APIs, managing client-side state and DOM workflows, and collaborating with backend engineers, backed by 1500+ coding problems solved across competitive programming platforms.",
    aboutRole: "Web UI & Frontend Engineer | HTML, CSS, JavaScript, React.js & Bootstrap",
    passions: [
      "Designed multi-view web interfaces, responsive dashboards, dynamic visualizations, and custom dark/light themes.",
      "Built interactive modals, live search filters, and asynchronous JavaScript flows without page reloads.",
      "Developed Manifest V3 Chrome extension popups integrated cleanly with backend REST APIs.",
    ],
    currentFocus: [
      "HTML5, CSS3, Bootstrap & Responsive Web Design",
      "React.js & Asynchronous JavaScript (Fetch / AJAX)",
      "Client-Side DOM Workflows, localStorage & Chrome Extensions",
      "Interactive Dashboards & REST API Consumption",
    ],
    openTo:
      "Seeking Web UI / Frontend Engineer roles crafting fast, responsive, and user-friendly browser experiences.",
    skills: [
      {
        category: "Frontend Technologies",
        icon: "🎨",
        visible: true,
        items: [
          skill("HTML", "html5"),
          skill("CSS", "css3"),
          skill("JavaScript", "javascript"),
          skill("React.js", "react"),
          skill("Bootstrap", "css3"),
          skill("Responsive Web Design", "tailwind"),
        ],
      },
      {
        category: "Client-Side & APIs",
        icon: "🌐",
        visible: true,
        items: [
          skill("REST APIs", "api"),
          skill("Fetch / AJAX", "javascript"),
          skill("DOM Manipulation", "javascript"),
          skill("localStorage", "javascript"),
          skill("Chrome Extension (MV3)", "api"),
        ],
      },
      {
        category: "Backend & Databases",
        icon: "🗄️",
        visible: true,
        items: [
          skill("Python", "python"),
          skill("Flask", "flask"),
          skill("PostgreSQL", "postgresql"),
          skill("MongoDB Atlas", "mongodbatlas"),
          skill("SQL", "sql"),
        ],
      },
      {
        category: "Tools & Concepts",
        icon: "🔧",
        visible: true,
        items: [
          skill("Git", "git"),
          skill("GitHub", "github"),
          skill("VS Code", "vscode"),
          skill("Data Structures & Algorithms", "dsa"),
          skill("OOP", "oop"),
        ],
      },
    ],
    experience: [
      EXP_AIMS_BASE,
      {
        ...EXP_VEDX_BASE,
        achievements: [
          "Built and deployed end-to-end web applications powered by Flask and NLP pipelines for real-world problem solving.",
          "Collaborated on data preprocessing, feature engineering, and model evaluation using Python and Scikit-learn.",
        ],
      },
      EXP_HQL_BASE,
    ],
    projects: [
      {
        id: 1,
        title: "Fake Job Detection System — Web App & Chrome Extension",
        category: "Web UI / Chrome Extension",
        description:
          "Responsive multi-view web interface (Job Checker, Scan History, Accuracy, How It Works) with dynamic risk visualizations, explanation cards, and a Chrome extension popup.",
        techStack: ["HTML", "CSS", "JavaScript", "REST APIs", "Chrome Extension"],
        highlights: [
          "Built a responsive multi-view web interface (Job Checker, Scan History, Accuracy, How It Works) for real-time job scam detection.",
          "Implemented dynamic risk score visualizations, detailed explanation cards, and browser-based scan history with detail modals.",
          "Developed a Chrome extension popup using HTML, CSS, and JavaScript integrated with backend REST APIs.",
        ],
        github: "https://github.com/Coder-sai2004/Fake_Job_Detection",
        liveDemo: "https://fake-job-detection-iuxn.onrender.com",
        image: "asset:fakeJobImg",
        featured: true,
        year: "2026",
        visible: true,
      },
      {
        id: 2,
        title: "Personalized Academic Resource Recommendation Platform — Web UI",
        category: "Web UI / Bootstrap / JavaScript",
        description:
          "Responsive student learning interface with custom dark/light CSS themes, search filters, embedded video/document modals, learning analytics dashboard, and async tracking.",
        techStack: ["HTML", "CSS", "JavaScript", "Bootstrap", "Flask"],
        highlights: [
          "Designed a responsive student learning interface using Bootstrap, custom CSS themes (dark/light mode), and modular templates.",
          "Implemented interactive topic views, search filters, embedded video/document modals, and a learning analytics dashboard.",
          "Built asynchronous JavaScript interactions for bookmarking, rating, and tracking topic completion without page reloads.",
        ],
        github: "https://github.com/Coder-sai2004/Personalized_Academic_Resource_Recommendation_System",
        liveDemo: "https://personalized-academic-resource.onrender.com",
        image: "asset:resourceRecImg",
        featured: true,
        year: "2026",
        visible: true,
      },
      QUIZ_APP_HIDDEN,
    ],
    contactAvailability: ["Web UI Engineering", "Frontend Development", "React & JavaScript"],
  }),

  makePreset({
    id: "fullstack-web-developer",
    name: "Full Stack Web Developer (React, Flask & SQL/NoSQL)",
    roles: [
      "Full Stack Web Developer",
      "React, Python & Flask Engineer",
      "REST API & Database Developer",
    ],
    summary:
      "Final-year Computer Science Engineering student experienced in full-stack web development using React.js, HTML, CSS, JavaScript, Python, Flask, REST APIs, and PostgreSQL/MongoDB Atlas. Strong foundation in DSA and OOP (1500+ coding problems solved), with proven ability to build responsive interfaces, design modular server-side APIs, and resolve frontend-backend integration issues.",
    aboutRole: "Full Stack Web Developer | React.js, Python, Flask, PostgreSQL & MongoDB Atlas",
    passions: [
      "Built end-to-end web platforms featuring authentication, responsive dark/light UIs, and PostgreSQL data management.",
      "Designed modular server-side Flask REST APIs with CORS and ML/AI integrations.",
      "Resolved frontend-backend integration issues across internships, reducing API errors by 30%.",
    ],
    currentFocus: [
      "Full Stack Web Architecture (React.js, Python, Flask)",
      "Relational & NoSQL Databases (PostgreSQL, MongoDB Atlas, SQL)",
      "Modular REST APIs & Frontend-Backend Integration",
      "DSA, OOP & DBMS Fundamentals",
    ],
    openTo:
      "Seeking Full Stack Web Developer roles building end-to-end applications across responsive React/JS frontends, Flask/Node APIs, and SQL/NoSQL databases.",
    skills: [
      {
        category: "Frontend",
        icon: "🎨",
        visible: true,
        items: [
          skill("React.js", "react"),
          skill("JavaScript", "javascript"),
          skill("HTML", "html5"),
          skill("CSS", "css3"),
          skill("Bootstrap", "css3"),
        ],
      },
      {
        category: "Backend & APIs",
        icon: "⚙️",
        visible: true,
        items: [
          skill("Python", "python"),
          skill("Flask", "flask"),
          skill("REST APIs", "api"),
          skill("CORS", "networks"),
        ],
      },
      {
        category: "Databases & ORM",
        icon: "🗄️",
        visible: true,
        items: [
          skill("PostgreSQL", "postgresql"),
          skill("MongoDB Atlas", "mongodbatlas"),
          skill("SQL", "sql"),
        ],
      },
      {
        category: "AI, Data & Core CS",
        icon: "🧠",
        visible: true,
        items: [
          skill("Gemini API", "gemini"),
          skill("Scikit-learn", "sklearn"),
          skill("NLP", "nlp"),
          skill("TF-IDF", "tfidf"),
          skill("Data Structures & Algorithms", "dsa"),
          skill("OOP", "oop"),
          skill("DBMS", "dbms"),
          skill("Git", "git"),
          skill("GitHub", "github"),
          skill("VS Code", "vscode"),
        ],
      },
    ],
    experience: [EXP_AIMS_BASE, EXP_VEDX_BASE, EXP_HQL_BASE],
    projects: [
      {
        id: 2,
        title: "Personalized Academic Resource Recommendation Platform",
        category: "Full Stack Web / Python / PostgreSQL",
        description:
          "End-to-end academic web platform with user authentication, syllabus PDF uploads, responsive dark/light UI, progress analytics, Gemini AI + YouTube API, and PostgreSQL.",
        techStack: ["Python", "Flask", "PostgreSQL", "HTML", "CSS", "JavaScript"],
        highlights: [
          "Built an end-to-end academic web platform featuring user authentication, subject management, and syllabus PDF uploads.",
          "Developed a responsive, interactive UI with dark/light mode, topic views, bookmarking, ratings, and a progress analytics dashboard.",
          "Integrated Gemini AI, YouTube API, and NLP-based topic extraction to deliver personalized learning resources.",
          "Managed application data and user interaction history using PostgreSQL.",
        ],
        github: "https://github.com/Coder-sai2004/Personalized_Academic_Resource_Recommendation_System",
        liveDemo: "https://personalized-academic-resource.onrender.com",
        image: "asset:resourceRecImg",
        featured: true,
        year: "2026",
        visible: true,
      },
      {
        id: 1,
        title: "Fake Job Detection System",
        category: "Full Stack Web / Flask / Gemini API",
        description:
          "Full-stack web application and Chrome extension popup with scan history tracking, visual risk verdicts, and Flask REST APIs combining ML (>98% accuracy), Gemini AI, and website checks.",
        techStack: ["Python", "Flask", "HTML", "CSS", "JavaScript", "Gemini API"],
        highlights: [
          "Built a full-stack web application and Chrome extension popup for real-time job legitimacy checking and risk scoring.",
          "Created an interactive frontend dashboard with scan history tracking, detailed risk breakdowns, and clean visual verdicts.",
          "Powered backend analysis with Flask REST APIs combining a Scikit-learn ML model (>98% accuracy), Gemini AI, and website checks.",
        ],
        github: "https://github.com/Coder-sai2004/Fake_Job_Detection",
        liveDemo: "https://fake-job-detection-iuxn.onrender.com",
        image: "asset:fakeJobImg",
        featured: true,
        year: "2026",
        visible: true,
      },
      QUIZ_APP_HIDDEN,
    ],
    contactAvailability: ["Full Stack Web Development", "React & Flask", "PostgreSQL & MongoDB"],
  }),
];
