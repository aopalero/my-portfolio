export interface ProjectMetric {
  value: string
  label: string
}

export interface CaseStudy {
  category: string
  tagline: string
  overview?: string
  problem: string
  solution?: string[]
  highlights: string[]
  metrics: ProjectMetric[]
  techStack?: string[]
  liveUrl?: string
  githubUrl?: string
  demoVideoUrl?: string
}

export interface Project {
  id: string
  title: string
  tagline?: string
  shortDescription: string
  image: {
    src: string
    alt: string
  }
  category: string
  techStack: string[]
  caseStudy: CaseStudy
  featured?: boolean
  liveUrl?: string
  githubUrl?: string
}

export type FeaturedProject = Project

export interface ProjectsSectionProps {
  projects?: Project[]
  isLoading?: boolean
  className?: string
}

/**
 * Curated list of 3 Featured Projects
 * Aligned with the approved UI/UX Design Specification (docs/designs/featured-projects/design-spec.md)
 */
export const featuredProjects: Project[] = [
  {
    id: "omniflow-ai",
    title: "OmniFlow AI",
    tagline: "Intelligent Multi-Agent Workflow Engine",
    category: "Full-Stack & Generative AI",
    shortDescription:
      "Autonomous platform orchestrating multi-LLM agents with real-time streaming workflows.",
    image: {
      src: "/images/project-preview.png",
      alt: "OmniFlow AI - Intelligent Multi-Agent Workflow Engine Interface",
    },
    techStack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "PostgreSQL", "FastAPI"],
    liveUrl: "https://omniflow-demo.app",
    githubUrl: "https://github.com/aopalero/omniflow-ai",
    featured: true,
    caseStudy: {
      category: "Full-Stack & Generative AI",
      tagline: "Multi-agent orchestration engine with real-time streaming DAG execution",
      overview:
        "OmniFlow AI is an autonomous enterprise orchestration platform that coordinates multi-LLM workflows with real-time streaming DAG visualization, state checkpointing, and human-in-the-loop approvals.",
      problem:
        "Operations and engineering teams were losing 15+ hours each week manually context-switching between fragmented API services, manual approval emails, and disparate data sources.",
      solution: [
        "Engineered an event-driven DAG execution engine powered by asynchronous agent workers and deterministic state checkpointing.",
        "Implemented Next.js Server Actions with optimistic UI updates and Base UI primitives for instant visual feedback.",
        "Integrated WebSockets and Redis pub/sub for real-time status broadcasting without server polling overhead.",
      ],
      highlights: [
        "Event-driven DAG execution engine powered by asynchronous agent workers and deterministic state checkpointing",
        "Optimistic client UI updates via Next.js Server Actions & Base UI primitives",
        "Real-time status broadcasting with WebSockets & Redis pub/sub without polling overhead",
      ],
      metrics: [
        { value: "73%", label: "Time Saved" },
        { value: "<180ms", label: "Median Latency" },
        { value: "99.5%", label: "Autonomous Rate" },
      ],
      techStack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "PostgreSQL", "FastAPI", "Redis"],
      liveUrl: "https://omniflow-demo.app",
      githubUrl: "https://github.com/aopalero/omniflow-ai",
    },
  },
  {
    id: "nexus-analytics",
    title: "NexusAnalytics",
    tagline: "Real-Time Business Telemetry Dashboard",
    category: "Data Systems & Cloud",
    shortDescription:
      "Real-time telemetry dashboard delivering sub-second queries and zero layout shifts.",
    image: {
      src: "/images/nexus-analytics.svg",
      alt: "NexusAnalytics - High-Throughput Real-Time Dashboard",
    },
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Apache Kafka"],
    liveUrl: "https://nexus-analytics.app",
    githubUrl: "https://github.com/aopalero/nexus-analytics",
    featured: true,
    caseStudy: {
      category: "Data Systems & Cloud",
      tagline: "Real-time business intelligence telemetry with instant sub-second queries",
      overview:
        "NexusAnalytics is a high-throughput business telemetry platform delivering sub-second columnar aggregation over millions of events with WebGL acceleration and zero layout shift.",
      problem:
        "Legacy reporting portals suffered 4 to 8 second query freeze spikes during peak traffic bursts, degrading executive decision-making and operational response times.",
      solution: [
        "Architected an incremental columnar aggregation cache with Apache Kafka event streams and PostgreSQL partitioned tables.",
        "Engineered WebGL-accelerated sparklines and micro-charts enabling stutter-free 60fps scrolling across 100k data points.",
        "Enforced strict zero-layout-shift (CLS) component architecture and edge caching via Next.js ISR.",
      ],
      highlights: [
        "Incremental columnar aggregation cache with Apache Kafka and PostgreSQL partition tables",
        "WebGL-accelerated sparklines enabling 60 FPS interaction across 100k data points",
        "Strict zero-layout-shift (CLS) architecture with Next.js ISR and Redis edge caching",
      ],
      metrics: [
        { value: "4.8x", label: "Query Acceleration" },
        { value: "60 FPS", label: "Canvas Rendering" },
        { value: "99.8%", label: "Lighthouse Score" },
      ],
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Apache Kafka", "WebGL"],
      liveUrl: "https://nexus-analytics.app",
      githubUrl: "https://github.com/aopalero/nexus-analytics",
    },
  },
  {
    id: "docuscribe-ai",
    title: "DocuScribe AI",
    tagline: "Multimodal Document Synthesis & Audit Platform",
    category: "Document AI & ML",
    shortDescription:
      "Multimodal document pipeline featuring hybrid neural search and citation verification.",
    image: {
      src: "/images/docuscribe-ai.svg",
      alt: "DocuScribe AI - Multimodal Document AI & Synthesis Engine",
    },
    techStack: ["Next.js", "React", "Python", "LangChain", "Tailwind CSS", "Docker"],
    liveUrl: "https://docuscribe-ai.app",
    githubUrl: "https://github.com/aopalero/docuscribe-ai",
    featured: true,
    caseStudy: {
      category: "Document AI & ML",
      tagline: "Complex PDF intelligence pipeline with semantic verification and citation trees",
      overview:
        "DocuScribe AI is an enterprise document synthesis pipeline providing hybrid neural search, clause verification, and SOC2-compliant data extraction from unstructured financial documents.",
      problem:
        "Legal and compliance auditors spent 20+ hours per contract review manually verifying cross-clause references and extracting structured tables from nested PDFs.",
      solution: [
        "Developed a hybrid BM25 + dense vector embedding retrieval pipeline with synchronized split-pane PDF rendering.",
        "Engineered citation verification highlighting directly back to the original source coordinates on the document canvas.",
        "Implemented asynchronous queue processing with Dockerized workers to ensure zero-retention SOC2 compliant data handling.",
      ],
      highlights: [
        "Hybrid BM25 + dense vector embedding retrieval pipeline with synchronized PDF viewer",
        "Automated citation verification highlighting mapped to source canvas coordinates",
        "Zero-retention SOC2 compliant ephemeral data processing pipeline with Dockerized workers",
      ],
      metrics: [
        { value: "88%", label: "Audit Acceleration" },
        { value: "96.4%", label: "Extraction Precision" },
        { value: "SOC-2", label: "Zero-Retention Safe" },
      ],
      techStack: ["Next.js", "React", "Python", "LangChain", "Tailwind CSS", "Docker", "pgvector"],
      liveUrl: "https://docuscribe-ai.app",
      githubUrl: "https://github.com/aopalero/docuscribe-ai",
    },
  },
]
