import * as React from "react"
import { Mail } from "lucide-react"
import { cn } from "@/lib/utils"
import type { DirectEmailCTAProps } from "@/lib/contact-config"

export function DirectEmailCTA({
  email,
  subject = "Hello Abel - Project Inquiry",
  className,
}: DirectEmailCTAProps) {
  const mailtoHref = `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`

  return (
    <a
      href={mailtoHref}
      className={cn(
        "inline-flex w-full h-12 items-center justify-center gap-2.5 px-6 rounded-full font-bold tracking-[0.1em] text-xs uppercase whitespace-nowrap motion-safe:transition-colors motion-safe:duration-150 cursor-pointer select-none",
        "bg-[#7C5CFA] text-white hover:bg-[#8B5CF6] active:bg-[#6D4CE8]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111116]",
        className
      )}
      aria-label={`Send an email to ${email}`}
    >
      <Mail className="size-4 shrink-0" aria-hidden="true" />
      <span>Send an Email</span>
    </a>
  )
}
