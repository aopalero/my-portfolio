import * as React from "react"
import { cn } from "@/lib/utils"
import { SKELETON_CAPSULE_WIDTHS } from "@/lib/skills-config"

export interface SkillsSkeletonProps {
  className?: string
  showHeader?: boolean
}

export { SKELETON_CAPSULE_WIDTHS }

const FILTER_SKELETON_WIDTHS = ["w-16", "w-24", "w-24", "w-28", "w-24"] as const
const TILE_SKELETON_COUNT = 12

export function SkillsSkeleton({
  className,
  showHeader = false,
}: SkillsSkeletonProps) {
  return (
    <div
      className={cn(
        "w-full bg-[var(--skills-bg-obsidian)] border-t border-white/[0.08] py-16 sm:py-20 lg:py-24 xl:py-28",
        className
      )}
      role="status"
      aria-label="Loading technical skills"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-14 xl:px-20">
        {showHeader && (
          <div className="flex flex-col items-start mb-8 sm:mb-10 lg:mb-12">
            <div className="h-6 w-12 rounded-full border border-white/15 bg-white/[0.06] motion-safe:animate-pulse mb-4" />
            <div className="h-12 sm:h-14 lg:h-16 w-64 sm:w-80 max-w-full rounded-lg bg-white/[0.08] motion-safe:animate-pulse" />
            <div className="mt-4 h-5 w-60 sm:w-72 max-w-full rounded bg-white/[0.06] motion-safe:animate-pulse" />
          </div>
        )}

        {/* Filter Bar Skeleton */}
        <div className="mb-8 sm:mb-10 lg:mb-12 flex flex-wrap items-center gap-2 sm:gap-2.5">
          {FILTER_SKELETON_WIDTHS.map((widthClass, idx) => (
            <div
              key={idx}
              className={cn(
                "h-8 rounded-full bg-white/[0.06] border border-white/10 motion-safe:animate-pulse",
                widthClass
              )}
            />
          ))}
        </div>

        {/* 12 Compact Square Dark Tile Skeletons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-7 sm:gap-x-5 sm:gap-y-8 lg:gap-x-6 lg:gap-y-9">
          {Array.from({ length: TILE_SKELETON_COUNT }).map((_, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div className="size-20 sm:size-24 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center p-2.5 sm:p-3">
                <div className="size-12 sm:size-14 rounded-xl bg-white/[0.08] motion-safe:animate-pulse" />
              </div>
              <div className="mt-2.5 h-3 w-16 rounded bg-white/[0.07] motion-safe:animate-pulse" />
            </div>
          ))}
        </div>
      </div>

      <span className="sr-only">Loading technical skills...</span>
    </div>
  )
}
