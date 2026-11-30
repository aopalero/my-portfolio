import * as React from "react"
import { cn } from "@/lib/utils"

export interface TechPillProps extends React.HTMLAttributes<HTMLSpanElement> {
  name: string
  variant?: "default" | "editorial"
  /** @deprecated Indicator dot permanently removed per design spec */
  showDot?: boolean
}

export function TechPill({
  name,
  variant = "default",
  showDot,
  className,
  ...props
}: TechPillProps) {
  void showDot
  return (
    <span
      className={cn(
        variant === "editorial"
          ? "inline-flex items-center justify-center rounded-md border border-white/15 bg-white/[0.06] px-2.5 py-0.5 font-mono text-[11px] font-medium text-white/80 select-none"
          : "inline-flex items-center justify-center rounded-full border border-border bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground select-none",
        className
      )}
      {...props}
    >
      {name}
    </span>
  )
}
