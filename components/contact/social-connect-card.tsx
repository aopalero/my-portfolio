import * as React from "react"
import { ArrowUpRight, Github, Globe, Linkedin, Twitter, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import type { SocialConnectCardProps } from "@/lib/contact-config"

const SOCIAL_ICONS: Record<string, LucideIcon> = {
  Linkedin,
  Github,
  Globe,
  Twitter,
}

export function SocialConnectCard({ social, className }: SocialConnectCardProps) {
  const IconComponent = SOCIAL_ICONS[social.icon] ?? Globe

  return (
    <a
      href={social.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${social.ariaLabel} (opens in new tab)`}
      className={cn(
        "group flex items-center justify-between gap-3 rounded-xl px-2.5 py-2.5 -mx-2.5 motion-safe:transition-colors motion-safe:duration-150 hover:bg-white/[0.04] active:bg-white/[0.07] select-none",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020104]",
        className
      )}
    >
      <div className="flex items-center gap-3.5 min-w-0">
        <div
          className="size-8 rounded-lg bg-[var(--contact-badge-lavender)] text-[#020104] flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          <IconComponent className="size-4 stroke-[2.25] shrink-0" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-heading font-semibold text-white group-hover:text-[#A78BFA] motion-safe:transition-colors truncate">
            {social.platform}
          </p>
          <p className="text-xs font-mono text-white/75 truncate">
            {social.handle}
          </p>
        </div>
      </div>
      <ArrowUpRight
        className="size-4 text-white/45 group-hover:text-[#A78BFA] motion-safe:transition-colors shrink-0"
        aria-hidden="true"
      />
    </a>
  )
}
