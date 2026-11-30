import * as React from "react"
import { cn } from "@/lib/utils"

export interface ContactSkeletonProps {
  className?: string
  showHeader?: boolean
}

export function ContactSkeleton({
  className,
  showHeader = false,
}: ContactSkeletonProps = {}) {
  const content = (
    <div
      className={cn("w-full", !showHeader && className)}
      role="status"
      aria-busy="true"
      aria-label="Loading contact section"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column Skeleton (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <div className="h-6 w-12 rounded-full bg-white/[0.06] motion-safe:animate-pulse mb-4" />
          <div className="h-12 sm:h-16 w-64 sm:w-80 rounded-lg bg-white/[0.08] motion-safe:animate-pulse" />
          <div className="mt-4 h-5 w-60 rounded bg-white/[0.06] motion-safe:animate-pulse" />

          <div className="mt-5 w-full max-w-xl space-y-2.5">
            <div className="h-4 w-full rounded bg-white/[0.06] motion-safe:animate-pulse" />
            <div className="h-4 w-4/5 rounded bg-white/[0.06] motion-safe:animate-pulse" />
          </div>

          <div className="mt-8 w-full max-w-md space-y-3">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="flex items-center gap-3.5 py-1.5">
                <div className="size-8 rounded-lg bg-white/[0.08] shrink-0 motion-safe:animate-pulse" />
                <div className="flex-1 space-y-2">
                  <div className="h-3.5 w-24 rounded bg-white/[0.08] motion-safe:animate-pulse" />
                  <div className="h-3 w-44 rounded bg-white/[0.06] motion-safe:animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column Focal Panel Skeleton (5 Cols) */}
        <div className="lg:col-span-5">
          <div className="w-full rounded-2xl bg-[var(--contact-panel-bg)] border border-white/10 p-6 sm:p-8">
            <div className="h-8 w-56 max-w-full rounded bg-white/[0.08] motion-safe:animate-pulse" />
            <div className="mt-3 space-y-2">
              <div className="h-3.5 w-full rounded bg-white/[0.06] motion-safe:animate-pulse" />
              <div className="h-3.5 w-3/4 rounded bg-white/[0.06] motion-safe:animate-pulse" />
            </div>
            <div className="h-px w-full bg-white/[0.08] my-6" />
            <div className="flex flex-col gap-3">
              <div className="h-12 w-full rounded-full bg-white/[0.07] motion-safe:animate-pulse" />
              <div className="h-12 w-full rounded-full bg-white/[0.07] motion-safe:animate-pulse" />
            </div>
          </div>
        </div>
      </div>
      <span className="sr-only">Loading contact section...</span>
    </div>
  )

  if (showHeader) {
    return (
      <div
        className={cn(
          "relative w-full overflow-x-clip bg-[var(--contact-bg-obsidian)] border-t border-white/[0.08] py-16 sm:py-20 lg:py-24 xl:py-28",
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
