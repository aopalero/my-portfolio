import * as React from "react"
import Image from "next/image"
import {
  Atom,
  BarChart,
  Bolt,
  Bot,
  Box,
  Brain,
  Code2,
  Cpu,
  Database,
  FileCode,
  FileText,
  Flame,
  GitBranch,
  Globe,
  HardDrive,
  Layers,
  Layout,
  Network,
  Palette,
  PenTool,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Triangle,
  Wind,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react"
import type { SkillIconName } from "@/lib/skills-config"
import { cn } from "@/lib/utils"

interface BrandLogoAsset {
  src: string
  alt: string
  className?: string
}

/**
 * Official brand vector SVGs stored locally in /public/images/logos/
 * (sourced from Devicon, Simple Icons, and antigravity.google).
 */
const SKILL_ID_LOGOS: Record<string, BrandLogoAsset> = {
  nextjs: {
    src: "/images/logos/nextjs.svg",
    alt: "Next.js logo",
    className: "rounded-full ring-1 ring-white/20",
  },
  react: {
    src: "/images/logos/react.svg",
    alt: "React logo",
  },
  typescript: {
    src: "/images/logos/typescript.svg",
    alt: "TypeScript logo",
    className: "rounded-md",
  },
  tailwindcss: {
    src: "/images/logos/tailwindcss.svg",
    alt: "Tailwind CSS logo",
  },
  "shadcn-ui": {
    src: "/images/logos/shadcnui.svg",
    alt: "shadcn/ui logo",
  },
  "ui-ux-design": {
    src: "/images/logos/figma.svg",
    alt: "Figma UI/UX logo",
  },
  php: {
    src: "/images/logos/php.svg",
    alt: "PHP logo",
  },
  laravel: {
    src: "/images/logos/laravel.svg",
    alt: "Laravel logo",
  },
  zod: {
    src: "/images/logos/zod.svg",
    alt: "Zod logo",
  },
  postgresql: {
    src: "/images/logos/postgresql.svg",
    alt: "PostgreSQL logo",
  },
  mysql: {
    src: "/images/logos/mysql.svg",
    alt: "MySQL logo",
  },
  supabase: {
    src: "/images/logos/supabase.svg",
    alt: "Supabase logo",
  },
  antigravity: {
    src: "/images/logos/antigravity.svg",
    alt: "Google Antigravity logo",
  },
  "git-github": {
    src: "/images/logos/github.svg",
    alt: "GitHub logo",
  },
  vercel: {
    src: "/images/logos/vercel.svg",
    alt: "Vercel logo",
  },
}

const ICON_NAME_LOGOS: Partial<Record<SkillIconName, BrandLogoAsset>> = {
  Nextjs: SKILL_ID_LOGOS.nextjs,
  React: SKILL_ID_LOGOS.react,
  Code2: SKILL_ID_LOGOS.typescript,
  Wind: SKILL_ID_LOGOS.tailwindcss,
  Layout: SKILL_ID_LOGOS["shadcn-ui"],
  Palette: SKILL_ID_LOGOS["ui-ux-design"],
  FileCode: SKILL_ID_LOGOS.php,
  Flame: SKILL_ID_LOGOS.laravel,
  ShieldCheck: SKILL_ID_LOGOS.zod,
  Database: SKILL_ID_LOGOS.postgresql,
  Bolt: SKILL_ID_LOGOS.supabase,
  Sparkles: SKILL_ID_LOGOS.antigravity,
  GitBranch: SKILL_ID_LOGOS["git-github"],
  Triangle: SKILL_ID_LOGOS.vercel,
}

const FALLBACK_LUCIDE_MAP: Record<string, LucideIcon> = {
  Code2,
  Atom,
  Wind,
  Layers,
  Layout,
  Server,
  Workflow,
  Terminal,
  ShieldCheck,
  Database,
  Zap,
  Globe,
  Cpu,
  HardDrive,
  Sparkles,
  Bot,
  Network,
  FileText,
  Brain,
  GitBranch,
  Palette,
  PenTool,
  Box,
  BarChart,
  Triangle,
  FileCode,
  Flame,
  Bolt,
}

export interface SkillIconRendererProps {
  icon: SkillIconName
  skillId?: string
  className?: string
}

export function SkillIconRenderer({
  icon,
  skillId,
  className = "size-12",
}: SkillIconRendererProps) {
  const asset =
    (skillId ? SKILL_ID_LOGOS[skillId] : undefined) ?? ICON_NAME_LOGOS[icon]

  if (asset) {
    return (
      <Image
        src={asset.src}
        alt={asset.alt}
        width={56}
        height={56}
        unoptimized
        className={cn("object-contain", className, asset.className)}
        aria-hidden="true"
      />
    )
  }

  const FallbackIcon = FALLBACK_LUCIDE_MAP[icon] ?? Code2
  return <FallbackIcon className={className} aria-hidden="true" />
}
