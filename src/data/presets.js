import { DEFAULT_PORTFOLIO_DATA } from "../context/portfolioStore";

export const BUILT_IN_PRESETS = [
  {
    id: "upcoming-drive",
    name: "Upcoming Drive (Core CS / Support & Python)",
    isBuiltIn: true,
    content: {
      ...DEFAULT_PORTFOLIO_DATA,
      personalInfo: {
        ...DEFAULT_PORTFOLIO_DATA.personalInfo,
        name: "Tanuku Ram Sai",
        fullName: "Tanuku Ram Sai",
        availabilityText: "👋 2027 Batch CSE · Open for Opportunities",
        roles: [
          "Core CS & Technical Troubleshooting",
          "Python & SQL Developer",
          "Systems & Application Stability",
        ],
        intro:
          "Final-year Computer Science Engineering student (2027 batch) with a strong foundation in Computer Networks, Operating Systems, DBMS, and technical troubleshooting. Experienced through internships in analyzing application issues, identifying root causes to improve system stability, reducing integration errors, and documenting technical workflows.",
        email: "dcmeramsai003@gmail.com",
        location: "Kovvur, East Godavari, Andhra Pradesh",
        achievements: [
          { icon: "🎓", label: "B.Tech CSE · 9.03 CGPA" },
          { icon: "💻", label: "1500+ Coding Problems" },
          { icon: "🚀", label: "3 Internships" },
          { icon: "🛠️", label: "Python · SQL · Core CS" },
        ],
      },
      aboutData: {
        whoIAm: "Tanuku Ram Sai",
        role: "Final-Year CSE Student (2027 Batch) | Computer Networks, OS, DBMS & Python/SQL",
        introduction:
          "Final-year Computer Science Engineering student (2027 batch, CGPA 9.03/10) with a strong foundation in Computer Networks, Operating Systems, DBMS, and technical troubleshooting. Experienced through internships in analyzing application issues, identifying root causes to improve system stability, reducing integration errors, and documenting technical workflows. Strong analytical and problem-solving skills with 1500+ coding problems solved, alongside hands-on experience in Python, SQL, PostgreSQL, and collaborative team environments.",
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
      },
      skills: [
        {
          category: "Core Concepts",
          icon: "🧠",
          visible: true,
          items: [
            { name: "Computer Networks", icon: "networks", visible: true },
            { name: "Operating Systems", icon: "os", visible: true },
            { name: "DBMS", icon: "dbms", visible: true },
            { name: "Object-Oriented Programming", icon: "oop", visible: true },
            { name: "Data Structures & Algorithms", icon: "dsa", visible: true },
          ],
        },
        {
          category: "Languages & Databases",
          icon: "💻",
          visible: true,
          items: [
            { name: "Python", icon: "python", visible: true },
            { name: "JavaScript", icon: "javascript", visible: true },
            { name: "SQL", icon: "sql", visible: true },
            { name: "PostgreSQL", icon: "postgresql", visible: true },
          ],
        },
        {
          category: "Tools & APIs",
          icon: "🔧",
          visible: true,
          items: [
            { name: "Git", icon: "git", visible: true },
            { name: "GitHub", icon: "github", visible: true },
            { name: "VS Code", icon: "vscode", visible: true },
            { name: "REST APIs", icon: "api", visible: true },
            { name: "Gemini API", icon: "gemini", visible: true },
          ],
        },
        {
          category: "Web & ML Technologies",
          icon: "🌐",
          visible: true,
          items: [
            { name: "Flask", icon: "flask", visible: true },
            { name: "HTML", icon: "html5", visible: true },
            { name: "CSS", icon: "css3", visible: true },
            { name: "Scikit-learn", icon: "sklearn", visible: true },
            { name: "NLP", icon: "nlp", visible: true },
            { name: "Basic ML Concepts", icon: "ml", visible: true },
          ],
        },
      ],
      experience: [
        {
          id: 1,
          role: "Machine Learning Intern",
          company: "VedXlence",
          location: "Remote",
          duration: "May 2026 – July 2026",
          durationBadge: "Internship",
          techStack: ["Python", "Scikit-learn", "Flask", "NLP"],
          achievements: [
            "Analyzed datasets to identify patterns and build Python and Scikit-learn models through preprocessing, feature engineering, and evaluation.",
            "Developed and deployed end-to-end applications using Flask and NLP techniques to solve practical problems.",
          ],
          metrics: [
            { label: "Domain", value: "Python & ML" },
            { label: "Deployment", value: "Flask / NLP" },
            { label: "Focus", value: "Model Evaluation" },
          ],
          certificateUrl: "asset:vedxelenceCert",
          visible: true,
        },
        {
          id: 2,
          role: "MERN Stack Intern",
          company: "Aims Technologies",
          location: "Remote",
          duration: "May 2025 – July 2025",
          durationBadge: "Internship",
          techStack: ["REST APIs", "Backend Logic", "React.js", "JavaScript"],
          achievements: [
            "Analyzed and resolved API integration issues, optimizing backend logic and reducing API errors by 30%.",
            "Collaborated with frontend and backend teams to coordinate integration and ensure reliable application functionality.",
            "Built responsive user interface components to improve application usability.",
          ],
          metrics: [
            { label: "API Error Reduction", value: "30%" },
            { label: "Focus", value: "API Integration" },
            { label: "Collaboration", value: "Frontend & Backend" },
          ],
          certificateUrl: "asset:aimsCert",
          visible: true,
        },
        {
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
        },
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
        {
          ...DEFAULT_PORTFOLIO_DATA.projects[2],
          visible: false,
        },
      ],
      codingPlatforms: DEFAULT_PORTFOLIO_DATA.codingPlatforms.map((platform) =>
        platform.id === "codolio"
          ? {
              ...platform,
              stats: {
                ...platform.stats,
                problemsSolved: 1500,
              },
              achievements: [
                { icon: "💻", label: "1500+ Coding Problems Solved" },
                { icon: "🏆", label: "30+ Contests Tracked" },
              ],
            }
          : platform
      ),
      journey: [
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
          year: "2024",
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
          title: "Core CS, Troubleshooting & Full-Stack / AI Projects",
          description:
            "Pursuing Bachelor of Technology in Computer Science and Engineering (Expected May 2027, CGPA 9.03/10). Strengthened Computer Networks, OS, DBMS, Python, SQL, PostgreSQL, and solved 1500+ coding problems.",
          achievements: [
            "CGPA: 9.03 / 10 (Expected May 2027)",
            "1500+ Coding Problems Solved",
            "3 Technical & Software Internships",
          ],
          memories: [],
          images: [],
          favoriteMemory: "Solving 1500+ coding problems and resolving real production integration issues.",
          visible: true,
        },
      ],
      contactInfo: {
        email: "dcmeramsai003@gmail.com",
        location: "Kovvur, East Godavari, Andhra Pradesh",
        availability: [
          "Technical Troubleshooting",
          "Core CS & Systems",
          "Python & SQL Development",
        ],
        description:
          "Final-year Computer Science Engineering student (2027 batch, CGPA 9.03/10) with hands-on experience in technical troubleshooting, API integration, Python, SQL, and PostgreSQL. Feel free to reach out for drive interviews, roles, or collaborations!",
      },
    },
  },
];
