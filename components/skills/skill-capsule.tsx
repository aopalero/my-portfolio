import * as React from "react"
import { cn } from "@/lib/utils"
import type { SkillBadgeColor, SkillCapsuleProps } from "@/lib/skills-config"
import { SkillIconRenderer } from "./skill-icon"

const badgeColorStyles: Record<
  SkillBadgeColor,
  { badge: string; icon: string }
> = {
  mint: {
    badge: "bg-emerald-100 dark:bg-emerald-500/20",
    icon: "text-emerald-600 dark:text-emerald-400",
  },
  sky: {
    badge: "bg-sky-100 dark:bg-sky-500/20",
    icon: "text-sky-600 dark:text-sky-400",
  },
  coral: {
    badge: "bg-rose-100 dark:bg-rose-500/20",
    icon: "text-rose-600 dark:text-rose-400",
  },
  lavender: {
    badge: "bg-purple-100 dark:bg-purple-500/20",
    icon: "text-purple-600 dark:text-purple-400",
  },
  amber: {
    badge: "bg-amber-100 dark:bg-amber-500/20",
    icon: "text-amber-600 dark:text-amber-400",
  },
  teal: {
    badge: "bg-cyan-100 dark:bg-cyan-500/20",
    icon: "text-cyan-600 dark:text-cyan-400",
  },
  cyan: {
    badge: "bg-cyan-100 dark:bg-cyan-500/20",
    icon: "text-cyan-600 dark:text-cyan-400",
  },
  violet: {
    badge: "bg-indigo-100 dark:bg-indigo-500/20",
    icon: "text-indigo-600 dark:text-indigo-400",
  },
  rose: {
    badge: "bg-pink-100 dark:bg-pink-500/20",
    icon: "text-pink-600 dark:text-pink-400",
  },
}

export function SkillCapsule({ skill, className, ...props }: SkillCapsuleProps) {
  const colorKey = (skill.badgeColor || skill.colorTheme || "sky") as SkillBadgeColor
  const colorToken = badgeColorStyles[colorKey] ?? badgeColorStyles.sky
  const iconIdentifier = skill.icon || skill.iconName || "Code2"

  return (
    <div
      role="listitem"
      tabIndex={0}
      className={cn(
        "rounded-full h-11 sm:h-12 pl-1.5 pr-4 sm:pr-5 py-1.5 flex items-center bg-white dark:bg-[#0D1520] border border-slate-200/80 dark:border-slate-800/80 shadow-xs hover:-translate-y-0.5 hover:shadow-sm hover:border-[#0891B2]/50 dark:hover:border-cyan-400/50 active:translate-y-0 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] dark:focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#090E17] transition-all duration-200 cursor-default select-none shrink-0",
        className
      )}
      {...props}
    >
      {/* Left circular badge with pastel tint */}
      <div
        className={cn(
          "size-8 sm:size-9 rounded-full shrink-0 flex items-center justify-center transition-colors duration-200",
          colorToken.badge,
          colorToken.icon
        )}
      >
        <SkillIconRenderer
          icon={iconIdentifier}
          skillId={skill.id}
          className="size-4 sm:size-4.5"
        />
      </div>

      {/* Skill name label */}
      <span className="text-xs sm:text-sm font-semibold tracking-tight whitespace-nowrap pl-2.5 sm:pl-3 text-[#0D2137] dark:text-slate-100">
        {skill.name}
      </span>
    </div>
  )
}
