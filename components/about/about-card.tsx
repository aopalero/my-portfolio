import * as React from "react"
import type { AboutCardProps } from "@/lib/about-config"
import { AboutPortrait } from "./about-portrait"
import { NarrativePillarCard } from "./narrative-pillar-card"
import { cn } from "@/lib/utils"

export function AboutCard({
  config,
  sectionNumber,
  sectionTitle,
  subtitle,
  paragraphs: paragraphsProp,
  portrait: portraitProp,
  imageSrc,
  imageAlt,
  fallbackInitials,
  highlights: highlightsProp,
  className,
}: AboutCardProps) {
  const paragraphs =
    paragraphsProp ??
    config?.paragraphs ??
    (config?.leadParagraph
      ? [config.leadParagraph, config.bodyParagraph].filter((p): p is string => Boolean(p))
      : [])

  const highlights = highlightsProp ?? config?.highlights ?? config?.pillars ?? []

  const resolvedSectionNumber = sectionNumber ?? config?.sectionNumber ?? "04"
  const resolvedSubtitle = subtitle !== undefined ? subtitle : (config?.subtitle ?? "Nice to meet you!")
  const resolvedPortraitSrc =
    imageSrc ?? portraitProp?.src ?? config?.portrait?.src ?? config?.imageSrc ?? "/images/hero-profile.png"
  const resolvedPortraitAlt =
    imageAlt ?? portraitProp?.alt ?? config?.portrait?.alt ?? config?.imageAlt ?? "Abel Palero - Full-Stack Developer"
  const resolvedFallbackInitials =
    fallbackInitials ?? portraitProp?.fallbackInitials ?? config?.portrait?.fallbackInitials ?? "AP"

  return (
    <div className={cn("w-full", className)}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
        {/* Left Column: Narrative & Highlights (7 Cols on lg+) */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {sectionTitle && (
            <>
              <span className="inline-flex items-center justify-center rounded-full border border-white/30 px-3.5 py-1 font-mono text-xs tabular-nums tracking-[0.12em] text-white/75 mb-4">
                {resolvedSectionNumber}
              </span>

              <h2
                id="about-heading"
                className="font-display text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.95] tracking-[-0.01em] uppercase text-white"
              >
                {sectionTitle}
              </h2>

              {resolvedSubtitle !== "" && (
                <p className="mt-4 font-mono text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
                  {resolvedSubtitle}
                </p>
              )}
            </>
          )}

          {paragraphs.length > 0 && (
            <div className={cn("space-y-4 max-w-xl", sectionTitle ? "mt-6" : "")}>
              {paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="font-mono text-sm sm:text-[15px] leading-relaxed font-normal text-white/80"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          )}

          {highlights.length > 0 && (
            <div
              role="list"
              aria-label="Engineering highlights"
              className="mt-8 w-full max-w-xl space-y-5"
            >
              {highlights.map((pillar) => (
                <NarrativePillarCard key={pillar.id} pillar={pillar} />
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Editorial Portrait Frame (5 Cols on lg+) */}
        <div className="lg:col-span-5 min-h-0 flex flex-col">
          <div className="relative w-full h-full flex-1 min-h-[300px] lg:min-h-0 max-w-md mx-auto lg:max-w-none">
            <AboutPortrait
              src={resolvedPortraitSrc}
              alt={resolvedPortraitAlt}
              fallbackInitials={resolvedFallbackInitials}
              className="w-full h-full"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
