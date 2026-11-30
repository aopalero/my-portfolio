import * as React from "react"
import { cn } from "@/lib/utils"

export interface AboutSkeletonProps {
  className?: string
  showHeader?: boolean
}

export function AboutSkeleton({ className, showHeader = false }: AboutSkeletonProps = {}) {
  const content = (
    <div
      className={cn("w-full", !showHeader && className)}
      role="status"
      aria-busy="true"
      aria-label="Loading About section"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column Skeleton (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <div className="h-6 w-12 rounded-full bg-white/[0.06] motion-safe:animate-pulse mb-4" />
          <div className="h-12 sm:h-16 w-56 sm:w-72 rounded-lg bg-white/[0.08] motion-safe:animate-pulse" />
          <div className="mt-4 h-5 w-44 rounded bg-white/[0.06] motion-safe:animate-pulse" />

          <div className="mt-6 w-full max-w-xl space-y-4">
            <div className="space-y-2.5">
              <div className="h-4 w-full rounded bg-white/[0.06] motion-safe:animate-pulse" />
              <div className="h-4 w-[94%] rounded bg-white/[0.06] motion-safe:animate-pulse" />
              <div className="h-4 w-[70%] rounded bg-white/[0.06] motion-safe:animate-pulse" />
            </div>
            <div className="space-y-2.5">
              <div className="h-4 w-full rounded bg-white/[0.06] motion-safe:animate-pulse" />
              <div className="h-4 w-[90%] rounded bg-white/[0.06] motion-safe:animate-pulse" />
              <div className="h-4 w-[65%] rounded bg-white/[0.06] motion-safe:animate-pulse" />
            </div>
          </div>

          <div className="mt-8 w-full max-w-xl space-y-5">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="size-9 rounded-full bg-white/[0.08] shrink-0 motion-safe:animate-pulse" />
                <div className="flex-1 space-y-2 pt-0.5">
                  <div className="h-4 w-44 rounded bg-white/[0.08] motion-safe:animate-pulse" />
                  <div className="h-3.5 w-full max-w-md rounded bg-white/[0.06] motion-safe:animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column Portrait Skeleton (5 Cols) */}
        <div className="lg:col-span-5">
          <div className="aspect-[4/5] min-h-[340px] sm:min-h-[420px] w-full max-w-md mx-auto lg:max-w-none rounded-2xl bg-[var(--about-frame-bg)] border border-white/10 motion-safe:animate-pulse" />
        </div>
      </div>
      <span className="sr-only">Loading About section...</span>
    </div>
  )

  if (showHeader) {
    return (
      <div
        className={cn(
          "relative w-full overflow-x-clip bg-[var(--about-bg-obsidian)] border-t border-white/[0.08] py-16 sm:py-20 lg:py-24 xl:py-28",
          className
        )}
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-14 xl:px-20">
          {content}
        </div>
      </div>
    )
  }

  return content
}
