/**
 * Content for the About section. Kept separate from site.ts (global
 * identity/nav config) since this is narrative content specific to one
 * section, following the same data/component split used throughout the project.
 */

export const aboutParagraphs = [
  "I'm a software engineer who recently graduated with a Computer Science degree from DSATM. I enjoy building scalable software from frontend to deployment and turning ideas into polished, production-ready applications.",

  "Most recently, I built StockPilot AI, an AI-powered stock analysis platform designed as a complete full-stack product. It integrates multiple production APIs, real-time market data, authentication, portfolio tracking, and cloud deployment. Before that, I interned at Skyscanner, contributing to Android UI components and backend microservices, and later developed a secure MERN-based job portal during my internship at CodSoft.",

  "I enjoy the parts of engineering that transform an idea into a reliable product—designing clean architectures, building secure APIs, optimizing performance, and deploying scalable applications. I believe great software isn't just about shipping features; it's about creating systems that are dependable, maintainable, and enjoyable to use.",
] as const;

export const aboutFacts = [
  { label: "Based", value: "Bengaluru, India" },
  { label: "Focus", value: "Software Engineering & Applied AI" },
  { label: "Currently", value: "Open to Software Engineer roles" },
  { label: "Education", value: "BE CSE, DSATM · 8.89 CGPA" },
  { label: "Stack", value: "React/Next.js, FastAPI, Node.js, PostgreSQL" },
] as const;