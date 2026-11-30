import * as React from "react"
import { cn } from "@/lib/utils"

export interface ProjectsSkeletonProps {
  className?: string
  count?: number
}

export function ProjectsSkeleton({
  className,
  count = 3,
}: ProjectsSkeletonProps) {
  return (
    <div
      className={cn(
        "w-full bg-[var(--projects-bg-obsidian)] border-t border-white/[0.08] py-16 sm:py-20 lg:py-24 xl:py-28",
        className
      )}
      role="status"
      aria-label="Loading featured projects"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-14 xl:px-20">
        {/* Flush-Left Editorial Header Skeleton */}
        <div className="flex flex-col items-start mb-10 sm:mb-12 lg:mb-14">
          <div className="h-6 w-12 rounded-full border border-white/15 bg-white/[0.06] motion-safe:animate-pulse mb-4" />
          <div className="h-12 sm:h-14 lg:h-16 w-72 sm:w-96 max-w-full rounded-lg bg-white/[0.08] motion-safe:animate-pulse" />
          <div className="mt-4 h-5 w-80 sm:w-[440px] max-w-full rounded bg-white/[0.06] motion-safe:animate-pulse" />
        </div>

        {/* 3-Column Split Card Skeletons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
          {Array.from({ length: count }).map((_, index) => (
            <div
              key={index}
              className="flex flex-col rounded-2xl overflow-hidden bg-white/[0.04] border border-white/10"
            >
              {/* Top Media Frame Skeleton */}
              <div className="w-full aspect-[2/1] bg-white/[0.06] border-b border-white/10 motion-safe:animate-pulse" />

              {/* Bottom Content Zone Skeleton */}
              <div className="flex flex-col flex-1 p-5 sm:p-6 md:p-5 lg:p-6">
                <div className="h-6 w-36 rounded-full bg-white/10 motion-safe:animate-pulse mb-3.5" />
                <div className="h-6 w-2/3 rounded-md bg-white/10 motion-safe:animate-pulse" />

                <div className="mt-3 space-y-2">
                  <div className="h-3.5 w-full rounded bg-white/[0.07] motion-safe:animate-pulse" />
                  <div className="h-3.5 w-4/5 rounded bg-white/[0.07] motion-safe:animate-pulse" />
                </div>

                {/* 4 Compact Tech Pill Skeletons */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  <div className="h-5 w-16 rounded-md bg-white/[0.08] motion-safe:animate-pulse" />
                  <div className="h-5 w-14 rounded-md bg-white/[0.08] motion-safe:animate-pulse" />
                  <div className="h-5 w-20 rounded-md bg-white/[0.08] motion-safe:animate-pulse" />
                  <div className="h-5 w-16 rounded-md bg-white/[0.08] motion-safe:animate-pulse" />
                </div>

                {/* Action Bar Skeleton */}
                <div className="mt-auto pt-5">
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                    <div className="h-9 w-28 rounded-full bg-white/10 motion-safe:animate-pulse" />
                    <div className="flex items-center gap-1">
                      <div className="size-9 rounded-full bg-white/10 motion-safe:animate-pulse" />
                      <div className="size-9 rounded-full bg-white/10 motion-safe:animate-pulse" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <span className="sr-only">Loading featured projects...</span>
    </div>
  )
}
