import * as React from "react"
import { cn } from "@/lib/utils"
import type { SkillPillProps } from "@/lib/skills-config"

export function SkillPill({
  skill,
  className,
  ...props
}: SkillPillProps) {
  const label = typeof skill === "string" ? skill : skill.name

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground select-none",
        className
      )}
      {...props}
    >
      {label}
    </span>
  )
}
