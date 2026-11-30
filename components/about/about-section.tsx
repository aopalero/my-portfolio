import * as React from "react"
import { AlertCircle, User } from "lucide-react"
import {
  aboutConfig as defaultAboutConfigData,
  type AboutSectionProps,
} from "@/lib/about-config"
import { AboutCard } from "./about-card"
import { AboutSkeleton } from "./about-skeleton"
import { cn } from "@/lib/utils"

export function AboutSection({
  config = defaultAboutConfigData,
  isLoading = false,
  error = null,
  onRetry,
  className,
  title,
  subtitle,
  sectionNumber,
}: AboutSectionProps) {
  const resolvedSectionNumber = sectionNumber ?? config?.sectionNumber ?? "04"
  const sectionTitle = title ?? config?.sectionTitle ?? "About Me"
  const resolvedSubtitle = subtitle !== undefined ? subtitle : (config?.subtitle ?? "Nice to meet you!")

  const paragraphs =
    config?.paragraphs ??
    (config?.leadParagraph
      ? [config.leadParagraph, config.bodyParagraph].filter((p): p is string => Boolean(p))
      : [])

  const hasContent = paragraphs.some((p) => p && p.trim().length > 0)

  if (isLoading) {
    return (
      <section
        id="about"
        className="scroll-mt-20"
        aria-busy="true"
        aria-label="About Me"
      >
        <AboutSkeleton showHeader className={className} />
      </section>
    )
  }

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className={cn(
        "scroll-mt-20 relative w-full overflow-x-clip section-obsidian-glow-br border-t border-white/[0.08] py-16 sm:py-20 lg:py-24 xl:py-28",
        className
      )}
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-14 xl:px-20">
        {error ? (
          <>
            <div className="flex flex-col items-start text-left mb-10">
              <span className="inline-flex items-center justify-center rounded-full border border-white/30 px-3.5 py-1 font-mono text-xs tabular-nums tracking-[0.12em] text-white/75 mb-4">
                {resolvedSectionNumber}
              </span>
              <h2
                id="about-heading"
                className="font-display text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.95] tracking-[-0.01em] uppercase text-white"
              >
                {sectionTitle}
              </h2>
            </div>

            <div
              role="alert"
              className="max-w-md mx-auto rounded-2xl border border-rose-500/30 bg-[var(--about-frame-bg)] py-12 px-6 text-center"
            >
              <div className="size-12 rounded-xl bg-rose-500/15 border border-rose-400/20 flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="size-6 text-rose-300" aria-hidden="true" />
              </div>
              <p className="text-sm font-semibold text-white">
                Unable to load section content
              </p>
              <p className="font-mono text-xs text-white/70 mt-1.5 leading-relaxed">
                {error}
              </p>
              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="mt-5 inline-flex items-center rounded-full border border-white/25 bg-white/[0.06] px-4 py-1.5 font-mono text-xs uppercase tracking-[0.1em] text-white cursor-pointer motion-safe:transition-colors motion-safe:duration-150 hover:border-white/40 hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111116]"
                >
                  Retry
                </button>
              )}
            </div>
          </>
        ) : !hasContent ? (
          <>
            <div className="flex flex-col items-start text-left mb-10">
              <span className="inline-flex items-center justify-center rounded-full border border-white/30 px-3.5 py-1 font-mono text-xs tabular-nums tracking-[0.12em] text-white/75 mb-4">
                {resolvedSectionNumber}
              </span>
              <h2
                id="about-heading"
                className="font-display text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.95] tracking-[-0.01em] uppercase text-white"
              >
                {sectionTitle}
              </h2>
            </div>

            <div className="max-w-md mx-auto rounded-2xl border border-dashed border-white/15 bg-[var(--about-frame-bg)] py-14 px-6 text-center">
              <div className="size-12 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center mx-auto mb-4">
                <User className="size-6 text-white/60" aria-hidden="true" />
              </div>
              <p className="text-sm font-semibold text-white">
                About story in progress
              </p>
              <p className="font-mono text-xs text-white/65 mt-1.5 leading-relaxed">
                Personal background, engineering philosophy, and career goals will appear here once published.
              </p>
            </div>
          </>
        ) : (
          <AboutCard
            config={config}
            sectionNumber={resolvedSectionNumber}
            sectionTitle={sectionTitle}
            subtitle={resolvedSubtitle}
          />
        )}
      </div>
    </section>
  )
}
