"use client"

import * as React from "react"
import { AlertCircle, FolderCode } from "lucide-react"
import {
  defaultSkillsList,
  skillsConfig as defaultSkillsConfigData,
  type SkillItem,
  type SkillsSectionProps,
} from "@/lib/skills-config"
import { SkillTile } from "./skill-tile"
import { SkillsSkeleton } from "./skills-skeleton"
import { cn } from "@/lib/utils"

interface CategoryFilterOption {
  id: string
  label: string
  announcementLabel: string
  category: string | null
}

const CATEGORY_FILTERS: readonly CategoryFilterOption[] = [
  { id: "all", label: "ALL", announcementLabel: "All", category: null },
  { id: "frontend", label: "FRONTEND", announcementLabel: "Frontend", category: "frontend" },
  { id: "backend", label: "BACKEND", announcementLabel: "Backend", category: "backend" },
  { id: "database", label: "DATA & CLOUD", announcementLabel: "Data & Cloud", category: "database" },
  { id: "ai-tools", label: "AI & TOOLS", announcementLabel: "AI & Tools", category: "ai-tools" },
]

export function ToolsSection({
  config = defaultSkillsConfigData,
  skills,
  isLoading = false,
  error = null,
  onRetry,
  className,
  title = "TOOLS I USE",
  description = "Developer tools I build with.",
  sectionNumber = "03",
  pauseOnHover,
}: SkillsSectionProps) {
  void pauseOnHover

  const [activeCategory, setActiveCategory] = React.useState<string | null>(null)

  const resolvedSkills = React.useMemo<SkillItem[]>(() => {
    if (skills !== undefined) return skills
    if (config?.skills !== undefined) return config.skills
    if (config?.categories) {
      const seen = new Set<string>()
      const flattened: SkillItem[] = []
      for (const category of config.categories) {
        for (const entry of category.skills) {
          if (typeof entry === "string") {
            const id = entry.toLowerCase().replace(/[^a-z0-9]+/g, "-")
            if (!seen.has(id)) {
              seen.add(id)
              flattened.push({
                id,
                name: entry,
                category: category.id,
                badgeColor: "sky",
                icon: "Code2",
              })
            }
          } else if (!seen.has(entry.id)) {
            seen.add(entry.id)
            flattened.push(entry)
          }
        }
      }
      return flattened
    }
    return defaultSkillsList
  }, [skills, config])

  if (isLoading) {
    return (
      <section
        id="tools"
        className="scroll-mt-20"
        aria-busy="true"
        aria-label="Tools I Use"
      >
        <SkillsSkeleton showHeader className={className} />
      </section>
    )
  }

  const handleSelectCategory = (category: string | null) => {
    setActiveCategory((current) => {
      if (category === null) return null
      return current === category ? null : category
    })
  }

  const filteredSkills = activeCategory
    ? resolvedSkills.filter((skill) => skill.category === activeCategory)
    : resolvedSkills

  const activeFilterOption = CATEGORY_FILTERS.find(
    (option) => option.category === activeCategory
  )

  const liveAnnouncement = activeCategory
    ? `Showing ${filteredSkills.length} ${filteredSkills.length === 1 ? "tool" : "tools"} in ${activeFilterOption?.announcementLabel ?? activeCategory}`
    : `Showing all ${resolvedSkills.length} ${resolvedSkills.length === 1 ? "tool" : "tools"}`

  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      className={cn(
        "scroll-mt-20 relative w-full overflow-x-clip section-obsidian-glow-bl border-t border-white/[0.08] py-16 sm:py-20 lg:py-24 xl:py-28",
        className
      )}
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-14 xl:px-20">
        {/* Zone A: Flush-Left Header Stack */}
        <div className="flex flex-col items-start text-left mb-8 sm:mb-10 lg:mb-12">
          <span className="inline-flex items-center justify-center rounded-full border border-white/30 px-3.5 py-1 font-mono text-xs tabular-nums tracking-[0.12em] text-white/75 mb-4">
            {sectionNumber}
          </span>

          <h2
            id="tools-heading"
            className="font-display text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.95] tracking-[-0.01em] uppercase text-white"
          >
            {title}
          </h2>

          {description && (
            <p className="mt-4 font-mono text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
              {description}
            </p>
          )}
        </div>

        {/* Zone B: Editorial Category Filter Bar */}
        {!error && resolvedSkills.length > 0 && (
          <div className="mb-8 sm:mb-10 lg:mb-12">
            <div
              role="group"
              aria-label="Filter tools by category"
              className="flex flex-wrap items-center gap-2 sm:gap-2.5"
            >
              {CATEGORY_FILTERS.map((option) => {
                const isActive = activeCategory === option.category
                const count =
                  option.category === null
                    ? resolvedSkills.length
                    : resolvedSkills.filter(
                        (skill) => skill.category === option.category
                      ).length

                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSelectCategory(option.category)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.1em] cursor-pointer select-none motion-safe:transition-colors motion-safe:duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020104]",
                      isActive
                        ? "border-[#7C5CFA] bg-[#7C5CFA] text-white font-semibold hover:bg-[#8B5CF6] active:bg-[#6D4CE8]"
                        : "border-white/15 bg-[var(--skills-tile-bg)] text-white/75 hover:border-white/30 hover:bg-[var(--skills-tile-bg-hover)] hover:text-white active:bg-[#202028]"
                    )}
                  >
                    <span>{option.label}</span>
                    <span
                      className={cn(
                        "tabular-nums text-[11px]",
                        isActive ? "text-white/80" : "text-white/45"
                      )}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>

            <p className="sr-only" aria-live="polite" aria-atomic="true">
              {liveAnnouncement}
            </p>
          </div>
        )}

        {/* Zone C: Error, Empty, or Compact Square Icon Tile Grid */}
        {error ? (
          <div
            role="alert"
            className="max-w-md mx-auto rounded-2xl border border-rose-500/30 bg-[var(--skills-tile-bg)] py-12 px-6 text-center"
          >
            <div className="size-12 rounded-xl bg-rose-500/15 border border-rose-400/20 flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="size-6 text-rose-300" aria-hidden="true" />
            </div>
            <p className="text-sm font-semibold text-white">
              Unable to load tools
            </p>
            <p className="font-mono text-xs text-white/70 mt-1.5 leading-relaxed">
              {error}
            </p>
            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="mt-5 inline-flex items-center rounded-full border border-white/25 bg-white/[0.06] px-4 py-1.5 font-mono text-xs uppercase tracking-[0.1em] text-white cursor-pointer motion-safe:transition-colors motion-safe:duration-150 hover:border-white/40 hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020104]"
              >
                Retry
              </button>
            )}
          </div>
        ) : filteredSkills.length === 0 ? (
          <div className="max-w-md mx-auto rounded-2xl border border-dashed border-white/15 bg-[var(--skills-tile-bg)] py-14 px-6 text-center">
            <div className="size-12 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center mx-auto mb-4">
              <FolderCode className="size-6 text-white/60" aria-hidden="true" />
            </div>
            <p className="text-sm font-semibold text-white">
              {activeCategory
                ? "No tools found in this category"
                : "No tools currently cataloged"}
            </p>
            <p className="font-mono text-xs text-white/65 mt-1.5 leading-relaxed">
              {activeCategory
                ? "Try selecting another category or reset to view the full stack."
                : "Frameworks and developer tools will appear here once configured in the profile settings."}
            </p>
            {activeCategory && (
              <button
                type="button"
                onClick={() => setActiveCategory(null)}
                className="mt-5 inline-flex items-center rounded-full border border-[#7C5CFA] bg-[#7C5CFA] px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-white cursor-pointer motion-safe:transition-colors motion-safe:duration-150 hover:bg-[#8B5CF6] active:bg-[#6D4CE8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020104]"
              >
                VIEW ALL TOOLS
              </button>
            )}
          </div>
        ) : (
          <div
            role="list"
            aria-label="Tools I use"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-7 sm:gap-x-5 sm:gap-y-8 lg:gap-x-6 lg:gap-y-9"
          >
            {filteredSkills.map((skill) => (
              <SkillTile key={skill.id} skill={skill} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export const SkillsSection = ToolsSection
