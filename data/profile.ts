export const profile = {
  name: "Yash Kumar",
  fullName: "Yash Kumar",
  title: "Full Stack Developer",
  tagline: "Full Stack Developer · Open Source Contributor",
  email: "yashkumar.967565@gmail.com",
  phone: "+91-8865872220",
  github: "https://github.com/coder-Yash886",
  githubHandle: "@coder-Yash886",
  linkedin: "https://www.linkedin.com/in/yash-kumar-2a7076325/",
  leetcode: "https://leetcode.com/u/Yk_coder886/",
  codechef: "https://www.codechef.com/users/yash886",
  resumeUrl: "/resume.pdf",
  ossSocietyUrl: "https://oss.akgec.ac.in",
  aboutPortfolio: {
    title: "About This Portfolio",
    welcome:
      "This is not a copy of anyone's desktop. Signal Desk is my own portfolio shell — a personal frequency where projects, code, and open source sit on one desk you can actually use.",
    journey:
      "It took me several hours to create, and the journey of building it was both challenging and fun — I absolutely loved the process!",
    future:
      "There's still a lot of room for improvement, and I'm planning to make this project open source so that others can use it, contribute, and help it grow.",
  },
  bookmarks: [
    { title: "GitHub", url: "https://github.com/coder-Yash886", desc: "Projects & open source" },
    { title: "LinkedIn", url: "https://www.linkedin.com/in/yash-kumar-2a7076325/", desc: "Professional profile" },
    { title: "LeetCode", url: "https://leetcode.com/u/Yk_coder886/", desc: "280+ DSA problems" },
    { title: "CodeChef", url: "https://www.codechef.com/users/yash886", desc: "2★ · 300+ problems" },
    { title: "Resume", url: "/resume.pdf", desc: "Download PDF" },
  ],
  location: "Ghaziabad, U.P., India",
  college: "Ajay Kumar Garg Engineering College",
  education: "B.Tech Computer Science & Information Technology",
  educationYears: "Aug 2024 – May 2028",
  year: "3rd-year",
  githubStats: {
    publicRepos: 51,
    followers: 21,
    mergedPrs: 30,
    leetcodeSolved: "280+",
    codechefRating: "2★ (1458)",
    codechefSolved: "300+",
  },
  about: {
    intro:
      "Hey! I am Yash. I am a 3rd-year B.Tech CSIT student at Ajay Kumar Garg Engineering College, with hands-on experience in backend and full-stack development.",
    body:
      "I've built projects like Nexora AI, an AI-powered video meeting platform, Maanak Mitra, an AI compliance copilot for Indian Standards, TaskFlow, a Dockerized REST API deployed on AWS EC2, and Brain-Dock. I actively contribute to open-source projects including OWASP cve-lite-cli, OSRF's homebrew-simulation & gz-cmake, Sugar Labs Music Blocks, HSF Phoenix, and PEcAn.",
    achievements:
      "I've solved 280+ LeetCode problems, 300+ CodeChef problems, achieved a 2★ CodeChef rating (1458), and merged 30+ open-source PRs across global organizations.",
    closing:
      "I've attached my resume for your consideration. I'd love the opportunity to discuss how I can contribute to your team.",
    thankYou: "Thank You!",
  },
  skills: [
    "TypeScript",
    "JavaScript",
    "Python",
    "C++",
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "FastAPI",
    "MongoDB",
    "PostgreSQL",
    "REST APIs",
    "WebSockets",
    "JWT",
    "Docker",
    "Git",
  ],
  projects: [
    {
      slug: "nexora-ai",
      name: "Nexora AI",
      folderLabel: "Nexora AI",
      description:
        "Nexora AI is your AI-powered video meeting platform. Create custom AI agents with tailored instructions, join HD video calls powered by Stream, ask questions by voice or text during meetings with Gemini, and get AI-generated summaries, transcripts, and recording playback after every call. Supports email, Google, and GitHub authentication.",
      github: "https://github.com/coder-Yash886/Nexora-AI",
      liveUrl: "https://nexora-ai-1qwb.vercel.app/",
      tags: [
        "Next.js",
        "TypeScript",
        "tRPC",
        "Drizzle ORM",
        "Neon PostgreSQL",
        "Stream SDK",
        "Google Gemini",
        "Inngest",
        "Vercel",
      ],
    },
    {
      slug: "maanak-mitra",
      name: "Maanak Mitra (मानक मित्र)",
      folderLabel: "Maanak Mitra",
      description:
        "Maanak Mitra (मानक मित्र) is an AI-powered regulatory intelligence and compliance copilot developed for Smart India Hackathon 2026 (Problem Statement ID: SIH26107, Ministry of Consumer Affairs — Bureau of Indian Standards). Designed to empower 6.3+ Crore MSMEs and manufacturers across India with intelligent standard discovery over 24,000+ Indian Standards (IS) using hybrid RAG (Dense BGE-M3 + BM25) and zero-hallucination catalog validation. Features a synchronized split-screen Gazette viewer with cited clause highlighting, a 5-step interactive certification wizard (ISI Mark vs CRS), Bhashini ULCA multilingual Indic voice copilot (Hindi, Tamil, etc.), and India ↔ Export equivalence mapping (ISO, IEC, ASTM).",
      github: "https://github.com/raj-krr/maanak-mitra",
      liveUrl: "https://www.maanak-mitra.me/",
      tags: [
        "FastAPI",
        "Python",
        "Next.js",
        "TypeScript",
        "Hybrid RAG",
        "BGE-M3",
        "Qdrant",
        "PostgreSQL",
        "Bhashini ULCA",
        "Docker",
        "Tailwind CSS",
      ],
    },
    {
      slug: "portfolio-os",
      name: "Portfolio OS",
      folderLabel: "Portfolio OS",
      description:
        "Signal Desk is an original interactive portfolio — a personal operating shell with a generated radar wallpaper, draggable windows, a console, and a project archive. Built with Next.js, TypeScript, Tailwind CSS v4, and Zustand.",
      github: "https://github.com/coder-Yash886/portfolio-os",
      liveUrl: "https://yashkumar.me",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand", "Framer Motion", "Vercel"],
    },
    {
      slug: "secure-task-api",
      name: "TaskFlow — Secure Task API",
      folderLabel: "TaskFlow API",
      description:
        "Production-ready multi-tenant RESTful backend API for managing collaborative projects and tasks with JWT & Bcrypt authentication, Zod validation, atomic status audit history, Vitest/automated tests, Docker, GitHub Actions CI/CD, and AWS EC2 + Nginx SSL deployment with Neon PostgreSQL.",
      github: "https://github.com/coder-Yash886/Secure-Task-Management-API",
      liveUrl: "https://secure-task.yashkumar.me",
      tags: [
        "Node.js",
        "Express",
        "PostgreSQL",
        "JWT",
        "Docker",
        "AWS EC2",
        "CI/CD",
        "Nginx",
      ],
    },
    {
      slug: "repoguide-openpath",
      name: "RepoGuide (OpenPath)",
      folderLabel: "RepoGuide",
      description:
        "AI Open-Source Companion built for Hacktoberfest Hack Day Delhi x Braveon AI. Accepts any public GitHub repository URL and generates instant onboarding guides, bird's-eye architecture maps, and verified local setup steps in English, Hindi, or Hinglish using Python and DigitalOcean Gradient AI.",
      github: "https://github.com/coder-Yash886/OpenPath",
      liveUrl: "",
      tags: ["Python", "Streamlit", "LLM", "GitHub API", "Open Source"],
    },
    {
      slug: "support-ticket-dashboard",
      name: "Support Ticket Dashboard",
      folderLabel: "Support Desk",
      description:
        "High-performance, resilient support ticket dashboard built with Next.js App Router, React 19, Redux Toolkit, Tailwind CSS, and Vitest. Handles large datasets, optimistic UI mutations with rollback, chaos-resilient API handling, and real-time live polling.",
      github: "https://github.com/coder-Yash886/Support-Ticket-Assignment",
      liveUrl: "https://support-ticket-assignment.vercel.app",
      tags: ["Next.js", "React 19", "TypeScript", "Redux Toolkit", "Tailwind CSS", "Vitest"],
    },
    {
      slug: "chatify",
      name: "Chatify",
      folderLabel: "Chatify",
      description:
        "Real-time full-stack chat application built with React, TypeScript, Express 5, and WebSockets (ws). Features JWT + OTP email verification, direct messaging, friend management, message replies & reactions, image sharing, read receipts, and live online/offline status.",
      github: "https://github.com/coder-Yash886/Chatify",
      liveUrl: "https://chatify-29am.vercel.app/",
      tags: ["React", "TypeScript", "Express", "WebSockets", "MongoDB", "JWT", "Tailwind CSS"],
    },
    {
      slug: "brain-dock",
      name: "Brain-Dock",
      folderLabel: "Brain-Dock",
      description:
        "Brain-Dock is a full-stack second brain app to save, organize, and share your knowledge — tweets, links, videos, and documents — all in one place. Features JWT & OTP authentication, custom tags, shareable brain links, and a responsive UI deployed on Vercel with a Node.js/Express backend on Render.",
      github: "https://github.com/coder-Yash886/Brain-dock",
      liveUrl: "https://brain-dock-eosin.vercel.app/",
      tags: [
        "React 19",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "Node.js",
        "Express",
        "MongoDB",
        "JWT",
        "Vercel",
        "Render",
      ],
    },
    {
      slug: "resqmap",
      name: "ResQMap",
      folderLabel: "ResQMap",
      description:
        "ResQMap (AidSync) is a unified disaster relief and resource management system that helps agencies, volunteers, and victims coordinate during emergencies. Includes an interactive relief map with React Leaflet, emergency alerts, resource analytics dashboard with Recharts, and JWT-based authentication.",
      github: "https://github.com/coder-Yash886/ResQMap",
      liveUrl: "https://res-q-map.vercel.app/",
      tags: [
        "React",
        "Vite",
        "Tailwind CSS",
        "React Leaflet",
        "Recharts",
        "Node.js",
        "Express",
        "MongoDB",
        "JWT",
      ],
    },
    {
      slug: "oss-society",
      name: "OSS Society Website",
      folderLabel: "OSS Society",
      description:
        "Official website for the Open Source Society — the college technical society at Ajay Kumar Garg Engineering College. Built to showcase society events, team information, and registration flows with a modern responsive frontend and backend APIs for event management.",
      github: "https://github.com/coder-Yash886/oss-site",
      liveUrl: "https://oss.akgec.ac.in",
      tags: ["React", "Next.js", "Node.js", "Express", "MongoDB", "REST APIs", "JWT"],
    },
    {
      slug: "owasp-cve-lite",
      name: "OWASP cve-lite-cli",
      folderLabel: "cve-lite-cli",
      description:
        "Open-source contributions to OWASP's cve-lite-cli — a fast dependency vulnerability & CVE scanner. Merged 18+ pull requests spanning Yarn Berry workspace fixes, credential stripping, CLI validation, npm registry publish-date reports, --debug/--create-pr flags, and lockfile fixtures.",
      github: "https://github.com/OWASP/cve-lite-cli",
      liveUrl: "",
      tags: ["Open Source", "OWASP", "CLI", "TypeScript", "GitHub"],
    },
  ],
  experience: [
    {
      role: "Backend Developer",
      org: "Open Source Society",
      orgUrl: "https://oss.akgec.ac.in",
      period: "Jan 2025 — Present",
      location: "Ghaziabad, U.P.",
      points: [
        "Developed backend APIs using Node.js, Express.js, and MongoDB for event registration systems.",
        "Implemented JWT authentication, CRUD operations, and REST APIs for secure user management.",
        "Collaborated with team using Git, GitHub, and Postman for development and API testing.",
        "Built scalable APIs supporting 500+ registrations at peak traffic for college technical events.",
      ],
    },
    {
      role: "Open Source Contributor",
      org: "OSRF & Gazebo",
      orgUrl: "https://github.com/osrf/homebrew-simulation",
      period: "Sep 2026 — Present",
      location: "Remote",
      points: [
        "Contributed 4 merged PRs to osrf/homebrew-simulation and 1 merged PR to gazebosim/gz-cmake.",
        "Fixed ogre1.9 build on macOS 27 (Tahoe) by removing the deprecated AGL dependency (#3615).",
        "Implemented CI customization methods (ci_cmake_args, ci_pip_packages) and resolved Homebrew 7.0.0 sandbox test segfaults for gz-gui and gz-rendering.",
      ],
    },
    {
      role: "Open Source Contributor",
      org: "OWASP",
      orgUrl: "https://github.com/OWASP/cve-lite-cli",
      period: "May 2026 — Present",
      location: "Remote",
      points: [
        "Merged 18+ pull requests in OWASP cve-lite-cli for dependency scanning and CVE remediation.",
        "Shipped --debug JSONL diagnostics, --create-pr automated fixes, Yarn Berry workspace support, credential stripping, and publish-date reporting.",
        "Also contributing CVE detection modules to OWASP Nettacker.",
      ],
    },
  ],
  contributions: [
    {
      repo: "OWASP/cve-lite-cli",
      url: "https://github.com/OWASP/cve-lite-cli",
      prUrl:
        "https://github.com/OWASP/cve-lite-cli/pulls?q=is%3Apr+author%3Acoder-Yash886+is%3Amerged",
      mergedCount: 18,
      description:
        "18 merged PRs — Yarn Berry workspace fixes, credential stripping from resolved URLs, CLI validation (--rule, --search-depth), --debug/--create-pr flags, npm fix-version publish dates, and lockfile fixtures.",
      prs: [
        { label: "PR #1541 (Yarn Berry)", url: "https://github.com/OWASP/cve-lite-cli/pull/1541" },
        { label: "PR #1595 (URL Security)", url: "https://github.com/OWASP/cve-lite-cli/pull/1595" },
        { label: "PR #700 (Publish Dates)", url: "https://github.com/OWASP/cve-lite-cli/pull/700" },
        { label: "PR #518 (--create-pr)", url: "https://github.com/OWASP/cve-lite-cli/pull/518" },
      ],
    },
    {
      repo: "osrf/homebrew-simulation",
      url: "https://github.com/osrf/homebrew-simulation",
      prUrl:
        "https://github.com/osrf/homebrew-simulation/pulls?q=is%3Apr+author%3Acoder-Yash886+is%3Amerged",
      mergedCount: 4,
      description:
        "4 merged PRs — Fixed ogre1.9 macOS 27 (Tahoe) build by removing AGL dependency, added CI customization methods (ci_cmake_args, ci_pip_packages), and resolved Homebrew 7.0.0 sandbox test failures for gz-gui and gz-rendering.",
      prs: [
        { label: "PR #3615 (macOS 27 ogre1.9)", url: "https://github.com/osrf/homebrew-simulation/pull/3615" },
        { label: "PR #3574 (CI Methods)", url: "https://github.com/osrf/homebrew-simulation/pull/3574" },
        { label: "PR #3573 (gz-gui sandbox)", url: "https://github.com/osrf/homebrew-simulation/pull/3573" },
        { label: "PR #3572 (gz-rendering)", url: "https://github.com/osrf/homebrew-simulation/pull/3572" },
      ],
    },
    {
      repo: "sugarlabs/musicblocks",
      url: "https://github.com/sugarlabs/musicblocks",
      prUrl:
        "https://github.com/sugarlabs/musicblocks/pulls?q=is%3Apr+author%3Acoder-Yash886+is%3Amerged",
      mergedCount: 3,
      description:
        "3 merged PRs — Fixed missing-argument handling in semi-tone transpose block, NoArgError error-object handling in pitch/octave blocks, and While/Until loop exit-condition execution bugs.",
      prs: [
        { label: "PR #10409 (Transpose Fix)", url: "https://github.com/sugarlabs/musicblocks/pull/10409" },
        { label: "PR #10300 (NoArgError)", url: "https://github.com/sugarlabs/musicblocks/pull/10300" },
        { label: "PR #10081 (Loop Control)", url: "https://github.com/sugarlabs/musicblocks/pull/10081" },
      ],
    },
    {
      repo: "HSF/phoenix",
      url: "https://github.com/HSF/phoenix",
      prUrl:
        "https://github.com/HSF/phoenix/pulls?q=is%3Apr+author%3Acoder-Yash886+is%3Amerged",
      mergedCount: 2,
      description:
        "2 merged PRs — Enabled restoring removed geometries from detector configuration in the CERN/HEP Phoenix event display and fixed masterclass result-recorded mass units to emit in GeV.",
      prs: [
        { label: "PR #1058 (Geometry Restore)", url: "https://github.com/HSF/phoenix/pull/1058" },
        { label: "PR #1043 (GeV Mass Unit)", url: "https://github.com/HSF/phoenix/pull/1043" },
      ],
    },
    {
      repo: "gazebosim/gz-cmake",
      url: "https://github.com/gazebosim/gz-cmake",
      prUrl: "https://github.com/gazebosim/gz-cmake/pull/604",
      mergedCount: 1,
      description:
        "1 merged PR — Removed unused example_INSTALL_DIR from PREFIX_PATH in the Sanitizers CMake example.",
      prs: [
        { label: "PR #604 (Sanitizers CMake)", url: "https://github.com/gazebosim/gz-cmake/pull/604" },
      ],
    },
    {
      repo: "PecanProject/pecan",
      url: "https://github.com/PecanProject/pecan",
      prUrl: "https://github.com/PecanProject/pecan/pull/4117",
      mergedCount: 1,
      description:
        "1 merged PR — Conditionally applied plantStorageNInit default in SIPNET ecosystem model configuration.",
      prs: [
        { label: "PR #4117 (SIPNET Config)", url: "https://github.com/PecanProject/pecan/pull/4117" },
      ],
    },
    {
      repo: "PecanProject/sipnet",
      url: "https://github.com/PecanProject/sipnet",
      prUrl: "https://github.com/PecanProject/sipnet/pull/417",
      mergedCount: 1,
      description:
        "1 merged PR — Migrated configuration error printf calls to structured logError reporting in SIPNET.",
      prs: [
        { label: "PR #417 (logError Migration)", url: "https://github.com/PecanProject/sipnet/pull/417" },
      ],
    },
  ],
} as const;
