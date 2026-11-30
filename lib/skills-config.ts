import type * as React from "react"

export type SkillBadgeColor =
  | "mint"
  | "sky"
  | "coral"
  | "lavender"
  | "amber"
  | "teal"
  | "cyan"
  | "violet"
  | "rose"

export type SkillIconName =
  | "Code2"
  | "Layout"
  | "Server"
  | "Database"
  | "Sparkles"
  | "Cpu"
  | "Bot"
  | "Monitor"
  | "Wind"
  | "Share2"
  | "Zap"
  | "ArrowLeftRight"
  | "Gauge"
  | "Terminal"
  | "Radio"
  | "Layers"
  | "Bolt"
  | "HardDrive"
  | "Box"
  | "Triangle"
  | "Link2"
  | "GitBranch"
  | "PlayCircle"
  | "RefreshCw"
  | "Nextjs"
  | "React"
  | "ShieldCheck"
  | "Palette"
  | "Flame"
  | "FileCode"
  | "Network"
  | string

export interface SkillItem {
  id: string
  name: string
  category?: "frontend" | "backend" | "database" | "ai-tools" | string
  badgeColor: SkillBadgeColor
  colorTheme?: SkillBadgeColor // Alias for design spec compatibility
  icon: SkillIconName
  iconName?: string // Alias for design spec compatibility
  track?: 1 | 2 | 3 | 4
  svgPath?: string
}

export type SkillCapsuleItem = SkillItem

export interface SkillTrack {
  id: number
  direction: "left" | "right"
  speed: number // Base duration in seconds (e.g. 30, 34, 36, 38)
  skills: SkillItem[]
}

export interface SkillCategory {
  id: string
  title: string
  subtitle: string
  icon: SkillIconName
  skills: (string | SkillItem)[]
}

export interface SkillsConfig {
  sectionTitle: string
  /** @deprecated Description subtitle permanently removed per streamlined design spec */
  description?: string
  skills?: SkillItem[]
  tracks: SkillTrack[]
  categories: SkillCategory[]
}

export interface SkillsSectionProps {
  config?: SkillsConfig
  skills?: SkillItem[]
  isLoading?: boolean
  error?: string | null
  onRetry?: () => void
  className?: string
  title?: string
  description?: string
  sectionNumber?: string
  pauseOnHover?: boolean
}

export interface SkillCardProps {
  category: SkillCategory
  className?: string
}

export interface SkillPillProps extends React.HTMLAttributes<HTMLSpanElement> {
  skill: string | SkillItem
}

export interface SkillCapsuleProps extends React.HTMLAttributes<HTMLDivElement> {
  skill: SkillItem
}

export interface SkillsMarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  tracks?: SkillTrack[]
  pauseOnHover?: boolean
}

export interface MarqueeTrackProps extends React.HTMLAttributes<HTMLDivElement> {
  skills: SkillItem[]
  direction?: "left" | "right"
  speed?: number
  pauseOnHover?: boolean
}

/**
 * 17 Skeleton Capsule Widths corresponding to the 17 approved skills
 */
export const SKELETON_CAPSULE_WIDTHS = [
  "w-16", // 1. Next.js
  "w-16", // 2. React.js
  "w-24", // 3. TypeScript
  "w-24", // 4. Tailwind CSS
  "w-20", // 5. Shadcn UI
  "w-24", // 6. UI/UX Design
  "w-10", // 7. PHP
  "w-16", // 8. Laravel
  "w-10", // 9. Zod
  "w-24", // 10. PostgreSQL
  "w-14", // 11. MySQL
  "w-20", // 12. Supabase
  "w-28", // 13. Database Design
  "w-28", // 14. AI Integration
  "w-24", // 15. Antigravity
  "w-24", // 16. Git & GitHub
  "w-14", // 17. Vercel
] as const

/**
 * 17 Approved Technical Skills for Abel Palero
 * Spec: docs/designs/skills-section/design-spec.md
 */
export const skillCapsuleList: SkillItem[] = [
  {
    id: "nextjs",
    name: "Next.js",
    category: "frontend",
    track: 1,
    badgeColor: "sky",
    colorTheme: "sky",
    icon: "Nextjs",
    iconName: "Nextjs",
  },
  {
    id: "react",
    name: "React.js",
    category: "frontend",
    track: 1,
    badgeColor: "mint",
    colorTheme: "mint",
    icon: "React",
    iconName: "React",
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "frontend",
    track: 1,
    badgeColor: "violet",
    colorTheme: "violet",
    icon: "Code2",
    iconName: "Code2",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "frontend",
    track: 1,
    badgeColor: "teal",
    colorTheme: "teal",
    icon: "Wind",
    iconName: "Wind",
  },
  {
    id: "shadcn",
    name: "Shadcn UI",
    category: "frontend",
    track: 1,
    badgeColor: "amber",
    colorTheme: "amber",
    icon: "Layout",
    iconName: "Layout",
  },
  {
    id: "ui-ux-design",
    name: "UI/UX Design",
    category: "frontend",
    track: 1,
    badgeColor: "rose",
    colorTheme: "rose",
    icon: "Palette",
    iconName: "Palette",
  },
  {
    id: "php",
    name: "PHP",
    category: "backend",
    track: 2,
    badgeColor: "lavender",
    colorTheme: "lavender",
    icon: "FileCode",
    iconName: "FileCode",
  },
  {
    id: "laravel",
    name: "Laravel",
    category: "backend",
    track: 2,
    badgeColor: "coral",
    colorTheme: "coral",
    icon: "Flame",
    iconName: "Flame",
  },
  {
    id: "zod",
    name: "Zod",
    category: "backend",
    track: 2,
    badgeColor: "amber",
    colorTheme: "amber",
    icon: "ShieldCheck",
    iconName: "ShieldCheck",
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "database",
    track: 3,
    badgeColor: "sky",
    colorTheme: "sky",
    icon: "Database",
    iconName: "Database",
  },
  {
    id: "mysql",
    name: "MySQL",
    category: "database",
    track: 3,
    badgeColor: "teal",
    colorTheme: "teal",
    icon: "Database",
    iconName: "Database",
  },
  {
    id: "supabase",
    name: "Supabase",
    category: "database",
    track: 3,
    badgeColor: "mint",
    colorTheme: "mint",
    icon: "Bolt",
    iconName: "Bolt",
  },
  {
    id: "antigravity",
    name: "Antigravity",
    category: "ai-tools",
    track: 4,
    badgeColor: "rose",
    colorTheme: "rose",
    icon: "Sparkles",
    iconName: "Sparkles",
  },
  {
    id: "git-github",
    name: "Git & GitHub",
    category: "ai-tools",
    track: 4,
    badgeColor: "lavender",
    colorTheme: "lavender",
    icon: "GitBranch",
    iconName: "GitBranch",
  },
  {
    id: "vercel",
    name: "Vercel",
    category: "database",
    track: 3,
    badgeColor: "coral",
    colorTheme: "coral",
    icon: "Triangle",
    iconName: "Triangle",
  },
]

/**
 * Default skills list exported for static capsule cloud
 * Guaranteed exactly 17 items, one of each, 0 duplicates
 */
export const defaultSkillsList = skillCapsuleList

/**
 * 4 Alternating Marquee Tracks definition
 */
export const skillsTracks: SkillTrack[] = [
  {
    id: 1,
    direction: "left",
    speed: 34,
    skills: skillCapsuleList.filter((s) => s.track === 1),
  },
  {
    id: 2,
    direction: "right",
    speed: 38,
    skills: skillCapsuleList.filter((s) => s.track === 2),
  },
  {
    id: 3,
    direction: "left",
    speed: 30,
    skills: skillCapsuleList.filter((s) => s.track === 3),
  },
  {
    id: 4,
    direction: "right",
    speed: 36,
    skills: skillCapsuleList.filter((s) => s.track === 4),
  },
]

/**
 * Approved Technical Skills Dataset & Backward-Compatible Structure
 */
export const skillsConfig: SkillsConfig = {
  sectionTitle: "Technical Skills",
  skills: skillCapsuleList,
  tracks: skillsTracks,
  categories: [
    {
      id: "frontend-engineering",
      title: "Frontend Engineering",
      subtitle: "Modern interfaces, component systems & responsive performance",
      icon: "Code2",
      skills: skillCapsuleList.filter((s) => s.track === 1 || s.category === "frontend"),
    },
    {
      id: "backend-apis",
      title: "Backend & APIs",
      subtitle: "Scalable services, streaming protocols & serverless workflows",
      icon: "Server",
      skills: skillCapsuleList.filter((s) => s.track === 2 || s.category === "backend"),
    },
    {
      id: "databases-cloud",
      title: "Databases & Cloud",
      subtitle: "Relational persistence, cache layers & automated DevOps",
      icon: "Database",
      skills: skillCapsuleList.filter((s) => s.track === 3 || s.category === "database"),
    },
    {
      id: "ai-engineering-tools",
      title: "AI Engineering & Developer Tools",
      subtitle: "Agentic orchestration, LLM integration & CI/CD pipelines",
      icon: "Sparkles",
      skills: skillCapsuleList.filter((s) => s.track === 4 || s.category === "ai-tools"),
    },
  ],
}

/** Backward-compatibility alias per design spec */
export const defaultSkillsConfig = skillsConfig
