export interface SocialLinkItem {
  id: "linkedin" | "github" | "twitter" | string
  platform: string
  handle: string
  href: string
  icon: "Linkedin" | "Github" | "Twitter" | "Globe" | string
  ariaLabel: string
}

export interface ContactPortraitConfig {
  src: string
  alt: string
  fallbackInitials?: string
}

export interface ContactConfig {
  sectionNumber?: string
  sectionTitle: string
  /** @deprecated Subtitle removed from contact section in contact streamlining spec (DESIGN-SPEC-CONTACT-STREAMLINE-001) */
  sectionSubtitle?: string
  cardHeading: string
  cardDescription: string
  portrait?: ContactPortraitConfig
  focusStatement?: string
  responseNote?: string
  email: string
  emailSubject: string
  availability?: {
    status: boolean
    label: string
  }
  socials: SocialLinkItem[]
  footerText?: string
}

export interface ContactSectionProps {
  config?: ContactConfig
  isLoading?: boolean
  error?: string | null
  onRetry?: () => void
  className?: string
  title?: string
  /** @deprecated Subtitle removed from contact section in contact streamlining spec (DESIGN-SPEC-CONTACT-STREAMLINE-001) */
  subtitle?: string
  sectionNumber?: string
}

export interface ContactCardProps {
  config?: ContactConfig
  sectionNumber?: string
  sectionTitle?: string
  className?: string
}

export interface AvailabilityBadgeProps {
  status?: boolean
  label?: string
  className?: string
}

export interface DirectEmailCTAProps {
  email: string
  subject?: string
  className?: string
}

export interface CopyEmailPillProps {
  email: string
  className?: string
}

export interface SocialConnectCardProps {
  social: SocialLinkItem
  className?: string
}

export interface ContactFooterProps {
  text?: string
  stackText?: string
  className?: string
}

export const contactConfig: ContactConfig = {
  sectionNumber: "06",
  sectionTitle: "Let's Connect",
  sectionSubtitle:
    "Have a project in mind, an opportunity, or a question? Reach out directly via email or connect across my professional networks.",
  cardHeading: "Let's build something remarkable together.",
  cardDescription:
    "I'm always open to discussing new engineering challenges, modern web applications, or joining forward-thinking engineering teams.",
  portrait: {
    src: "/images/about-workspace.jpg",
    alt: "Modern developer workspace with ambient violet lighting",
    fallbackInitials: "AP",
  },
  focusStatement: "FOCUS. PLAN. BUILD. SHIP.",
  responseNote:
    "Direct response within 24 hours for product engineering roles and select web builds.",
  email: "aopalero@gmail.com",
  emailSubject: "Hello Abel - Project Inquiry",
  availability: {
    status: false,
    label: "Available for freelance & full-time opportunities",
  },
  socials: [
    {
      id: "github",
      platform: "GitHub",
      handle: "/aopalero",
      href: "https://github.com/aopalero",
      icon: "Github",
      ariaLabel: "View Abel Palero's open-source code on GitHub",
    },
  ],
  footerText: `© ${new Date().getFullYear()} Abel Palero. All rights reserved.`,
}

export const defaultContactConfig = contactConfig
