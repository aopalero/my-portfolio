import * as React from "react"
import { featuredProjects, type Project } from "@/lib/projects-config"
import { ProjectCard } from "./project-card"
import { ProjectsSkeleton } from "./projects-skeleton"
import { cn } from "@/lib/utils"

export interface FeaturedProjectsSectionProps {
  projects?: Project[]
  isLoading?: boolean
  className?: string
  eyebrow?: string
  title?: string
  description?: string
  sectionNumber?: string
}

const CATEGORY_ACCENT_MAP: Record<string, string> = {
  "Full-Stack & Generative AI": "#7DD3FC",
  "Data Systems & Cloud": "#8B5CF6",
  "Document AI & ML": "#4F46E5",
}

function getCategoryAccentHex(category: string): string {
  return CATEGORY_ACCENT_MAP[category] ?? "#A78BFA"
}

export function FeaturedProjectsSection({
  projects = featuredProjects,
  isLoading = false,
  className,
  eyebrow,
  title = "FEATURED PROJECTS",
  description = "Selected engineering work focused on speed and clarity.",
  sectionNumber = "01",
}: FeaturedProjectsSectionProps) {
  void eyebrow

  if (isLoading) {
    return (
      <section
        id="projects"
        className="scroll-mt-20"
        aria-busy="true"
        aria-label="Featured Projects"
      >
        <ProjectsSkeleton className={className} />
      </section>
    )
  }

  const visibleProjects = projects.slice(0, 3)

  return (
    <section
      id="projects"
      className={cn(
        "scroll-mt-20 w-full section-obsidian-glow-bl border-t border-white/[0.08] py-16 sm:py-20 lg:py-24 xl:py-28",
        className
      )}
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-14 xl:px-20">
        {/* Zone A: Flush-Left Editorial Header Stack */}
        <div className="flex flex-col items-start text-left mb-10 sm:mb-12 lg:mb-14">
          <span className="inline-flex items-center justify-center rounded-full border border-white/30 px-3.5 py-1 font-mono text-xs tabular-nums tracking-[0.12em] text-white/75 mb-4">
            {sectionNumber}
          </span>

          <h2
            id="projects-heading"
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

        {/* Zone B: Content States */}
        {visibleProjects.length === 0 ? (
          <div className="max-w-md mx-auto rounded-2xl border border-dashed border-white/15 bg-[var(--projects-card-bg)] py-16 px-6 text-center">
            <p className="text-sm font-semibold text-white">
              No projects currently published
            </p>
            <p className="font-mono text-xs text-white/65 mt-1.5 leading-relaxed">
              New project case studies and demonstrations will appear here soon.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                accentColor={getCategoryAccentHex(project.category)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
