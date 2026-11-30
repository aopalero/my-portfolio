import * as React from "react"
import {
  Code2,
  Layout,
  Server,
  Database,
  Sparkles,
  Bot,
  Cpu,
  Monitor,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"
import type { SkillCardProps } from "@/lib/skills-config"
import { SkillPill } from "./skill-pill"

const iconMap: Record<string, LucideIcon> = {
  Code2,
  code2: Code2,
  Layout,
  layout: Layout,
  Server,
  server: Server,
  Database,
  database: Database,
  Sparkles,
  sparkles: Sparkles,
  Bot,
  bot: Bot,
  Cpu,
  cpu: Cpu,
  Monitor,
  monitor: Monitor,
}

export function SkillCard({ category, className }: SkillCardProps) {
  const IconComponent = iconMap[category.icon] ?? Code2
  const skillCount = category.skills.length

  return (
    <article
      className={cn(
        "flex flex-col justify-between rounded-2xl bg-card border border-border p-5 sm:p-6 shadow-2xs hover:border-primary/30 transition-colors duration-200",
        className
      )}
    >
      {/* Category Header */}
      <div className="flex items-start justify-between gap-3 mb-5">
        <div className="flex items-start gap-3.5 min-w-0">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted border border-border text-primary">
            <IconComponent className="size-5" aria-hidden="true" />
          </div>

          <div className="min-w-0">
            <h3 className="text-lg font-heading font-bold text-card-foreground tracking-tight leading-snug">
              {category.title}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-normal mt-0.5">
              {category.subtitle}
            </p>
          </div>
        </div>

        <span
          className="inline-flex shrink-0 items-center justify-center rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-xs font-medium tabular-nums text-muted-foreground"
          aria-label={`${skillCount} skills`}
        >
          {skillCount}
        </span>
      </div>

      {/* Non-Interactive Skill Pills (Zero tabIndex) */}
      <ul
        className="flex flex-wrap gap-2"
        aria-label={`${category.title} skills`}
      >
        {category.skills.map((skill) => {
          const key = typeof skill === "string" ? skill : skill.id
          return (
            <li key={key}>
              <SkillPill skill={skill} />
            </li>
          )
        })}
      </ul>
    </article>
  )
}
