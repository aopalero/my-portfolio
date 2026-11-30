"use client"

import * as React from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

export interface ContactPortraitProps {
  src?: string
  alt?: string
  fallbackInitials?: string
  className?: string
  imageClassName?: string
  preload?: boolean
}

export function ContactPortrait({
  src = "/images/about-workspace.jpg",
  alt = "Modern developer workspace with ambient violet lighting",
  fallbackInitials = "AP",
  className,
  imageClassName,
  preload = false,
}: ContactPortraitProps) {
  const [failedSrc, setFailedSrc] = React.useState<string | null>(null)
  const showFallback = !src || failedSrc === src

  return (
    <div
      className={cn(
        "relative w-full aspect-[4/5] min-h-[300px] sm:min-h-[360px] lg:aspect-auto lg:min-h-0 lg:h-full bg-[var(--contact-panel-bg,#111116)] border border-white/10 rounded-2xl overflow-hidden",
        className
      )}
    >
      {!showFallback ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 40vw"
          className={cn("object-cover object-center", imageClassName)}
          onError={() => setFailedSrc(src)}
          preload={preload}
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[var(--contact-panel-bg,#111116)]"
          role="img"
          aria-label={alt || "Abel Palero monogram"}
        >
          <div className="size-20 rounded-2xl bg-[#141418] border border-white/15 flex items-center justify-center mb-4">
            <span className="font-display text-3xl tracking-wider text-[#A78BFA]">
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
