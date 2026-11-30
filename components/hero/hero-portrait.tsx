"use client"

import * as React from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

export interface HeroPortraitProps {
  src?: string
  alt?: string
  fallbackInitials?: string
  name?: string
  role?: string
  className?: string
  preload?: boolean
  /**
   * @deprecated Use `preload` instead
   */
  priority?: boolean
  sizes?: string
}

export function HeroPortrait({
  src = "/images/hero-profile.png",
  alt = "Abel Palero - Full-Stack Developer",
  fallbackInitials = "AP",
  name = "Abel Palero",
  role = "Full-Stack Web Developer",
  className,
  preload,
  priority,
  sizes = "(max-width: 767px) 400px, (max-width: 1023px) 460px, 580px",
}: HeroPortraitProps) {
  const [prevSrc, setPrevSrc] = React.useState(src)
  const [failedSrc, setFailedSrc] = React.useState<string | null>(null)

  if (prevSrc !== src) {
    setPrevSrc(src)
    setFailedSrc(null)
  }

  const shouldPreload = preload ?? priority ?? true

  const showFallback = !src || failedSrc === src

  return (
    <div
      className={cn(
        "relative w-full h-full bg-transparent group flex flex-col justify-end items-center",
        className
      )}
    >
      {!showFallback ? (
        <Image
          src={src}
          alt={alt}
          fill
          preload={shouldPreload}
          sizes={sizes}
          className="object-contain object-bottom origin-bottom drop-shadow-[0_20px_44px_rgba(3,3,5,0.75)] motion-safe:transition-transform motion-safe:duration-300 ease-out motion-safe:group-hover:scale-[1.01]"
          onError={() => setFailedSrc(src)}
        />
      ) : (
        <div
          className="w-full max-w-[300px] sm:max-w-[340px] h-[85%] min-h-[260px] flex flex-col items-center justify-center p-6 text-center bg-[var(--hero-bg-obsidian)]/80 border border-white/15 border-b-0 rounded-t-3xl"
          role="img"
          aria-label={alt || `${name} monogram`}
        >
          <div className="size-18 sm:size-22 rounded-2xl bg-white/[0.06] border border-white/15 flex items-center justify-center mb-3.5 ring-1 ring-[var(--hero-accent-primary)]/35">
            <span className="text-3xl sm:text-4xl font-display tracking-wide text-[var(--hero-accent-primary)] leading-none">
              {fallbackInitials}
            </span>
          </div>
          <span className="text-sm sm:text-base font-semibold text-[var(--hero-ink-primary)] tracking-tight">
            {name}
          </span>
          <span className="text-xs text-[var(--hero-ink-muted)] font-medium mt-1">
            {role}
          </span>
        </div>
      )}
    </div>
  )
}
