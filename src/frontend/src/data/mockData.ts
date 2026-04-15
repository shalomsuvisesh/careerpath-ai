import type { CareerMatch, InterviewQuestion, LearningPhase } from "../types";

export const CAREER_PATHS: CareerMatch[] = [
  {
    id: "software-engineer",
    title: "Software Engineer",
    category: "Engineering",
    fitScore: 92,
    salaryMin: 95000,
    salaryMax: 165000,
    description:
      "Design and build scalable software systems. Work across the full stack, collaborate with product teams, and ship features that impact millions of users.",
    skills: [
      "JavaScript",
      "TypeScript",
      "React",
      "Node.js",
      "System Design",
      "Git",
    ],
    learningTime: "6–12 months",
  },
  {
    id: "data-scientist",
    title: "Data Scientist",
    category: "Data & Analytics",
    fitScore: 85,
    salaryMin: 90000,
    salaryMax: 155000,
    description:
      "Extract actionable insights from complex datasets. Build predictive models, run A/B experiments, and communicate data stories to stakeholders.",
    skills: [
      "Python",
      "SQL",
      "Machine Learning",
      "Statistics",
      "Pandas",
      "Tableau",
    ],
    learningTime: "8–14 months",
  },
  {
    id: "ux-designer",
    title: "UX Designer",
    category: "Design",
    fitScore: 78,
    salaryMin: 75000,
    salaryMax: 135000,
    description:
      "Create intuitive user experiences through research, wireframing, and prototyping. Bridge the gap between user needs and business goals.",
    skills: [
      "Figma",
      "User Research",
      "Prototyping",
      "Usability Testing",
      "Design Systems",
    ],
    learningTime: "5–10 months",
  },
  {
    id: "product-manager",
    title: "Product Manager",
    category: "Product",
    fitScore: 74,
    salaryMin: 100000,
    salaryMax: 170000,
    description:
      "Define product vision, prioritize roadmaps, and lead cross-functional teams to deliver high-impact features. The voice of the customer in engineering.",
    skills: [
      "Roadmapping",
      "Stakeholder Management",
      "Agile",
      "Analytics",
      "User Stories",
    ],
    learningTime: "6–12 months",
  },
  {
    id: "devops-engineer",
    title: "DevOps Engineer",
    category: "Engineering",
    fitScore: 81,
    salaryMin: 90000,
    salaryMax: 155000,
    description:
      "Automate infrastructure, optimize CI/CD pipelines, and ensure reliable deployments at scale. The backbone of modern software delivery.",
    skills: ["Docker", "Kubernetes", "CI/CD", "Terraform", "AWS", "Linux"],
    learningTime: "7–12 months",
  },
  {
    id: "ai-ml-engineer",
    title: "AI/ML Engineer",
    category: "AI & Machine Learning",
    fitScore: 88,
    salaryMin: 110000,
    salaryMax: 185000,
    description:
      "Build and deploy machine learning models at production scale. From data pipelines to model serving — you own the full ML lifecycle.",
    skills: [
      "Python",
      "PyTorch",
      "TensorFlow",
      "MLOps",
      "Data Engineering",
      "LLMs",
    ],
    learningTime: "10–18 months",
  },
  {
    id: "cybersecurity-analyst",
    title: "Cybersecurity Analyst",
    category: "Security",
    fitScore: 69,
    salaryMin: 85000,
    salaryMax: 145000,
    description:
      "Protect systems from threats, perform security audits, and respond to incidents. High demand, constant learning, and critical impact.",
    skills: [
      "Network Security",
      "SIEM",
      "Penetration Testing",
      "Incident Response",
      "OWASP",
    ],
    learningTime: "8–14 months",
  },
  {
    id: "cloud-architect",
    title: "Cloud Architect",
    category: "Cloud & Infrastructure",
    fitScore: 76,
    salaryMin: 120000,
    salaryMax: 200000,
    description:
      "Design enterprise-grade cloud architectures across AWS, Azure, and GCP. Lead cloud migrations and set infrastructure standards.",
    skills: [
      "AWS",
      "Azure",
      "GCP",
      "Architecture",
      "Cost Optimization",
      "Security",
    ],
    learningTime: "12–20 months",
  },
];

export const LEARNING_PHASES: LearningPhase[] = [
  {
    id: "phase-1",
    title: "Foundation Skills",
    level: "Beginner",
    modules: [
      {
        id: "m1-1",
        title: "Programming Fundamentals",
        duration: "3 weeks",
        completed: false,
        topics: [
          "Variables & Data Types",
          "Control Flow",
          "Functions",
          "OOP Basics",
        ],
        resources: [
          "The Odin Project",
          "freeCodeCamp JavaScript",
          "CS50 by Harvard",
        ],
      },
      {
        id: "m1-2",
        title: "Web Development Basics",
        duration: "4 weeks",
        completed: false,
        topics: [
          "HTML5 Semantics",
          "CSS Layouts & Flexbox",
          "Responsive Design",
          "Browser DevTools",
        ],
        resources: ["MDN Web Docs", "CSS-Tricks", "Frontend Mentor Challenges"],
      },
      {
        id: "m1-3",
        title: "Version Control & Collaboration",
        duration: "1 week",
        completed: false,
        topics: [
          "Git Fundamentals",
          "GitHub Workflows",
          "Branching Strategies",
          "Code Review",
        ],
        resources: [
          "Pro Git Book",
          "GitHub Learning Lab",
          "Atlassian Git Tutorials",
        ],
      },
    ],
  },
  {
    id: "phase-2",
    title: "Project Experience",
    level: "Intermediate",
    modules: [
      {
        id: "m2-1",
        title: "React & Modern JavaScript",
        duration: "6 weeks",
        completed: false,
        topics: [
          "React Hooks",
          "State Management",
          "TypeScript",
          "REST APIs",
          "Testing",
        ],
        resources: [
          "React Official Docs",
          "Epic React by Kent C. Dodds",
          "Josh W Comeau's CSS for JS Devs",
        ],
      },
      {
        id: "m2-2",
        title: "Backend Development",
        duration: "5 weeks",
        completed: false,
        topics: [
          "Node.js & Express",
          "Database Design",
          "REST vs GraphQL",
          "Authentication",
          "Deployment",
        ],
        resources: [
          "Node.js Best Practices",
          "PostgreSQL Tutorial",
          "Fullstack Open",
        ],
      },
    ],
  },
  {
    id: "phase-3",
    title: "Certification & Networking",
    level: "Advanced",
    modules: [
      {
        id: "m3-1",
        title: "System Design & Architecture",
        duration: "4 weeks",
        completed: false,
        topics: [
          "Scalability Patterns",
          "Microservices",
          "Caching Strategies",
          "CAP Theorem",
          "API Design",
        ],
        resources: [
          "System Design Primer",
          "Designing Data-Intensive Applications",
          "ByteByteGo Newsletter",
        ],
      },
      {
        id: "m3-2",
        title: "Cloud & DevOps Fundamentals",
        duration: "3 weeks",
        completed: false,
        topics: [
          "AWS Core Services",
          "Docker & Containers",
          "CI/CD Pipelines",
          "Infrastructure as Code",
        ],
        resources: [
          "AWS Free Tier",
          "Docker Official Docs",
          "GitHub Actions Docs",
        ],
      },
      {
        id: "m3-3",
        title: "Portfolio & Professional Branding",
        duration: "2 weeks",
        completed: false,
        topics: [
          "GitHub Portfolio",
          "Technical Writing",
          "LinkedIn Optimization",
          "Open Source Contribution",
        ],
        resources: [
          "Developer Portfolio Guide",
          "The Dev Community",
          "CNCF Contributing Guide",
        ],
      },
    ],
  },
  {
    id: "phase-4",
    title: "Job Readiness",
    level: "Expert",
    modules: [
      {
        id: "m4-1",
        title: "Interview Preparation",
        duration: "3 weeks",
        completed: false,
        topics: [
          "LeetCode Patterns",
          "Behavioral STAR Method",
          "System Design Interviews",
          "Salary Negotiation",
        ],
        resources: ["Neetcode.io", "Interviewing.io", "Levels.fyi"],
      },
      {
        id: "m4-2",
        title: "Job Search Strategy",
        duration: "2 weeks",
        completed: false,
        topics: [
          "Resume Optimization",
          "Networking on LinkedIn",
          "Cold Outreach Templates",
          "ATS Systems",
        ],
        resources: ["Teal HQ", "Kickresume", "LinkedIn Job Search Guide"],
      },
    ],
  },
];

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  // Behavioral (8)
  {
    id: "b1",
    category: "Behavioral",
    question:
      "Tell me about a time you had to handle a significant technical challenge under a tight deadline.",
    hint: "Use the STAR method: Situation, Task, Action, Result. Quantify the outcome.",
    bookmarked: false,
  },
  {
    id: "b2",
    category: "Behavioral",
    question:
      "Describe a situation where you disagreed with a team member. How did you resolve it?",
    hint: "Show empathy, active listening, and focus on a collaborative resolution rather than winning.",
    bookmarked: false,
  },
  {
    id: "b3",
    category: "Behavioral",
    question:
      "Give an example of when you had to learn a new technology quickly to complete a project.",
    hint: "Highlight your learning approach, the resources you used, and the successful outcome.",
    bookmarked: false,
  },
  {
    id: "b4",
    category: "Behavioral",
    question:
      "Tell me about a project you're most proud of and what made it successful.",
    hint: "Connect your personal contributions to measurable impact. Mention collaboration.",
    bookmarked: false,
  },
  {
    id: "b5",
    category: "Behavioral",
    question:
      "Describe a time you received critical feedback. How did you respond?",
    hint: "Show self-awareness, openness to growth, and specific steps you took to improve.",
    bookmarked: false,
  },
  {
    id: "b6",
    category: "Behavioral",
    question:
      "Tell me about a time you mentored or helped a junior colleague grow.",
    hint: "Focus on your approach to knowledge sharing and the positive impact on the team.",
    bookmarked: false,
  },
  {
    id: "b7",
    category: "Behavioral",
    question:
      "How do you prioritize competing tasks when everything seems urgent?",
    hint: "Mention frameworks like Eisenhower Matrix or MoSCoW. Emphasize communication with stakeholders.",
    bookmarked: false,
  },
  {
    id: "b8",
    category: "Behavioral",
    question:
      "Describe a time a project didn't go as planned. What did you learn?",
    hint: "Be honest about setbacks. Focus on accountability, adaptation, and the lessons learned.",
    bookmarked: false,
  },
  // Technical (7)
  {
    id: "t1",
    category: "Technical",
    question:
      "Explain the difference between synchronous and asynchronous programming. When would you use each?",
    hint: "Discuss event loops, callbacks, promises, async/await. Use real examples.",
    bookmarked: false,
  },
  {
    id: "t2",
    category: "Technical",
    question:
      "How would you design a URL shortener service that handles 1 billion requests per day?",
    hint: "Cover hashing strategy, database choice, caching layer, CDN, and rate limiting.",
    bookmarked: false,
  },
  {
    id: "t3",
    category: "Technical",
    question:
      "What is the difference between SQL and NoSQL databases? When would you choose one over the other?",
    hint: "Consider data structure, scalability needs, consistency requirements, and query patterns.",
    bookmarked: false,
  },
  {
    id: "t4",
    category: "Technical",
    question:
      "Explain RESTful API design principles and what makes an API well-designed.",
    hint: "Cover HTTP methods, status codes, versioning, pagination, authentication, and idempotency.",
    bookmarked: false,
  },
  {
    id: "t5",
    category: "Technical",
    question:
      "Walk me through how you would debug a production performance issue.",
    hint: "Describe your systematic approach: metrics, profiling, hypotheses, testing, and deployment.",
    bookmarked: false,
  },
  {
    id: "t6",
    category: "Technical",
    question: "What is your approach to writing maintainable, testable code?",
    hint: "Discuss SOLID principles, DRY, separation of concerns, unit vs integration testing.",
    bookmarked: false,
  },
  {
    id: "t7",
    category: "Technical",
    question:
      "Explain how you would implement authentication and authorization in a web application.",
    hint: "Cover JWT vs sessions, OAuth flows, RBAC, token refresh, and security best practices.",
    bookmarked: false,
  },
  // Situational (5)
  {
    id: "s1",
    category: "Situational",
    question:
      "If you joined a team with a large legacy codebase and no documentation, what would you do first?",
    hint: "Show initiative: map the system, talk to teammates, add tests before changing code.",
    bookmarked: false,
  },
  {
    id: "s2",
    category: "Situational",
    question:
      "Your manager asks you to implement a feature you believe is technically unsafe. How do you handle it?",
    hint: "Demonstrate how you'd raise concerns with data, propose alternatives, and escalate if needed.",
    bookmarked: false,
  },
  {
    id: "s3",
    category: "Situational",
    question:
      "Halfway through a sprint, requirements change significantly. How do you manage this?",
    hint: "Discuss scope negotiation, stakeholder communication, and protecting team capacity.",
    bookmarked: false,
  },
  {
    id: "s4",
    category: "Situational",
    question:
      "You discover a critical security vulnerability in production. What steps do you take?",
    hint: "Cover immediate containment, notification chain, root cause analysis, and post-mortem.",
    bookmarked: false,
  },
  {
    id: "s5",
    category: "Situational",
    question:
      "Two senior engineers on your team have conflicting architectural opinions. How do you move forward?",
    hint: "Suggest a structured decision process: RFCs, proof-of-concept, and time-boxed evaluation.",
    bookmarked: false,
  },
];
