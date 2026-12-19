export const profile = {
  name: "Deepak Sen",
  handle: "Deepaksenhacker",
  title: "MERN Stack Developer | Full Stack Developer",
  bio: "Full Stack Developer building scalable web & mobile apps with Next.js, React, React Native, Node.js, PostgreSQL and MongoDB.",
  location: "Pali, Rajasthan, India",
  email: "care.deepaksen@gmail.com",
  phone: "+91 95878 13656",
  education: "BCA · 8.48 CGPA · Jai Narayan Vyas University",
};

// TODO: replace the YouTube link with your real channel URL.
export const socials = [
  { key: "github", label: "GitHub", href: "https://github.com/Deepaksenhacker" },
  { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/Deepakinfosoft" },
  { key: "youtube", label: "YouTube", href: "https://www.youtube.com/results?search_query=Deepak+Sen" },
  { key: "mail", label: "Email", href: "mailto:care.deepaksen@gmail.com" },
  { key: "phone", label: "Call", href: "tel:+919587813656" },
];

export type Kind = "website" | "app";
export type Project = {
  slug: string; name: string; kind: Kind; tagline: string; description: string;
  problem: string; solution: string; features: string[]; tools: string[];
  live?: string; download?: string; video?: string; images?: string[]; client?: string; year: string;
};

export const projects: Project[] = [
  {
    slug: "docsaver-plus", name: "DocSaver Plus", kind: "website", year: "2026",
    tagline: "Save documents, never miss an expiry date.",
    description: "Document saver with a dashboard: store images and PDFs, set expiry dates and get reminder alerts before they lapse.",
    problem: "People keep IDs, licences, insurance and certificates scattered across phones and drawers, and miss renewals because nothing reminds them.",
    solution: "One secure dashboard to upload documents, set an expiry date for each, and receive reminder alerts before the deadline.",
    features: ["User authentication + email verification", "Save images and PDFs", "Set and update expiry dates", "Expiry alerts with reminders"],
    tools: ["nextjs", "react", "nodejs", "postgresql", "prisma", "tailwind"],
    live: "https://docsaverplus.in",
  },
  {
    slug: "pulse-chat", name: "Pulse Chat", kind: "app", year: "2026",
    tagline: "Real-time chat with social features.",
    description: "React Native chat app with authentication, messaging, social features and search.",
    problem: "Small communities need a fast, simple messenger with discovery and social features in one place.",
    solution: "A mobile chat app with login, live messages, user search and social features built on React Native.",
    features: ["User authentication", "Chat messages", "Social media features", "Search users and chats"],
    tools: ["reactnative", "react", "nodejs", "mongodb", "express"],
    download: "https://drive.google.com/file/d/1E39jTHmnTl2jDlMd-FvXvgOAKqNXNqzc/view?usp=sharing",
  },
  {
    slug: "weather-app", name: "Weather App", kind: "app", year: "2026",
    tagline: "Search any city, see the forecast.",
    description: "React Native weather app with API search, future forecast, and icon + image based details.",
    problem: "Weather apps are cluttered; people just want the forecast for a place they search.",
    solution: "A clean React Native app that searches a weather API and shows current and future weather with clear icons and images.",
    features: ["City search via weather API", "Future forecast", "Details with icons and images"],
    tools: ["reactnative", "javascript", "react"],
  },
  {
    slug: "jodhpur-mine-tech", name: "Jodhpur Mine Tech", kind: "website", year: "2026", client: "Company",
    tagline: "Company portfolio website.",
    description: "Live company portfolio website built with Next.js and the MERN stack.",
    problem: "The company had no web presence to show its work and win client trust.",
    solution: "A fast, responsive portfolio site that presents services and projects professionally.",
    features: ["Responsive Next.js site", "Company and services pages", "Deployed on Vercel"],
    tools: ["nextjs", "react", "nodejs", "mongodb", "tailwind", "vercel"],
    live: "https://jmtlive.vercel.app/",
  },
  {
    slug: "the-marshal-show", name: "The Marshal Show", kind: "website", year: "2026", client: "Client project",
    tagline: "Fashion show website for a client.",
    description: "Live event website for a fashion show, built and delivered for a client.",
    problem: "The client needed an online home for the show to present the event and attract audience.",
    solution: "A polished, responsive event website, delivered and live on Vercel.",
    features: ["Event showcase", "Responsive design", "Client delivery"],
    tools: ["nextjs", "react", "tailwind", "vercel"],
    live: "https://the-marshal-show.vercel.app/",
  },
];

// TODO: add your real games. Each entry gets a card with images, video and download buttons.
export const games = [
  { slug: "your-game", name: "Your Game Title", description: "Replace this with your game description.", platform: "Android / Windows",
    downloads: [{ label: "Download APK", href: "#" }, { label: "Download for Windows", href: "#" }], video: "", images: [] as string[], tools: ["unity"] },
];

export const toolGroups = [
  { title: "Frontend", items: ["react", "nextjs", "javascript", "html", "css", "tailwind", "framer", "redux"] },
  { title: "Backend & Databases", items: ["nodejs", "express", "postgresql", "mongodb", "prisma"] },
  { title: "Mobile", items: ["reactnative"] },
  { title: "Dev tools", items: ["git", "github", "postman", "vercel", "aws", "java", "python"] },
];

export const aiSkills = [
  { name: "Prompt engineering", note: "Clear specs and examples to get reliable output from LLMs" },
  { name: "AI-assisted development", note: "Claude, ChatGPT and Copilot for scaffolding, debugging and reviews" },
  { name: "LLM API integration", note: "Wiring AI features into Next.js and Node.js backends" },
  { name: "Debugging & optimisation", note: "Using AI to profile, refactor and test faster" },
];

export const experience = [
  { role: "Freelance Full Stack Developer", org: "OWS Pali · One Web Solv.", when: "Sep 2026 – Present",
    points: ["Designed, developed and delivered DocSaver Plus software and website solutions for clients.", "Full-stack work: frontend, backend integration, database management and responsive UI."] },
  { role: "Intern, Full Stack Development", org: "Devopsfarm, Jodhpur", when: "Dec 2025 – Aug 2026",
    points: ["Built responsive admin panels and user interfaces with Next.js, React.js and Tailwind CSS.", "Handled API integration and secure, scalable features with Node.js and PostgreSQL."] },
];

export const focus = [
  { title: "Product thinking", text: "Start from the user's problem, then pick the stack." },
  { title: "Secure authentication", text: "Email verification, protected routes and safe data handling." },
  { title: "Mobile + web together", text: "Next.js on the web, React Native on phones, one API." },
  { title: "Learning in public", text: "Building and teaching on YouTube as Deepak Sen." },
];

export const certificates = [
  "Full-Stack Web Developers and Back-End Developers — IBM SkillsBuild (2026)",
  "Introduction to Amazon EC2 — AWS Training & Certification (2026)",
  "The Ultimate Redux Course (Redux Toolkit) — Udemy (2026)",
  "Python Certification — GUVI / HCL",
  "Introduction to Programming Using Java",
  "Rajasthan State Certificate in Information Technology — Vardhman Mahaveer Open University",
];
