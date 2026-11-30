import * as React from "react"
import { cn } from "@/lib/utils"
import type { SkillItem } from "@/lib/skills-config"
import { SkillIconRenderer } from "./skill-icon"

export interface SkillTileProps extends React.HTMLAttributes<HTMLDivElement> {
  skill: SkillItem
}

export function SkillTile({ skill, className, ...props }: SkillTileProps) {
  const iconIdentifier = skill.icon || skill.iconName || "Code2"

  return (
    <div
      role="listitem"
      className={cn("group flex flex-col items-center", className)}
      {...props}
    >
      <div
        tabIndex={0}
        className="size-20 sm:size-24 rounded-2xl bg-[var(--skills-tile-bg)] border border-white/[0.08] flex items-center justify-center p-2.5 sm:p-3 overflow-hidden cursor-default motion-safe:transition-colors motion-safe:duration-150 group-hover:border-white/25 group-hover:bg-[var(--skills-tile-bg-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020104]"
      >
        <SkillIconRenderer
          icon={iconIdentifier}
          skillId={skill.id}
          className="size-12 sm:size-14"
        />
      </div>

      <span className="mt-2.5 text-center font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.06em] leading-snug text-white/90 group-hover:text-white motion-safe:transition-colors motion-safe:duration-150">
        {skill.name}
      </span>
    </div>
  )
}
