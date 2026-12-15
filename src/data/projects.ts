import type { Project, ProjectCategory } from "@/types/content";

export const categoryLabels: Record<ProjectCategory, string> = {
  ai: "Applied AI",
  backend: "Backend",
  "full-stack": "Full stack",
  systems: "Systems",
};

export const projects: Project[] = [
  {
    slug: "ai-incident-investigation-platform",
    title: "AI Incident Investigation Platform",
    summary:
      "An LLM-assisted platform that gathers evidence about a failed batch job and writes a report that cites it.",
    description:
      "A public rebuild, on synthetic data, of the incident investigation agent I started and led at Citi.",
    period: "2026",
    role: "Personal project",
    categories: ["ai", "backend"],
    featured: true,
    technologies: ["Python", "LangGraph", "FastAPI", "Spring Boot", "React", "PostgreSQL"],
    links: [
      {
        label: "Source",
        href: "https://github.com/ganeshpc/ai-incident-investigation-platform",
      },
    ],
    flow: [
      {
        title: "React UI",
        detail: "Where an engineer submits a failed job or workflow to investigate.",
      },
      {
        title: "Spring Boot API",
        detail: "Stores the investigation in PostgreSQL and collects evidence through connectors.",
      },
      {
        title: "Evidence sources",
        detail: "Scheduler history, application logs, Git history, release records, and runbooks.",
      },
      {
        title: "FastAPI + LangGraph",
        detail: "The Python service for the model workflow that turns evidence into a report.",
      },
    ],
    diagramCaption:
      "The planned shape. The API, the database, and the synthetic evidence connectors are built; the model workflow and the report screens are the next phases.",
    sections: [
      {
        heading: "Problem and context",
        paragraphs: [
          "When a batch job fails, the first hours go to digging: reading logs, checking the job's history, and finding out what was released recently. At Citi I started and led an LLM-powered agent that did that digging. In UAT it cut investigation time from 2–3 hours to about 10 minutes and found the correct root cause in 7 of 10 test failures.",
          "That code belongs to Citi. This repository rebuilds the idea in the open, on synthetic data, so the design can be read without a company boundary.",
        ],
      },
      {
        heading: "My contribution",
        paragraphs: [
          "This is a personal project. I am designing and building all of it: the Spring Boot API, the evidence connectors, the Python AI service, and the React UI.",
        ],
      },
      {
        heading: "System architecture",
        paragraphs: [
          "An engineer submits a failed batch job or workflow. The Spring Boot API stores the investigation in PostgreSQL, with the schema managed by Flyway, and collects evidence from several sources through connectors. Each connector runs on fixtures by default and can be switched to a documented read-only API once one is configured.",
          "A separate Python service, built with FastAPI and LangGraph, runs the model workflow: build a timeline from the evidence, then write a report that cites that evidence and says what is still uncertain.",
        ],
      },
      {
        heading: "Key engineering decisions",
        paragraphs: [],
        decisions: [
          {
            title: "Read-only by design",
            body: "The platform never starts, stops, or repairs a job, and it does not change case state. It investigates and reports.",
          },
          {
            title: "Every claim cites evidence",
            body: "The report points back to the log lines, job runs, and releases it used, and states what it could not confirm.",
          },
          {
            title: "Synthetic data says so",
            body: "A synthetic adapter must label itself synthetic, and it is never described as a vendor integration.",
          },
          {
            title: "Java for the record, Python for the model",
            body: "The system of record stays in Spring Boot and PostgreSQL. The LLM workflow lives in Python, where the agent tooling is.",
          },
        ],
      },
      {
        heading: "Challenges and trade-offs",
        paragraphs: [
          "The model workflow and the report screens are still being built. I list them as in progress rather than describe them as done.",
          "A local run is not a production-readiness claim, and the platform does not watch production or open incidents by itself.",
        ],
      },
      {
        heading: "Results",
        paragraphs: [
          "The numbers above are from the Citi agent in UAT. This public rebuild has no published accuracy or timing figures yet.",
        ],
      },
    ],
  },
  {
    slug: "distributed-workflow-engine",
    title: "Distributed Workflow Engine",
    summary:
      "A Java workflow engine that keeps a multi-step order saga durable across process restarts.",
    description:
      "Orchestrates a linear order saga with PostgreSQL as the source of truth, a worker process, and Kafka as transport.",
    period: "2026",
    role: "Personal project",
    categories: ["systems", "backend"],
    featured: true,
    technologies: ["Java", "Spring Boot", "PostgreSQL", "Kafka", "Docker"],
    links: [
      {
        label: "Source",
        href: "https://github.com/ganeshpc/distributed-workflow-engine",
      },
    ],
    flow: [
      {
        title: "Engine",
        detail: "Admits a workflow, commits each transition, and answers status queries.",
      },
      {
        title: "PostgreSQL",
        detail: "Stores the instance, the steps, and an append-only history of events.",
      },
      {
        title: "Kafka",
        detail: "Carries work to the worker. It is transport, not the workflow record.",
      },
      {
        title: "Worker",
        detail: "Runs each activity. In this revision the activities are still canned stubs.",
      },
    ],
    diagramCaption:
      "The shape in the current revision: engine, Postgres, Kafka, and one worker. Replay and task-queue matching are not in this picture because they are not in this code.",
    sections: [
      {
        heading: "Problem and context",
        paragraphs: [
          "Multi-step business processes fail in the gaps between services. A payment can succeed and the next step never starts. After a restart, nobody can say where that process stopped without reading several logs.",
          "I wanted a durable record of what has happened and what is next, with the business work kept outside the engine.",
        ],
      },
      {
        heading: "My contribution",
        paragraphs: [
          "This is a personal project. I designed the orchestration model and implemented the engine, the worker, and the tests described in the repository.",
        ],
      },
      {
        heading: "System architecture",
        paragraphs: [
          "The current system runs an engine process and a worker process. PostgreSQL stores the workflow instance, its steps, and a history table named workflow_event. The worker has its own database. Kafka sits between the two processes.",
          "The first workflow is a linear ORDER saga: create order, reserve inventory, process payment, create shipment, send notification. The activity implementations are canned stubs. They do not check stock or talk to a card network.",
        ],
      },
      {
        heading: "Key engineering decisions",
        paragraphs: [],
        decisions: [
          {
            title: "Postgres holds the truth",
            body: "Kafka moves messages. The workflow record lives in PostgreSQL, where a transition can commit and a later query can read it.",
          },
          {
            title: "Commit before the next step",
            body: "Each transition commits before the next activity runs, in the same transaction as the history event.",
          },
          {
            title: "A required idempotency key",
            body: "Starting a workflow requires a key, so a retried POST does not create a second instance.",
          },
          {
            title: "Compensation is a walk backward",
            body: "A failure after completed steps walks those steps backward and ends as COMPENSATED. A failure with nothing to undo stays FAILED.",
          },
        ],
      },
      {
        heading: "Challenges and trade-offs",
        paragraphs: [
          "The product aim written in the repository is a Temporal-style system: deterministic replay of workflow code, task-queue matching, and worker SDKs. Those pieces are not in this revision. The history log is written. Current state is still stored on the instance and step rows, and GET reads those rows.",
          "I would rather describe that boundary clearly than call the current core a finished workflow product.",
        ],
      },
      {
        heading: "Results",
        paragraphs: [
          "I am not publishing performance numbers. Nothing in the repository measures throughput, latency, or a production workload.",
          "What the code currently demonstrates is admission of a workflow, persisted steps, a history log, and compensation of completed steps.",
        ],
      },
    ],
  },
  {
    slug: "deployer",
    title: "Deployer",
    summary:
      "A pipeline that builds a React repository from its GitHub URL and serves the result.",
    description:
      "Sign in, submit a repository URL, and a separate build service clones, builds, and stores the static output.",
    period: "2024",
    role: "Personal project",
    categories: ["systems", "full-stack"],
    featured: true,
    technologies: ["Node.js", "React", "Kafka", "PostgreSQL", "MongoDB", "AWS"],
    links: [
      {
        label: "Source",
        href: "https://github.com/ganeshpc/deployer",
      },
    ],
    flow: [
      {
        title: "Web app",
        detail: "The place a person signs in and submits a GitHub repository URL.",
      },
      {
        title: "API server",
        detail: "Accounts, projects, and deploy requests. Application data sits in PostgreSQL.",
      },
      {
        title: "Build server",
        detail: "Clones the repo, builds the React app, and uploads the output to S3.",
      },
      {
        title: "Logs and files",
        detail: "Build logs go to MongoDB. A reverse proxy serves the files back out of S3.",
      },
    ],
    diagramCaption:
      "The pipeline described in the repository. Kafka connects the API to the build. There is no public hosted URL for this project.",
    sections: [
      {
        heading: "Problem and context",
        paragraphs: [
          "Shipping a small React app still means clone, install, build, upload, and then find the logs. I wanted that path to start from a repository URL.",
        ],
      },
      {
        heading: "My contribution",
        paragraphs: [
          "I built Deployer as a personal project: the web app, the API, the build service, and the proxy that serves the finished files.",
        ],
      },
      {
        heading: "System architecture",
        paragraphs: [
          "A person signs in and submits a GitHub URL. The API server, written in Node.js, stores the account and the project in PostgreSQL and hands the build off. A build server receives that work over Kafka, clones the repository, builds the React app, and uploads the output to S3.",
          "Build logs go to MongoDB, also through Kafka, and the API shows them. A reverse proxy reads the static files back out of S3. The project description also names AWS ECS as the place those containers run.",
        ],
      },
      {
        heading: "Key engineering decisions",
        paragraphs: [],
        decisions: [
          {
            title: "The build is not inside the request",
            body: "Authentication and project records stay on the API. A long build runs in another process, so the request that started it can return.",
          },
          {
            title: "Two stores, on purpose",
            body: "PostgreSQL holds application data. MongoDB holds build logs. They change for different reasons.",
          },
          {
            title: "Kafka is the handoff",
            body: "The API publishes a build request. The build server consumes it. The same path carries logs back toward the API.",
          },
        ],
      },
      {
        heading: "Challenges and trade-offs",
        paragraphs: [
          "The documented scope is React applications. Support for other frameworks is written down as future work, not as something the pipeline does today.",
          "This is a repository, not a hosted product with customers. I am not describing uptime or a public deploy URL, because there isn't one.",
        ],
      },
      {
        heading: "Results",
        paragraphs: [
          "No usage or performance figures are published.",
          "The outcome I can state is the pipeline itself: a repository URL goes in, and a build, an S3 upload, and a log stream are what the design produces.",
        ],
      },
    ],
  },
];

export const projectFilters = [
  { id: "all", label: "All" },
  { id: "ai", label: "Applied AI" },
  { id: "backend", label: "Backend" },
  { id: "full-stack", label: "Full stack" },
  { id: "systems", label: "Systems" },
] as const;

export type ProjectFilter = (typeof projectFilters)[number]["id"];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}

export function filterProjects(filter: ProjectFilter) {
  if (filter === "all") return projects;
  return projects.filter((project) =>
    project.categories.includes(filter as ProjectCategory),
  );
}
