/**
 * Featured project data. Schema is intentionally richer than what's
 * currently rendered (features/stack are used now; description/links are
 * optional) so future projects — and a future project detail view — can
 * slot in without a redesign.
 *
 * `github`/`live` are left undefined where a public/live URL hasn't been
 * confirmed yet, rather than filled with a placeholder link. The card
 * component treats these as optional and only renders a link if present.
 */

export interface Project {
  slug: string;
  title: string;
  summary: string;

  description?: string;

  stack: string[];

  features?: string[];

  featured: boolean;

  github?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    slug: "stockpilot-ai",
    title: "StockPilot AI",
    summary: "AI-powered stock analysis and portfolio platform.",
    description:
      "A full-stack platform for tracking portfolios, analyzing market trends, and surfacing AI-generated investment insights through an interactive dashboard. Built end to end — auth, data layer, analytics, and deployment.",
    stack: [
      "Next.js",
      "FastAPI",
      "PostgreSQL",
      "Neon",
      "Vercel",
      "Railway",
    ],
    features: [
      "15+ REST APIs — auth, portfolios, market data, analytics, AI recommendations",
      "5+ dashboard modules — allocation, sector performance, P/L, investment analytics",
      "Production auth, CORS, and environment config across a split Vercel/Railway deploy",
    ],
    featured: true,
    github: "https://github.com/Karthikgs3/stockpilot-ai",
    live: "https://stockpilot-ai-nine.vercel.app/",
  },


{
  slug: "springboot-kubernetes-backend",

  title: "Spring Boot Kubernetes Backend",

  summary: "Containerized Spring Boot and PostgreSQL backend deployed on Kubernetes.",

  description:
    "A cloud-native backend application containerized with Docker and deployed to Kubernetes using Minikube. Implemented service discovery, 3-replica scaling, persistent PostgreSQL storage, Kubernetes Secrets, health probes, rolling updates, and self-healing.",

  stack: [
    "Java",
    "Spring Boot",
    "PostgreSQL",
    "Docker",
    "Kubernetes",
    "Minikube",
  ],

  features: [
    "Dockerized Spring Boot backend and deployed the image to a local Kubernetes cluster",
    "3-replica backend deployment with ClusterIP service discovery and rolling updates",
    "Persistent PostgreSQL storage using PVC, Kubernetes Secrets, and automated Pod recovery",
    "Startup, liveness, and readiness probes with REST API and database persistence validation",
  ],

  featured: true,

  github: "https://github.com/Karthikgs3/springboot-kubernetes-backend",
},


{
  slug: "ai-interview",
  title: "AI Interview Platform",
  summary:
    "Full-stack AI-powered interview preparation platform built with Next.js and FastAPI, providing personalized mock interviews, real-time feedback, and performance tracking for technical interview practice.",
  stack: [
    "Next.js",
    "FastAPI",
    "PostgreSQL",
    "Neon",
  ],
  featured: false,
  github: "https://github.com/Karthikgs3/ai_interview.git",
},


{
  slug: "flightscry",
  title: "Flightscry",
  summary:
    "Native Android flight itinerary application built with Kotlin using Skyscanner's Backpack design system, showcasing responsive mobile UI components and reusable interface patterns.",
  stack: [
    "Kotlin",
    "Android",
    "Backpack UI",
    "ConstraintLayout",
    "Material Design",
  ],
  featured: false,
  github: "https://github.com/Karthikgs3/Flightscry-SkyScanner",
},


{
  slug: "hoenscanner",
  title: "HoenScanner",
  summary:
    "Java-based Dropwizard microservice developed during the Skyscanner Software Engineering Virtual Experience, providing REST APIs to search hotels and car rentals with structured JSON responses.",
  stack: [
    "Java",
    "Dropwizard",
    "REST API",
    "Jetty",
    "Maven",
  ],
  featured: false,
  github: "https://github.com/Karthikgs3/HoenScanner-SkyScanner",
},

{
  slug: "lightviewer",
  title: "LightViewer",
  summary:
    "Cross-platform Flutter application integrated with AWS for secure document storage and sharing, featuring a semi-verification system to validate file authenticity using digital signatures.",
  stack: [
    "Flutter",
    "Dart",
    "AWS",
    "REST API",
    "Android",
  ],
  featured: false,
  github: "https://github.com/Karthikgs3/LightViewer",
},


];



