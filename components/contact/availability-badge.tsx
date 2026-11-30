import * as React from "react"
import { cn } from "@/lib/utils"
import type { AvailabilityBadgeProps } from "@/lib/contact-config"

export function AvailabilityBadge({
  status = true,
  label = "Available for freelance & full-time opportunities",
  className,
}: AvailabilityBadgeProps) {
  if (!status) return null

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-400/25 select-none",
        className
      )}
      role="status"
      aria-label={label}
    >
      <span className="relative flex size-2.5 shrink-0" aria-hidden="true">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400/75 motion-reduce:hidden" />
        <span className="relative inline-flex size-2.5 rounded-full bg-emerald-400" />
      </span>
      <span>{label}</span>
    </div>
  )
}
