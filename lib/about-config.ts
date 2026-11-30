export type AboutHighlightIcon = "Wrench" | "Code2" | "Rocket" | string

export interface AboutHighlight {
  id: string
  title: string
  description: string
  subtitle?: string
  icon: AboutHighlightIcon
}

/** Backward-compatibility alias per UI/UX design spec */
export type NarrativePillar = AboutHighlight

export interface AboutPortraitConfig {
  src: string
  alt: string
  fallbackInitials?: string
}

export interface AboutConfig {
  sectionNumber?: string
  sectionTitle: string
  subtitle?: string
  paragraphs: string[]
  portrait?: AboutPortraitConfig
  imageSrc?: string
  imageAlt?: string
  // Backward-compatibility aliases for legacy callers/tests
  highlights?: AboutHighlight[]
  pillars?: AboutHighlight[]
  leadParagraph?: string
  bodyParagraph?: string
}

export interface AboutSectionProps {
  config?: AboutConfig
  isLoading?: boolean
  error?: string | null
  onRetry?: () => void
  className?: string
  title?: string
  subtitle?: string
  sectionNumber?: string
}

export interface AboutCardProps {
  config?: AboutConfig
  sectionNumber?: string
  sectionTitle?: string
  subtitle?: string
  paragraphs?: string[]
  portrait?: AboutPortraitConfig
  imageSrc?: string
  imageAlt?: string
  fallbackInitials?: string
  highlights?: AboutHighlight[]
  className?: string
}

export const aboutConfig: AboutConfig = {
  sectionNumber: "04",
  sectionTitle: "About Me",
  subtitle: "Nice to meet you!",
  paragraphs: [
    "I'm a Full-Stack Web Developer who enjoys turning ideas and manual processes into simple, reliable web applications.",
    "I use modern technologies and AI-powered tools to build user-friendly solutions that solve real problems. My goal is to keep learning, grow as a developer, and create meaningful products that make a difference.",
  ],
  portrait: {
    src: "/images/about-workspace.jpg",
    alt: "Modern developer workspace with ambient violet lighting",
    fallbackInitials: "AP",
  },
  imageSrc: "/images/about-workspace.jpg",
  imageAlt: "Modern developer workspace with ambient violet lighting",
  highlights: [],
  leadParagraph:
    "I am a full-stack developer who likes turning messy manual work into simple, dependable tools.",
  bodyParagraph:
    "I started by building apps for small local businesses, and I now focus on React front ends and resilient full-stack APIs. My next goal is to join a product team where I can take features from idea to production.",
  pillars: [],
}

/** Backward-compatibility alias per UI/UX design spec */
export const defaultAboutConfig = aboutConfig
