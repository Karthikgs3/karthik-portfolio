/**
 * Professional experience, fully data-driven. Add another entry by
 * copying an object — no component changes needed.
 *
 * `duration` and `achievements` are optional and omitted from rendering
 * when absent, rather than filled with invented dates or accomplishments.
 */

export type Experience = {
  id: string;
  role: string;
  company: string;
  duration?: string;
  summary: string;
  achievements?: string[];
};

export const experiences: Experience[] = [
{
  id: "innomatics",
  role: "Agentic AI Intern",
  company: "Innomatics Research Labs",
  duration: "Feb 2026 – May 2026",
  summary:
    "Worked on Generative AI applications using FastAPI, NLP, and Retrieval-Augmented Generation (RAG), building backend services and intelligent document-based assistants.",

  achievements: [
    "Developed a Retrieval-Augmented Generation (RAG) application using FastAPI, integrating PDF ingestion, text chunking, embeddings, vector search, and response generation.",
    "Implemented document processing pipelines with NLP techniques to extract, chunk, and prepare unstructured PDF data for semantic retrieval.",
    "Built backend APIs using FastAPI to support AI-powered document querying and retrieval workflows.",
    "Integrated ChromaDB as the vector database for embedding storage and semantic search, enabling context-aware responses.",
    "Designed a modular RAG architecture consisting of document ingestion, embedding generation, retrieval, routing, and Human-in-the-Loop (HITL) response handling.",
  ],
},
  {
  id: "skyscanner-forage",
  role: "Software Engineering Internship",
  company: "Skyscanner (Forage)",
  duration: "June 2025 – Sep 2025",
  summary:
    "Completed the Skyscanner Software Engineering Virtual Experience Program through Forage.",

  achievements: [
    "Built 2 production-style software engineering projects: an Android flight itinerary application and a Java Dropwizard microservice.",
    "Developed RESTful APIs and reusable mobile UI components using industry-standard engineering practices.",
    "Applied principles of microservice architecture, API design, and scalable application development.",
  ],
},
  {
    id: "deloitte-forage",
    role: "Technology Job Simulation",
    company: "Deloitte (Forage)",
  duration: "June 2025 – Sep 2025",
     summary:
    "Completed Deloitte's Technology Job Simulation through Forage, gaining practical exposure to software development workflows and real-world technology consulting scenarios.",

  achievements: [
    "Completed practical coding and software development tasks based on real-world client scenarios.",
    "Applied problem-solving and software engineering principles to deliver structured technical solutions.",
    "Strengthened understanding of professional development workflows and technology consulting practices.",
  ],
  },


{
  id: "codsoft",
  role: "Web Development Intern",
  company: "CodSoft",
  duration: "Apr 2025 – May 2025",
  summary:
    "Completed a Web Development Internship focused on building responsive full-stack web applications and strengthening practical software engineering skills.",

  achievements: [
    "Developed full-stack web applications using the MERN stack with responsive user interfaces.",
    "Implemented RESTful APIs, authentication workflows, and CRUD operations following modern web development practices.",
    "Applied Git-based version control and improved proficiency in frontend, backend, and database integration.",
  ],
}
];