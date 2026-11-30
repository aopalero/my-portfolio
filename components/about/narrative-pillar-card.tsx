import * as React from "react"
import { Wrench, Code2, Rocket, type LucideIcon } from "lucide-react"
import type { AboutHighlight } from "@/lib/about-config"
import { cn } from "@/lib/utils"

const iconMap: Record<string, LucideIcon> = {
  Wrench,
  wrench: Wrench,
  Code2,
  code2: Code2,
  Rocket,
  rocket: Rocket,
}

export interface NarrativePillarCardProps {
  pillar: AboutHighlight
  className?: string
}

export function NarrativePillarCard({ pillar, className }: NarrativePillarCardProps) {
  const IconComponent = iconMap[pillar.icon] ?? Code2
  const description = pillar.description ?? pillar.subtitle

  return (
    <article
      role="listitem"
      className={cn("flex items-start gap-4", className)}
    >
      <div
        className="size-9 rounded-full bg-[var(--about-badge-lavender)] text-[#020104] flex items-center justify-center shrink-0 mt-0.5"
        aria-hidden="true"
      >
        <IconComponent className="size-[18px] stroke-[2.25]" />
      </div>

      <div className="min-w-0">
        <h3 className="text-sm sm:text-[15px] font-heading font-semibold text-white tracking-tight leading-snug">
          {pillar.title}
        </h3>
        {description && (
          <p className="mt-1 font-mono text-xs sm:text-sm leading-relaxed text-white/75">
            {description}
          </p>
        )}
      </div>
    </article>
  )
}
