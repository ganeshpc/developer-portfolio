import type { Role } from "@/types/content";

/**
 * Dates, titles, and wording follow Ganesh Chincholkar's résumés
 * (career repo, resume/src). xAI and Citi overlap in 2026; both are listed.
 */
export const experience: Role[] = [
  {
    logo: "/logos/xai.svg",
    company: "xAI",
    title: "Fullstack Engineering Specialist (Independent Contractor)",
    start: "January 2026",
    end: "October 2026",
    location: "Remote",
    summary:
      "Evaluating AI-generated code for model training, alongside full-stack development work.",
    contributions: [
      "Evaluated AI-generated code and programming solutions for correctness, quality, and adherence to requirements, for AI model training and evaluation workflows.",
      "Reviewed programming responses for technical accuracy, implementation quality, and problem-solving approach.",
      "Worked on programming problems and solutions used in evaluation, alongside full-stack development work.",
    ],
  },
  {
    logo: "/logos/citi.svg",
    company: "Citi",
    title: "Java Fullstack Developer",
    start: "June 2025",
    end: "October 2026",
    location: "Pune, India",
    summary:
      "An LLM-powered incident investigation agent, a Kafka notification microservice, and a batch migration to Spring Batch.",
    contributions: [
      "Initiated and led an LLM-powered incident investigation agent (Python, Gemini) that correlates application logs, batch job history, and release data to find likely root causes of batch failures. In UAT it cut investigation time from 2–3 hours to about 10 minutes and found the correct root cause in 7 of 10 test failures.",
      "Initiated the migration of enterprise batch workloads from a licensed AIS Modeler tool to Spring Batch, designing a modular batch framework with scheduling, retries, and monitoring, and trained coworkers to migrate batch jobs.",
      "Owned an email notification microservice end to end, from design decisions to implementation: fault-tolerant processing of Kafka email events with retries, cutting failed notifications by 80%.",
      "Wrote and maintained unit tests (JUnit) for a large legacy Java codebase, with test strategies for tightly coupled classes that could not be refactored, so features could ship more safely.",
    ],
  },
  {
    logo: "/logos/siemens.svg",
    company: "Siemens Industry Software",
    title: "Software Engineer (Full Stack)",
    start: "July 2021",
    end: "June 2025",
    location: "Pune, India",
    summary:
      "An LLM-based service plan generator, 3D viewing, PLMX file generation, file services, and delivery.",
    contributions: [
      "Built an LLM-based service plan generator in Python: product data is supplied as context, the model proposes candidate service plans, and users pick one as a starting point and refine it, cutting the time users spent on service plans by 50%.",
      "Built a scalable React-based 3D file viewer, reducing infrastructure costs by 50% and load times by 40%.",
      "Developed a Spring Boot microservice for PLMX file generation, enabling scalable and resilient offline 3D visualization.",
      "Optimized 3D animation pipelines through efficient REST APIs and data handling, cutting load times from minutes to seconds.",
      "Engineered a Node.js and Express cache file server for large file uploads and downloads and metadata management, and created reusable 3D web components shared across multiple applications.",
      "Achieved 93% unit test coverage with Jest, reducing production issues by 60%. Dockerized services and built CI/CD pipelines on Linux, reducing deployment time by 70%.",
    ],
  },
  {
    logo: "/logos/inkoop.png",
    company: "Inkoop",
    title: "Fullstack Developer (Intern)",
    start: "January 2021",
    end: "June 2021",
    location: "Bangalore, India",
    summary:
      "Query snapshots, payments, and the REST APIs behind Draxlr, a data visualization product.",
    contributions: [
      "Built auto-updating query snapshots with BullMQ cron jobs in a microservices architecture for Draxlr.",
      "Integrated Stripe payments and raw query support for PostgreSQL and MongoDB.",
      "Designed and maintained backend REST APIs with Node.js and Express.",
    ],
  },
];
