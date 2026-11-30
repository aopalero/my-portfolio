"use client"

import * as React from "react"
import Image from "next/image"
import type { Project } from "@/lib/projects-config"
import { TechPill } from "./tech-pill"
import { CaseStudyDialog } from "./case-study-dialog"
import { FileText, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"

export interface ProjectCardProps {
  project: Project
  className?: string
  accentColor?: string
  isHighlighted?: boolean
  isDimmed?: boolean
}

const CATEGORY_ACCENT_MAP: Record<string, string> = {
  "Full-Stack & Generative AI": "#7DD3FC",
  "Data Systems & Cloud": "#8B5CF6",
  "Document AI & ML": "#4F46E5",
}

const HIGHLIGHT_BORDER_MAP: Record<string, string> = {
  "#7DD3FC": "border-[#7DD3FC]/60",
  "#8B5CF6": "border-[#8B5CF6]/60",
  "#4F46E5": "border-[#4F46E5]/60",
  "#A78BFA": "border-[#A78BFA]/60",
}

function getDefaultAccentColor(category: string): string {
  return CATEGORY_ACCENT_MAP[category] ?? "#A78BFA"
}

function getHighlightBorderClass(accentHex: string): string {
  return HIGHLIGHT_BORDER_MAP[accentHex.toUpperCase()] ?? "border-white/35"
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  )
}

export function ProjectCard({
  project,
  className,
  accentColor,
  isHighlighted = false,
  isDimmed = false,
}: ProjectCardProps) {
  const [isCaseStudyOpen, setIsCaseStudyOpen] = React.useState(false)
  const [failedImageSrc, setFailedImageSrc] = React.useState<string | null>(null)

  const { id, title, category, shortDescription, techStack, image, liveUrl, githubUrl } = project
  const resolvedAccentColor = accentColor ?? getDefaultAccentColor(category)
  const hasImageError = failedImageSrc === image.src
  const spotlightState = isHighlighted ? "active" : isDimmed ? "dimmed" : "default"

  return (
    <>
      <article
        data-spotlight={spotlightState}
        className={cn(
          "relative group flex flex-col justify-between rounded-2xl overflow-hidden bg-[var(--projects-card-bg)] border min-h-[460px] sm:min-h-[500px] lg:min-h-[540px] motion-safe:transition-[opacity,border-color] motion-safe:duration-200",
          isHighlighted
            ? cn("opacity-100", getHighlightBorderClass(resolvedAccentColor))
            : isDimmed
              ? "opacity-35 border-white/10 hover:opacity-75 hover:border-white/24 focus-within:opacity-100"
              : "opacity-100 border-white/10 hover:border-white/24",
          className
        )}
      >
        {/* Upper Artwork Layer (58% height) */}
        <div
          className="absolute inset-x-0 top-0 h-[58%] bg-[var(--projects-card-artwork-bg)] overflow-hidden"
          aria-hidden={hasImageError ? "true" : undefined}
        >
          {hasImageError ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 pb-10 text-center">
              <span
                className="h-px w-16 opacity-60"
                style={{ backgroundColor: resolvedAccentColor }}
                aria-hidden="true"
              />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-white/40">
                {id.replace(/-/g, " ")}
              </span>
            </div>
          ) : (
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1279px) 33vw, 440px"
              onError={() => setFailedImageSrc(image.src)}
              className="object-cover object-top motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-[1.03]"
            />
          )}
        </div>

        {/* Protective Gradient Scrims for WCAG AA/AAA Text Legibility */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0C10] via-[#0C0C10]/85 via-48% to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0C0C10]/65 via-transparent to-transparent"
          aria-hidden="true"
        />

        {/* Foreground Editorial Content Layer */}
        <div className="relative z-10 flex flex-col flex-1 justify-between p-5 sm:p-6 md:p-5 lg:p-6">
          {/* Top-Left Solid Dark Category Pill */}
          <div className="inline-flex items-center gap-2 self-start rounded-full bg-[#0C0C10]/85 border border-white/12 px-3 py-1">
            <span
              className="size-2 shrink-0 rounded-full"
              style={{ backgroundColor: resolvedAccentColor }}
              aria-hidden="true"
            />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-white/90">
              {category}
            </span>
          </div>

          {/* Bottom Content Zone */}
          <div className="mt-auto pt-36 sm:pt-44 lg:pt-48 flex flex-col">
            <h3 className="text-xl sm:text-[22px] font-heading font-bold tracking-tight leading-snug text-white">
              {title}
            </h3>

            <p className="mt-2 font-mono text-xs sm:text-sm leading-relaxed text-white/75 line-clamp-2">
              {shortDescription}
            </p>

            {/* Tech Stack Row (Max 4) */}
            <div
              className="mt-4 flex flex-wrap gap-1.5"
              aria-label={`${title} technologies`}
            >
              {techStack.slice(0, 4).map((tech) => (
                <TechPill key={tech} name={tech} variant="editorial" />
              ))}
            </div>

            {/* Footer Action Bar */}
            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setIsCaseStudyOpen(true)}
                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full border border-white/25 bg-white/[0.04] text-white font-mono text-xs font-semibold uppercase tracking-[0.08em] hover:bg-[#7C5CFA] hover:border-[#7C5CFA] hover:text-white active:bg-[#6D4CE8] motion-safe:active:scale-[0.98] motion-safe:transition-colors motion-safe:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0C10] cursor-pointer"
                aria-label={`Open case study for ${title}`}
              >
                <FileText className="size-3.5" aria-hidden="true" />
                <span>Case Study</span>
              </button>

              {/* External Quick Link Icons (36x36px touch targets) */}
              <div className="flex items-center gap-1">
                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="View Source Code"
                    aria-label={`View ${title} source code on GitHub (opens in new tab)`}
                    className="inline-flex size-9 items-center justify-center rounded-full text-white/70 hover:text-white hover:bg-white/10 active:bg-white/15 motion-safe:active:scale-95 motion-safe:transition-colors motion-safe:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0C10]"
                  >
                    <GitHubIcon className="size-4" />
                  </a>
                )}
                {liveUrl && (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Live Preview"
                    aria-label={`Open ${title} live preview (opens in new tab)`}
                    className="inline-flex size-9 items-center justify-center rounded-full text-white/70 hover:text-white hover:bg-white/10 active:bg-white/15 motion-safe:active:scale-95 motion-safe:transition-colors motion-safe:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0C10]"
                  >
                    <ExternalLink className="size-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Case Study Modal Dialog */}
      <CaseStudyDialog
        project={project}
        open={isCaseStudyOpen}
        onOpenChange={setIsCaseStudyOpen}
      />
    </>
  )
}
