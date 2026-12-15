import { publicPath } from "@/lib/site";

/** First month of professional work. Experience figures count completed years from here. */
export const careerStart = { year: 2021, month: 1 } as const;

export const profile = {
  name: "Ganesh Chincholkar",
  givenName: "Ganesh",
  role: "Backend & Applied AI Engineer",
  location: "Pune, India",
  eyebrow: "Backend & Applied AI Engineer",
  headline: "Building reliable backends and applied AI.",
  email: "gnesh.pc@gmail.com",
  github: "https://github.com/ganeshpc",
  linkedin: "https://www.linkedin.com/in/ganeshpc8/",
  x: "https://x.com/ganesh_p_c",
  resumeUrl: publicPath("/resume.pdf"),
  availabilityNote: "Open to backend and applied AI roles.",
} as const;

export const education = {
  school: "Pune University",
  credential: "B.E., Computer Engineering",
  period: "August 2017 – June 2021",
} as const;

export const capabilities = [
  {
    title: "Backend & microservices",
    description:
      "Java/Spring Boot and Node.js microservices, REST APIs, and Spring Batch.",
    icon: "server",
  },
  {
    title: "Applied AI",
    description:
      "LLM-powered tools and agents in Python: incident investigation and AI-generated service plans.",
    icon: "sparkles",
  },
  {
    title: "Distributed systems",
    description:
      "Kafka, retries, idempotency, and saga compensation for work that has to survive a failure.",
    icon: "workflow",
  },
  {
    title: "Cloud & DevOps",
    description:
      "Docker, CI/CD on Linux, AWS, and file services for large uploads and downloads.",
    icon: "cloud",
  },
] as const;

/** Skill groups follow the résumé. */
export const skillGroups = [
  {
    title: "Languages",
    items: ["Java", "Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    title: "AI / LLM",
    items: ["LLM integration (Gemini)", "AI agents", "Agentic workflows", "Tool calling", "LangGraph", "FastAPI"],
  },
  {
    title: "Backend",
    items: ["Spring Boot", "Spring Batch", "JPA/Hibernate", "Node.js", "Express", "REST APIs", "Microservices"],
  },
  {
    title: "Data & messaging",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Firebase", "Kafka"],
  },
  {
    title: "Cloud & DevOps",
    items: ["Docker", "AWS (S3, ECS)", "CI/CD", "Jenkins", "Linux", "Git"],
  },
  {
    title: "Frontend & testing",
    items: ["React", "JUnit", "Jest"],
  },
] as const;

export const coursework = [
  "Engineering Mathematics I–III",
  "Data Structures and Algorithms",
  "Object Oriented Programming",
  "Advanced Data Structures",
  "Database Management Systems",
  "System Design",
] as const;
