"use client"

import * as React from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

export interface AboutPortraitProps {
  src?: string
  alt?: string
  fallbackInitials?: string
  className?: string
  imageClassName?: string
  preload?: boolean
}

export function AboutPortrait({
  src = "/images/about-portrait.jpg",
  alt = "Abel Palero - Full-Stack Developer",
  fallbackInitials = "AP",
  className,
  imageClassName,
  preload = false,
}: AboutPortraitProps) {
  const [failedSrc, setFailedSrc] = React.useState<string | null>(null)
  const showFallback = !src || failedSrc === src

  return (
    <div
      className={cn(
        "relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-[340px] lg:h-[340px] xl:w-[380px] xl:h-[380px] mx-auto rounded-full aspect-square bg-black border border-white/15 overflow-hidden shadow-2xl",
        className
      )}
    >
      {!showFallback ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 640px) 256px, (max-width: 1024px) 320px, 380px"
          className={cn(
            "object-contain object-bottom scale-[1.04] origin-bottom translate-x-[3.5%] translate-y-[4%]",
            imageClassName
          )}
          onError={() => setFailedSrc(src)}
          preload={preload}
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[var(--about-frame-bg)] rounded-full"
          role="img"
          aria-label={alt || "Abel Palero monogram"}
        >
          <div className="size-16 rounded-full bg-[#141418] border border-white/15 flex items-center justify-center mb-2">
            <span className="font-display text-2xl tracking-wider text-[var(--about-accent-violet)]">
              {fallbackInitials}
            </span>
          </div>
          <span className="text-sm font-heading font-semibold text-white tracking-tight">
            Abel Palero
          </span>
          <span className="text-xs font-mono text-white/70 mt-1">
            Full-Stack Developer
          </span>
        </div>
      )}
    </div>
  )
}
