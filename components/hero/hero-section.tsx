import * as React from "react"
import Link from "next/link"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import {
  profileConfig,
  type HeroDisplayConfig,
  type ProfileConfig,
} from "@/lib/profile-config"
import { HeroPortrait } from "./hero-portrait"
import { cn } from "@/lib/utils"

const DEFAULT_HERO_DISPLAY: HeroDisplayConfig = {
  eyebrowLines: ["LET'S BUILD", "SOMETHING GREAT"],
  headlineLines: ["FULL-STACK", "DEVELOPER"],
  tagline: "CLEAN ARCHITECTURE. SCALABLE CODE. REAL IMPACT.",
  contactLines: [
    { text: "0854-365-899", isNumeric: true },
    { text: "yourwebsite.com" },
  ],
}

export interface HeroSectionProps {
  profile?: ProfileConfig
  isLoading?: boolean
  className?: string
}

export function HeroSection({
  profile = profileConfig,
  isLoading = false,
  className,
}: HeroSectionProps) {
  if (isLoading) {
    return <HeroSectionSkeleton className={className} />
  }

  const { name, role, portrait, avatar } = profile
  const display =
    profile.heroDisplay ?? profileConfig.heroDisplay ?? DEFAULT_HERO_DISPLAY

  const portraitSrc = portrait?.src || "/images/hero-profile.png"
  const portraitAlt = portrait?.alt || `${name} - ${role}`
  const portraitInitials =
    portrait?.fallbackInitials || avatar?.fallbackInitials || "AP"

  const contactLines = display.contactLines ?? []
  const resumeHref = profile.resume?.href || "/resume"
  const resumeLabel = profile.resume?.label || "MY RESUME"

  return (
    <section
      className={cn(
        "hero-editorial-surface relative w-full overflow-x-clip min-h-[100svh] md:min-h-[620px] lg:min-h-[min(100svh,880px)] flex flex-col",
        className
      )}
      aria-label="Introduction"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1440px] flex-1 h-full flex flex-col justify-between px-5 pt-7 pb-0 md:px-10 md:py-10 lg:px-14 xl:px-20 lg:py-12">
        {/* Zone A — Top Utility Row: Selectable Eyebrow (Left) + MY RESUME CTA (Right) */}
        <div className="relative z-20 flex items-center justify-between gap-4">
          <div className="flex flex-col font-mono text-[11px] sm:text-xs lg:text-[13px] font-normal uppercase tracking-[0.14em] leading-[1.45] text-[var(--hero-ink-primary)]">
            <span>{display.eyebrowLines[0]}</span>
            <span>{display.eyebrowLines[1]}</span>
          </div>

          <Link
            href={resumeHref}
            className="inline-flex items-center gap-1.5 sm:gap-2 shrink-0 rounded-full border border-[#A78BFA]/40 bg-[#7C5CFA]/15 px-3.5 py-2 sm:px-4 sm:py-2 font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] text-white cursor-pointer motion-safe:transition-colors motion-safe:duration-150 hover:bg-[#7C5CFA] hover:border-[#7C5CFA] active:bg-[#6D4CE8] active:border-[#6D4CE8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020104]"
          >
            <span>{resumeLabel}</span>
            <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        {/* Zone B — Editorial Display Core (Flush-Left Axis) */}
        <div className="relative z-20 my-auto py-8 md:py-10 md:max-w-[58%] lg:max-w-[60%] flex flex-col items-start text-left">
          <h1 className="flex flex-col items-start gap-1.5 sm:gap-2 lg:gap-3 font-display uppercase text-[var(--hero-ink-primary)] tracking-[-0.01em]">
            <span className="block text-[clamp(3.5rem,9.4vw,8.75rem)] leading-[0.88]">
              {display.headlineLines[0]}
            </span>
            <span className="sr-only"> </span>
            <span className="block text-[clamp(3.5rem,9.4vw,8.75rem)] leading-[0.88]">
              {display.headlineLines[1]}
            </span>
          </h1>

          {display.tagline && (
            <p className="mt-3 sm:mt-3.5 whitespace-nowrap font-mono text-[clamp(0.5625rem,2.6vw,0.6875rem)] sm:text-[11px] lg:text-[12px] xl:text-[12.5px] font-normal uppercase tracking-[0.04em] sm:tracking-[0.06em] lg:tracking-[0.08em] leading-[1.4] text-[var(--hero-ink-primary)]">
              {display.tagline}
            </p>
          )}
        </div>

        {/* Zone C — Bottom-Left Attribution Metadata + MY PROJECTS CTA */}
        <div className="relative z-20 flex flex-wrap items-center gap-x-6 gap-y-3 sm:gap-x-8 md:max-w-[58%] lg:max-w-[60%]">
          {contactLines.length > 0 && (
            <div className="flex flex-col items-start gap-0.5 font-mono text-[11px] sm:text-xs lg:text-[13px] font-normal tracking-[0.14em] leading-[1.55] text-[var(--hero-ink-primary)]">
              {contactLines.map((line) => {
                const lineClass = cn(
                  line.isNumeric && "tabular-nums",
                  line.href &&
                  "hover:text-[var(--hero-accent-primary)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hero-accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--hero-bg-obsidian)] rounded-sm"
                )

                if (line.href) {
                  const isExternal =
                    line.href.startsWith("http://") ||
                    line.href.startsWith("https://")
                  return (
                    <a
                      key={line.text}
                      href={line.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className={lineClass}
                    >
                      {line.text}
                    </a>
                  )
                }

                return (
                  <span key={line.text} className={lineClass}>
                    {line.text}
                  </span>
                )
              })}
            </div>
          )}

          <a
            href="#projects"
            className="inline-flex items-center gap-1.5 sm:gap-2 shrink-0 rounded-full border border-[#A78BFA]/40 bg-[#7C5CFA]/15 px-3.5 py-2 sm:px-4 sm:py-2 font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] text-white cursor-pointer motion-safe:transition-colors motion-safe:duration-150 hover:bg-[#7C5CFA] hover:border-[#7C5CFA] active:bg-[#6D4CE8] active:border-[#6D4CE8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020104]"
          >
            <span>MY PROJECTS</span>
            <ArrowDown className="size-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* Zone D — Right-Side Bottom-Anchored Cutout Portrait */}
        <div className="mt-6 w-full max-w-[340px] mx-auto h-[360px] sm:max-w-[400px] sm:h-[420px] md:mt-0 md:mx-0 md:absolute md:bottom-0 md:z-10 md:w-[42%] md:max-w-[460px] md:h-[90%] md:right-[4%] lg:w-[42%] lg:max-w-[540px] lg:h-[94%] lg:right-[7%] xl:w-[40%] xl:max-w-[580px] xl:h-[95%] xl:right-[9%]">
          <HeroPortrait
            src={portraitSrc}
            alt={portraitAlt}
            fallbackInitials={portraitInitials}
            name={name}
            role={role}
            preload={true}
          />
        </div>
      </div>
    </section>
  )
}

export function HeroSectionSkeleton({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        "hero-editorial-surface relative w-full overflow-x-clip min-h-[100svh] md:min-h-[620px] lg:min-h-[min(100svh,880px)] flex flex-col",
        className
      )}
      aria-label="Loading profile"
      role="status"
      aria-busy="true"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1440px] flex-1 h-full flex flex-col justify-between px-5 pt-7 pb-0 md:px-10 md:py-10 lg:px-14 xl:px-20 lg:py-12">
        {/* Top Utility Row Skeleton */}
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="h-3 w-24 rounded bg-white/15 motion-safe:animate-pulse" />
            <div className="h-3 w-36 rounded bg-white/15 motion-safe:animate-pulse" />
          </div>
          <div className="h-8 sm:h-9 w-28 sm:w-32 shrink-0 rounded-full bg-white/15 border border-white/10 motion-safe:animate-pulse" />
        </div>

        {/* Main Editorial Headline Skeleton */}
        <div className="my-auto py-8 md:py-10 md:max-w-[58%] lg:max-w-[60%] flex flex-col items-start">
          <div className="h-14 sm:h-24 lg:h-32 w-64 sm:w-[420px] lg:w-[540px] rounded-md bg-white/12 motion-safe:animate-pulse mb-2.5" />
          <div className="h-14 sm:h-24 lg:h-32 w-48 sm:w-72 lg:w-96 rounded-md bg-white/12 motion-safe:animate-pulse mb-4" />
          <div className="h-3.5 w-64 sm:w-80 lg:w-96 rounded bg-white/12 motion-safe:animate-pulse" />
        </div>

        {/* Bottom-Left Contact + MY PROJECTS Skeleton */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:gap-x-8">
          <div className="space-y-1.5">
            <div className="h-3.5 w-28 rounded bg-white/15 motion-safe:animate-pulse" />
            <div className="h-3.5 w-36 rounded bg-white/15 motion-safe:animate-pulse" />
          </div>
          <div className="h-8 sm:h-9 w-32 sm:w-36 shrink-0 rounded-full bg-white/15 border border-white/10 motion-safe:animate-pulse" />
        </div>

        {/* Bottom-Right Portrait Skeleton */}
        <div className="mt-6 w-full max-w-[340px] mx-auto h-[360px] sm:max-w-[400px] sm:h-[420px] md:mt-0 md:mx-0 md:absolute md:bottom-0 md:z-10 md:w-[42%] md:max-w-[460px] md:h-[90%] md:right-[4%] lg:w-[42%] lg:max-w-[540px] lg:h-[94%] lg:right-[7%] xl:w-[40%] xl:max-w-[580px] xl:h-[95%] xl:right-[9%] flex items-end justify-center">
          <div className="w-[82%] h-[90%] rounded-t-3xl bg-white/[0.08] border border-white/10 border-b-0 motion-safe:animate-pulse" />
        </div>
      </div>
    </section>
  )
}
