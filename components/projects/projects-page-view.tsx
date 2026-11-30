"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { featuredProjects, type Project } from "@/lib/projects-config"
import { ProjectCard } from "./project-card"
import { cn } from "@/lib/utils"

export interface ProjectsPageViewProps {
  projects?: Project[]
  className?: string
}

const CATEGORY_ACCENT_MAP: Record<string, string> = {
  "Full-Stack Web App": "#7DD3FC",
  "Enterprise Web App": "#8B5CF6",
  "Full-Stack & Generative AI": "#7DD3FC",
  "Data Systems & Cloud": "#8B5CF6",
  "Document AI & ML": "#4F46E5",
}

function getCategoryAccentHex(category: string): string {
  return CATEGORY_ACCENT_MAP[category] ?? "#A78BFA"
}

export function ProjectsPageView({
  projects = featuredProjects,
  className,
}: ProjectsPageViewProps) {
  return (
    <div
      className={cn(
        "section-obsidian-glow-br relative w-full min-h-[100svh] flex flex-col overflow-x-clip bg-[#020104]",
        className
      )}
    >
      {/* Top Utility Nav */}
      <nav
        aria-label="Projects navigation"
        className="mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-14 xl:px-20 pt-6 md:pt-8"
      >
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 shrink-0 rounded-full border border-white/20 bg-[#111116] px-3.5 py-2 sm:px-4 font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] text-white/85 cursor-pointer motion-safe:transition-colors motion-safe:duration-150 hover:border-[#A78BFA] hover:text-[#A78BFA] active:bg-[#1A1A20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020104]"
          >
            <ArrowLeft className="size-3.5 shrink-0" aria-hidden="true" />
            <span>BACK TO HOME</span>
          </Link>
        </div>
      </nav>

      {/* Projects Content Body */}
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-5 md:px-10 lg:px-14 xl:px-20 py-8 md:py-12">
        {/* Header Stack */}
        <div className="flex flex-col items-start text-left mb-10 sm:mb-12 lg:mb-14">
          <h1 className="font-display text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.95] tracking-[-0.01em] uppercase text-white">
            PROJECTS
          </h1>

          <p className="mt-4 font-mono text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
            Selected engineering work focused on speed and clarity.
          </p>
        </div>

        {/* 3-Column Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              accentColor={getCategoryAccentHex(project.category)}
            />
          ))}
        </div>
      </main>
    </div>
  )
}
