import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Download } from "lucide-react"
import { resumeConfig as defaultResumeConfig, type ResumeConfig } from "@/lib/resume-config"
import { cn } from "@/lib/utils"

export interface ResumePageViewProps {
  config?: ResumeConfig
  isLoading?: boolean
  error?: string | null
  onRetry?: () => void
  className?: string
}

export function ResumePageView({
  config = defaultResumeConfig,
  isLoading = false,
  error = null,
  onRetry,
  className,
}: ResumePageViewProps) {
  if (isLoading) {
    return <ResumeSkeleton className={className} />
  }

  const hasProfile = Boolean(config?.professionalProfile?.trim())
  const hasExperience = Boolean(config?.workExperience?.length)
  const hasCertifications = Boolean(config?.certifications?.length)
  const hasSkills = Boolean(config?.technicalSkills?.length)
  const hasAnyContent =
    hasProfile || hasExperience || hasCertifications || hasSkills

  return (
    <div
      className={cn(
        "section-obsidian-glow-br relative w-full min-h-[100svh] flex flex-col overflow-x-clip",
        className
      )}
    >
      {/* Top Utility Row */}
      <nav
        aria-label="Resume navigation"
        className="mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-14 xl:px-20 pt-6 md:pt-8 lg:pt-8"
      >
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 shrink-0 rounded-full border border-white/20 bg-[#111116] px-3.5 py-2 sm:px-4 font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] text-white/85 cursor-pointer motion-safe:transition-colors motion-safe:duration-150 hover:border-[#A78BFA] hover:text-[#A78BFA] active:bg-[#1A1A20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020104]"
          >
            <ArrowLeft className="size-3.5 shrink-0" aria-hidden="true" />
            <span>BACK TO HOME</span>
          </Link>

          <a
            href="/Abel-Palero-Resume.pdf"
            download="Abel-Palero-Resume.pdf"
            className="inline-flex items-center gap-2 shrink-0 rounded-full border border-[#A78BFA]/40 bg-[#7C5CFA]/15 px-3.5 py-2 sm:px-4 font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] text-white cursor-pointer motion-safe:transition-colors motion-safe:duration-150 hover:bg-[#7C5CFA] hover:border-[#7C5CFA] active:bg-[#6D4CE8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020104]"
          >
            <Download className="size-3.5 shrink-0" aria-hidden="true" />
            <span>DOWNLOAD RESUME</span>
          </a>
        </div>
      </nav>

      {/* 2-Column Classic Cardless Resume Sheet (Flush-Left Aligned with Back to Home) */}
      <div className="mx-auto w-full max-w-[1440px] flex-1 flex flex-col justify-center px-5 md:px-10 lg:px-14 xl:px-20 py-8 md:py-10">
        <article className="w-full">
        {/* Resume Header */}
        <header className="flex items-center justify-between gap-6 border-b border-white/15 pb-5 mb-8">
          <div>
            <h1 className="font-display uppercase text-white text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[0.95] tracking-[-0.01em]">
              {config.name}
            </h1>
            <p className="font-mono text-sm sm:text-base text-[#A78BFA] mt-2">
              {config.role}
            </p>
            {(config.email || config.github) && (
              <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs sm:text-sm text-white/70">
                {config.email && (
                  <a
                    href={`mailto:${config.email}`}
                    className="motion-safe:transition-colors motion-safe:duration-150 hover:text-[#A78BFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020104] rounded-sm"
                  >
                    {config.email}
                  </a>
                )}
                {config.email && config.github && (
                  <span className="text-white/30" aria-hidden="true">
                    |
                  </span>
                )}
                {config.github && (
                  <a
                    href={config.github.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="motion-safe:transition-colors motion-safe:duration-150 hover:text-[#A78BFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020104] rounded-sm"
                  >
                    {config.github.label}
                  </a>
                )}
              </div>
            )}
          </div>
          <div className="relative size-28 sm:size-32 md:size-36 shrink-0 rounded-full overflow-hidden border-2 border-[#A78BFA]/45 bg-[#111116]">
            <Image
              src="/images/hero-profile.png"
              alt={`${config.name} - ${config.role}`}
              fill
              preload
              sizes="(max-width: 639px) 112px, (max-width: 767px) 128px, 144px"
              className="object-cover object-top scale-[1.18] translate-x-[4%] translate-y-[12%]"
            />
          </div>
        </header>

        {error ? (
          <div role="alert" className="py-8">
            <p className="font-mono text-sm font-semibold text-rose-300">
              Unable to load resume details
            </p>
            <p className="font-mono text-xs sm:text-sm text-white/70 mt-1.5 leading-relaxed">
              {error}
            </p>
            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="mt-5 inline-flex items-center rounded-full border border-white/25 bg-white/[0.06] px-4 py-1.5 font-mono text-xs uppercase tracking-[0.1em] text-white cursor-pointer motion-safe:transition-colors motion-safe:duration-150 hover:border-[#A78BFA] hover:text-[#A78BFA] active:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020104]"
              >
                Retry
              </button>
            )}
          </div>
        ) : !hasAnyContent ? (
          <div className="py-8">
            <p className="font-mono text-sm font-semibold text-white">
              Resume details in progress
            </p>
            <p className="font-mono text-xs sm:text-sm text-white/65 mt-1.5 leading-relaxed">
              Experience, certifications, and core technical skills will appear here once published.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Column: Professional Profile & Work Experience */}
            <div className="lg:col-span-7 space-y-8">
              {/* Professional Profile */}
              {hasProfile && (
                <section aria-labelledby="resume-profile-heading">
                  <h2
                    id="resume-profile-heading"
                    className="font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-[#A78BFA] border-b border-white/10 pb-1.5 mb-3"
                  >
                    PROFESSIONAL PROFILE
                  </h2>
                  <p className="font-mono text-sm sm:text-[15px] leading-relaxed text-white/85">
                    {config.professionalProfile}
                  </p>
                </section>
              )}

              {/* Work Experience */}
              {hasExperience && (
                <section aria-labelledby="resume-experience-heading">
                  <h2
                    id="resume-experience-heading"
                    className="font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-[#A78BFA] border-b border-white/10 pb-1.5 mb-3"
                  >
                    WORK EXPERIENCE
                  </h2>
                  <ul role="list" className="space-y-4">
                    {config.workExperience.map((item) => (
                      <li key={item.id}>
                        <h3 className="font-mono text-sm sm:text-[15px] font-semibold text-white">
                          {item.role}
                        </h3>
                        <p className="font-mono text-xs sm:text-sm text-white/70 mt-0.5">
                          {item.organization}
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            {/* Right Column: Certification & Technical Skills */}
            <div className="lg:col-span-5 space-y-8">
              {/* Certification */}
              {hasCertifications && (
                <section aria-labelledby="resume-certification-heading">
                  <h2
                    id="resume-certification-heading"
                    className="font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-[#A78BFA] border-b border-white/10 pb-1.5 mb-3"
                  >
                    CERTIFICATION
                  </h2>
                  <ul role="list" className="space-y-2">
                    {config.certifications.map((cert) => (
                      <li
                        key={cert.id}
                        className="font-mono text-sm sm:text-[15px] font-medium text-white/90"
                      >
                        {cert.title}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Technical Skills */}
              {hasSkills && (
                <section aria-labelledby="resume-skills-heading">
                  <h2
                    id="resume-skills-heading"
                    className="font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-[#A78BFA] border-b border-white/10 pb-1.5 mb-3"
                  >
                    TECHNICAL SKILLS
                  </h2>
                  <ul
                    role="list"
                    aria-label="Core technical skills"
                    className="list-disc pl-5 space-y-1.5 marker:text-[#A78BFA] font-mono text-sm sm:text-[15px] text-white/85"
                  >
                    {config.technicalSkills.map((skill) => (
                      <li key={skill.id}>{skill.title}</li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>
        )}
        </article>
      </div>
    </div>
  )
}

export function ResumeSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "section-obsidian-glow-br relative w-full min-h-[100svh] flex flex-col overflow-x-clip",
        className
      )}
      role="status"
      aria-busy="true"
      aria-label="Loading resume"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-14 xl:px-20 pt-6 md:pt-8 lg:pt-8 flex items-center justify-between gap-4">
        <div className="h-9 w-36 rounded-full bg-white/15 border border-white/10 motion-safe:animate-pulse" />
        <div className="h-9 w-44 rounded-full bg-white/15 border border-white/10 motion-safe:animate-pulse" />
      </div>

      <div className="mx-auto w-full max-w-[1440px] flex-1 flex flex-col justify-center px-5 md:px-10 lg:px-14 xl:px-20 py-8 md:py-10">
        <div className="w-full">
        {/* Header skeleton */}
        <div className="flex items-center justify-between gap-6 border-b border-white/15 pb-5 mb-8">
          <div>
            <div className="h-12 sm:h-14 w-64 sm:w-80 rounded bg-white/15 motion-safe:animate-pulse" />
            <div className="mt-2.5 h-4 w-52 rounded bg-white/12 motion-safe:animate-pulse" />
            <div className="mt-1.5 h-3.5 w-44 rounded bg-white/10 motion-safe:animate-pulse" />
          </div>
          <div className="size-28 sm:size-32 md:size-36 shrink-0 rounded-full bg-white/12 border border-white/10 motion-safe:animate-pulse" />
        </div>

        {/* 2-Column Section Skeletons */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-8">
            {/* Professional Profile */}
            <div>
              <div className="border-b border-white/10 pb-1.5 mb-3">
                <div className="h-3.5 w-44 rounded bg-white/15 motion-safe:animate-pulse" />
              </div>
              <div className="space-y-2">
                <div className="h-4 w-full rounded bg-white/10 motion-safe:animate-pulse" />
                <div className="h-4 w-4/5 rounded bg-white/10 motion-safe:animate-pulse" />
              </div>
            </div>

            {/* Work Experience */}
            <div>
              <div className="border-b border-white/10 pb-1.5 mb-3">
                <div className="h-3.5 w-36 rounded bg-white/15 motion-safe:animate-pulse" />
              </div>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="h-4 w-56 rounded bg-white/12 motion-safe:animate-pulse" />
                  <div className="h-3.5 w-80 max-w-full rounded bg-white/10 motion-safe:animate-pulse" />
                </div>
                <div className="space-y-1.5">
                  <div className="h-4 w-44 rounded bg-white/12 motion-safe:animate-pulse" />
                  <div className="h-3.5 w-40 rounded bg-white/10 motion-safe:animate-pulse" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5 space-y-8">
            {/* Certification */}
            <div>
              <div className="border-b border-white/10 pb-1.5 mb-3">
                <div className="h-3.5 w-32 rounded bg-white/15 motion-safe:animate-pulse" />
              </div>
              <div className="h-4 w-64 rounded bg-white/10 motion-safe:animate-pulse" />
            </div>

            {/* Technical Skills */}
            <div>
              <div className="border-b border-white/10 pb-1.5 mb-3">
                <div className="h-3.5 w-36 rounded bg-white/15 motion-safe:animate-pulse" />
              </div>
              <div className="space-y-2 pl-5">
                <div className="h-4 w-56 rounded bg-white/10 motion-safe:animate-pulse" />
                <div className="h-4 w-48 rounded bg-white/10 motion-safe:animate-pulse" />
                <div className="h-4 w-40 rounded bg-white/10 motion-safe:animate-pulse" />
                <div className="h-4 w-52 rounded bg-white/10 motion-safe:animate-pulse" />
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  )
}
