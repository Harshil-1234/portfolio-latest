import avatarImg from '../assets/images/avatar.png';

const resumeData = {
  personal: {
    name: "Harshil Bansal",
    firstName: "Harshil",
    lastName: "Bansal",
    title: "Full-Stack Developer",
    tagline: "Building AI-powered products and scalable systems that deliver real impact",
    roles: [
      "Full-Stack Developer",
      "AI/LLM Engineer",
      "Backend Architect",
      "Problem Solver",
    ],
    bio: `I'm a full-stack developer at PwC (Client: Google) with a passion for building 
AI-powered platforms and scalable systems. I specialize in React, FastAPI, and LLM 
integrations — from designing reusable component architectures to orchestrating 
end-to-end AI pipelines with Gemini and LangChain.

Previously at Paytm, I worked on high-volume backend microservices with Spring Boot. 
I'm an ICPC Regionalist (Top 100), PwC Employee of the Quarter, and love shipping 
products that users actually care about.`,
    avatar: avatarImg,
    resumeUrl: "#",
    location: "Gurugram, India",
    email: "harshilbansal18@gmail.com",
    phone: "+91 8130210663",
  },

  social: {
    github: "https://github.com/Harshil-1234",
    linkedin: "https://www.linkedin.com/in/harshil-bansal-161949220/",
    twitter: "https://x.com/Readdio",
    email: "mailto:harshilbansal18@gmail.com",
  },

  stats: [
    { label: "Years Experience", value: 2 },
    { label: "Projects Shipped", value: 10 },
    { label: "Technologies", value: 20 },
    { label: "CGPA", value: 9.13 },
  ],

  skills: [
    {
      category: "Core Engineering",
      items: ["DSA", "System Design", "C++", "Python", "Java", "JavaScript", "SQL", "REST APIs"],
    },
    {
      category: "Backend & Platforms",
      items: ["FastAPI", "Spring Boot", "Microservices", "API Design", "MongoDB", "Firebase"],
    },
    {
      category: "AI & LLM Integration",
      items: ["Gemini LLM", "HuggingFace Transformers", "LangChain", "LangGraph", "TensorFlow", "PyTorch"],
    },
    {
      category: "Frontend & UI",
      items: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3", "Framer Motion"],
    },
    {
      category: "Cloud & DevOps",
      items: ["Docker", "Google Cloud Platform", "Azure", "Git/GitHub", "Postman"],
    },
  ],

  experience: [
    {
      company: "PricewaterhouseCoopers (Client: Google)",
      role: "Full Stack Developer (Specialist)",
      duration: "June 2025 — Present",
      location: "Gurugram",
      description: [
        "Owned frontend architecture for an AI-powered invoice validation platform, designing 30+ reusable React components aligned with Google's design system, maintaining 99.9% uptime",
        "Drove end-to-end implementation of an LLM-powered validation system using Gemini LLM and FastAPI, transforming a month-long manual workflow into an automated pipeline completing in hours with 90%+ accuracy",
        "Refactored performance-critical C++ components in Google Search internal tooling, reducing query latency by 12% across high-traffic engineering queries",
      ],
    },
    {
      company: "PricewaterhouseCoopers (Client: Google)",
      role: "Software Engineering Intern",
      duration: "January 2025 — May 2025",
      location: "Gurugram",
      description: [
        "Contributed to the AI-powered invoice validation platform during internship phase",
        "Built reusable React components and integrated frontend with FastAPI backend services",
        "Gained hands-on experience with Google's internal design system and production workflows",
      ],
    },
    {
      company: "Paytm",
      role: "Backend Developer Intern",
      duration: "July 2023 — September 2023",
      location: "Noida",
      description: [
        "Developed Spring Boot microservices for Paytm's task assignment engine, supporting high-volume transaction workflows",
        "Optimized SQL queries and backend processing logic, improving API response times by 20%",
        "Collaborated with senior engineers to integrate backend services with the Android application",
      ],
    },
  ],

  projects: [
    {
      title: "Readdio — AI-Powered News App",
      description:
        "Co-built and launched a production Android app delivering AI-generated summaries, quizzes, and interactive Q&A for UPSC-focused current affairs. Processes 800+ articles/day with live Play Store releases.",
      tech: ["Flutter", "FastAPI", "LangChain", "Supabase", "GCP", "Firebase"],
      github: "https://github.com/Harshil-1234",
      live: "https://play.google.com/store",
      featured: true,
      image: "readdio",
    },
    {
      title: "Emotunes — Personal Music Recommender",
      description:
        "Built a real-time emotion recognition pipeline using CNN-based facial detection to classify user emotions from live camera input, integrated with Spotify API for personalized playlist generation.",
      tech: ["React", "Python", "Flask", "Deep Learning", "Spotify API", "CNN"],
      github: "https://github.com/Harshil-1234",
      live: null,
      featured: true,
      image: "emotunes",
    },
  ],

  education: [
    {
      degree: "B.Tech in Information Technology",
      school: "USICT, GGSIPU",
      year: "2021 — 2025",
      gpa: "9.13/10",
    },
  ],

  achievements: [
    "PwC Employee of the Quarter (2025) — Recognized for AI platform development and PMO contributions",
    "ICPC Amritapuri Regionals (2023) — Ranked Top 100 out of 3,500 teams",
    "IEEE Tech Lead — Led technical initiatives for IEEE student chapter (Sep 2023 – Jan 2024)",
  ],

  chatbot: {
    greeting:
      "Hey there! 👋 I'm Harshil's AI assistant. Ask me anything about his skills, experience, or projects!",
    suggestions: [
      "What are Harshil's top skills?",
      "Tell me about his experience at Google",
      "What projects has he built?",
      "What's his preferred tech stack?",
    ],
  },
};

export default resumeData;
