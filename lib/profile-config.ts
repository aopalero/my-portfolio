export interface SocialLink {
  name: string
  href: string
  icon: "Linkedin" | "Github" | "Globe"
  label: string
}

export interface ProjectPreviewConfig {
  src: string
  alt: string
  title?: string
  subtitle?: string
  badge?: string
  href?: string
}

export interface HeroPortraitConfig {
  src: string
  alt: string
  fallbackInitials?: string
}

export interface HeroContactLine {
  text: string
  href?: string
  /** Applies tabular-nums for phone numbers or numeric identifiers */
  isNumeric?: boolean
}

export interface HeroDisplayConfig {
  eyebrowLines: [string, string]
  headlineLines: [string, string]
  /**
   * @deprecated Retained for backward compatibility. Cursive script accent has been removed from the hero section.
   */
  scriptAccent?: string
  tagline: string
  contactLines: HeroContactLine[]
}

export type PortraitConfig = HeroPortraitConfig

export interface ProfileConfig {
  name: string
  role: string
  bio: string
  /**
   * Editorial hero display copy configuration.
   */
  heroDisplay?: HeroDisplayConfig
  /**
   * Primary personal portrait configuration displayed in the hero section.
   */
  portrait?: HeroPortraitConfig
  /**
   * @deprecated Retained for backward compatibility. Avatar has been eliminated from the hero section.
   */
  avatar?: {
    src: string
    alt: string
    fallbackInitials: string
  }
  contact: {
    email: string
    subject: string
  }
  resume?: {
    label: string
    href: string
  }
  projects?: {
    label: string
    href: string
  }
  /**
   * @deprecated Retained for backward compatibility. Mockup preview card has been replaced by the hero portrait.
   */
  projectPreview?: ProjectPreviewConfig
  techStack?: string[]
  socials?: SocialLink[]
}

/**
 * Active profile configuration.
 */
export const profileConfig: ProfileConfig = {
  name: "Abel Palero",
  role: "Full-Stack Web Developer",
  bio: "I build fast, user-friendly web applications using modern technologies and AI-powered tools, creating solutions that solve real problems and help businesses grow.",
  heroDisplay: {
    eyebrowLines: ["LET'S BUILD", "SOMETHING GREAT"],
    headlineLines: ["FULL-STACK", "DEVELOPER"],
    tagline: "CLEAN ARCHITECTURE. SCALABLE CODE. REAL IMPACT.",
    contactLines: [
      { text: "ABEL PALERO" },
      { text: "aopalero@gmail.com" },
    ],
  },
  techStack: ["React", "Next.js", "TypeScript", "PostgreSQL"],
  portrait: {
    src: "/images/hero-profile.png",
    alt: "Abel Palero - Full-Stack Developer",
    fallbackInitials: "AP",
  },
  avatar: {
    src: "/images/profile-avatar.png",
    alt: "Abel Palero - Full-Stack Developer",
    fallbackInitials: "AP",
  },
  contact: {
    email: "aopalero@gmail.com",
    subject: "Hello Abel - Project Inquiry",
  },
  resume: {
    label: "MY RESUME",
    href: "/resume",
  },
  projects: {
    label: "VIEW PROJECTS",
    href: "#projects",
  },
  projectPreview: {
    src: "/images/project-preview.png",
    alt: "Featured project preview - AI Web Application",
    title: "AI-Powered Web Application",
    subtitle: "Next.js • TypeScript • Tailwind CSS",
    badge: "Featured Project",
    href: "#projects",
  },
  socials: [
    {
      name: "LinkedIn",
      href: "https://linkedin.com/in/aopalero",
      icon: "Linkedin",
      label: "LinkedIn Profile",
    },
    {
      name: "GitHub",
      href: "https://github.com/aopalero",
      icon: "Github",
      label: "GitHub Profile",
    },
  ],
}

/**
 * Reference profile preset ("Alex Johnson")
 */
export const referenceProfileConfig: ProfileConfig = {
  name: "Alex Johnson",
  role: "Web Developer",
  bio: "Passionate web developer with 5+ years of experience in creating dynamic and responsive websites. Skilled in front-end and back-end development.",
  portrait: {
    src: "/images/hero-profile.png",
    alt: "Alex Johnson - Web Developer",
    fallbackInitials: "AJ",
  },
  avatar: {
    src: "/images/avatar.png",
    alt: "Alex Johnson - Web Developer",
    fallbackInitials: "AJ",
  },
  contact: {
    email: "alex.johnson@example.com",
    subject: "Hello Alex - Opportunity Inquiry",
  },
  resume: {
    label: "MY RESUME",
    href: "/resume",
  },
  projects: {
    label: "VIEW PROJECTS",
    href: "#projects",
  },
  projectPreview: {
    src: "/images/project-preview.png",
    alt: "Featured project preview",
    title: "Dynamic Web Application",
    subtitle: "Modern Web Platform",
    badge: "Featured Project",
    href: "#projects",
  },
  socials: [
    {
      name: "LinkedIn",
      href: "https://linkedin.com",
      icon: "Linkedin",
      label: "LinkedIn Profile",
    },
    {
      name: "GitHub",
      href: "https://github.com",
      icon: "Github",
      label: "GitHub Profile",
    },
  ],
}
