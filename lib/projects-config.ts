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
    id: "ecperform",
    title: "eCPerform",
    tagline: "Academic Management & Performance Platform",
    category: "Full-Stack Web App",
    shortDescription:
      "Centralized school management system for classes, attendance, assessments, student grades, and EC Drive.",
    image: {
      src: "/images/ecperform.jpg",
      alt: "eCPerform Admin Dashboard - Academic Management & Performance Platform",
    },
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Supabase"],
    featured: true,
    caseStudy: {
      category: "Full-Stack Web App",
      tagline: "All-in-one academic administration, grading, attendance, and class tracking system",
      overview:
        "eCPerform is a full-stack academic management platform designed for school administrators and teachers to oversee enrollment, class schedules, attendance, assessments, student grades, and shared course files through a unified dashboard.",
      problem:
        "Administrators and teachers were managing student enrollment, attendance logs, assessments, and grade sheets across disconnected spreadsheets and manual records, leading to slow reporting and duplicated effort.",
      solution: [
        "Built a role-based Admin and Teacher dashboard with live statistics for enrolled students, active classes, teachers, and academic year terms.",
        "Implemented modular academic workflows covering Classes, Students, Schedules, Attendance, Assessments, Student Grades, Programs, and EC Drive.",
        "Added global command search (⌘K), interactive batch/class filters, and structured teacher load summaries for fast daily navigation.",
      ],
      highlights: [
        "Real-time Admin Dashboard tracking students, teachers, active classes, and academic year cycles",
        "Unified modules for Attendance, Assessments, Student Grades, Schedules, and EC Drive",
        "Role-based access control with global quick search and per-teacher teaching overviews",
      ],
      metrics: [
        { value: "288+", label: "Students Tracked" },
        { value: "16", label: "Active Classes" },
        { value: "10+", label: "Core Modules" },
      ],
      techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "PostgreSQL", "Supabase"],
    },
  },
  {
    id: "faculty-workload-management-system",
    title: "FWMS",
    tagline: "Academic Scheduling & Faculty Load Platform",
    category: "Enterprise Web App",
    shortDescription:
      "Centralized faculty scheduling system managing workloads, subjects, campuses, rooms, and designations.",
    image: {
      src: "/images/fwms.png",
      alt: "FWMS Admin Dashboard - Faculty Workload Management System",
    },
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Supabase"],
    featured: true,
    caseStudy: {
      category: "Enterprise Web App",
      tagline: "Institutional faculty workload scheduling, room allocation, and academic administration",
      overview:
        "The Faculty Workload Management System (FWMS) streamlines academic scheduling and load distribution across campuses, giving administrators real-time visibility into faculty workloads, course offerings, designations, rooms, and platform activity.",
      problem:
        "Academic coordinators previously compiled faculty teaching loads, room assignments, and subject offerings manually across spreadsheets, resulting in scheduling conflicts, uneven workload balancing, and delayed approvals.",
      solution: [
        "Built a centralized Admin Dashboard displaying real-time totals for registered users, created workload schedules, course offerings, and academic programs.",
        "Implemented structured modules for Workloads, Users, Designations, Campuses, Academics, Rooms, and Settings for end-to-end institutional control.",
        "Added a live System Activity feed and Quick Links panel to accelerate frequent administrative workflows.",
      ],
      highlights: [
        "Centralized management of 505+ course offerings and 91+ created faculty workload schedules",
        "End-to-end modules for Workloads, Designations, Campuses, Academics, and Rooms",
        "Real-time System Activity audit feed and quick administrative shortcuts",
      ],
      metrics: [
        { value: "101+", label: "Registered Users" },
        { value: "91", label: "Workload Schedules" },
        { value: "505", label: "Course Offerings" },
      ],
      techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "PostgreSQL", "Supabase"],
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
