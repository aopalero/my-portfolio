import * as React from "react"
import {
  AlertCircle,
  Code2,
  Database,
  GitBranch,
  Layers,
  type LucideIcon,
} from "lucide-react"
import {
  coreTechnicalSkills,
  type CoreTechnicalSkill,
  type CoreTechnicalSkillIcon,
} from "@/lib/resume-config"
import { cn } from "@/lib/utils"

const CORE_SKILL_ICON_MAP: Record<CoreTechnicalSkillIcon, LucideIcon> = {
  Layers,
  Code2,
  GitBranch,
  Database,
}

export interface TechnicalSkillsSectionProps {
  skills?: CoreTechnicalSkill[]
  sectionNumber?: string
  title?: string
  description?: string
  isLoading?: boolean
  error?: string | null
  onRetry?: () => void
  className?: string
}

export function TechnicalSkillsSection({
  skills = coreTechnicalSkills,
  sectionNumber = "02",
  title = "TECHNICAL SKILLS",
  description = "Core engineering disciplines I specialize in.",
  isLoading = false,
  error = null,
  onRetry,
  className,
}: TechnicalSkillsSectionProps) {
  if (isLoading) {
    return (
      <TechnicalSkillsSkeleton className={className} />
    )
  }

  return (
    <section
      id="skills"
      aria-labelledby="technical-skills-heading"
      className={cn(
        "scroll-mt-20 relative w-full overflow-x-clip section-obsidian-glow-br border-t border-white/[0.08] py-16 sm:py-20 lg:py-24 xl:py-28",
        className
      )}
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-14 xl:px-20">
        {/* Flush-Left Header Stack */}
        <div className="flex flex-col items-start text-left mb-8 sm:mb-10 lg:mb-12">
          <span className="inline-flex items-center justify-center rounded-full border border-white/30 px-3.5 py-1 font-mono text-xs tabular-nums tracking-[0.12em] text-white/75 mb-4">
            {sectionNumber}
          </span>

          <h2
            id="technical-skills-heading"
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

        {/* Error, Empty, or 4-Card Core Discipline Grid */}
        {error ? (
          <div
            role="alert"
            className="max-w-md mx-auto rounded-2xl border border-rose-500/30 bg-[#111116] py-12 px-6 text-center"
          >
            <div className="size-12 rounded-xl bg-rose-500/15 border border-rose-400/20 flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="size-6 text-rose-300" aria-hidden="true" />
            </div>
            <p className="text-sm font-semibold text-white">
              Unable to load technical skills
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
        ) : skills.length === 0 ? (
          <div className="max-w-md mx-auto rounded-2xl border border-dashed border-white/15 bg-[#111116] py-14 px-6 text-center">
            <div className="size-12 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center mx-auto mb-4">
              <Layers className="size-6 text-white/60" aria-hidden="true" />
            </div>
            <p className="text-sm font-semibold text-white">
              No core technical skills configured
            </p>
            <p className="font-mono text-xs text-white/65 mt-1.5 leading-relaxed">
              Core engineering disciplines will appear here once configured.
            </p>
          </div>
        ) : (
          <ul
            role="list"
            aria-label="Core technical skills"
            className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5"
          >
            {skills.map((skill) => {
              const Icon = CORE_SKILL_ICON_MAP[skill.icon] ?? Layers
              return (
                <li
                  key={skill.id}
                  className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111116] px-6 py-5 sm:px-7 sm:py-6 flex items-center justify-between gap-4 motion-safe:transition-colors motion-safe:duration-150 hover:border-[#8B5CF6]/50 hover:bg-[#14141B]"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="size-11 sm:size-12 rounded-xl border border-[#A78BFA]/20 bg-[#7C5CFA]/12 flex items-center justify-center shrink-0">
                      <Icon
                        className="size-5 sm:size-6 text-[#A78BFA]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-heading text-base sm:text-lg font-semibold text-white leading-snug tracking-[-0.01em]">
                      {skill.title}
                    </h3>
                  </div>

                  <span className="shrink-0 rounded-full border border-[#A78BFA]/30 bg-[#7C5CFA]/15 px-3 py-1 font-mono text-xs tabular-nums tracking-[0.08em] text-[#A78BFA]">
                    {skill.index}
                  </span>

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#8B5CF6]/50 to-transparent"
                  />
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}

export function TechnicalSkillsSkeleton({
  className,
}: {
  className?: string
}) {
  return (
    <section
      id="skills"
      aria-busy="true"
      aria-label="Loading technical skills"
      role="status"
      className={cn(
        "scroll-mt-20 relative w-full overflow-x-clip section-obsidian-glow-br border-t border-white/[0.08] py-16 sm:py-20 lg:py-24 xl:py-28",
        className
      )}
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-14 xl:px-20">
        <div className="flex flex-col items-start text-left mb-8 sm:mb-10 lg:mb-12">
          <div className="h-6 w-12 rounded-full bg-white/15 mb-4 motion-safe:animate-pulse" />
          <div className="h-12 sm:h-16 w-64 sm:w-80 rounded-md bg-white/12 motion-safe:animate-pulse" />
          <div className="mt-4 h-4 w-72 rounded bg-white/10 motion-safe:animate-pulse" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-white/10 bg-[#111116] px-6 py-5 sm:px-7 sm:py-6 flex items-center justify-between gap-4 motion-safe:animate-pulse"
            >
              <div className="flex items-center gap-4">
                <div className="size-11 sm:size-12 rounded-xl bg-white/10 shrink-0" />
                <div className="h-5 w-44 sm:w-56 rounded bg-white/15" />
              </div>
              <div className="h-6 w-11 rounded-full bg-white/10 shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
