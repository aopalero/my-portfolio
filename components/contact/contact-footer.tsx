import * as React from "react"
import { ArrowUp } from "lucide-react"
import { cn } from "@/lib/utils"
import type { ContactFooterProps } from "@/lib/contact-config"

export function ContactFooter({
  text = `© ${new Date().getFullYear()} Abel Palero. All rights reserved.`,
  stackText = "Built with Next.js & TypeScript",
  className,
}: ContactFooterProps) {
  return (
    <footer
      className={cn(
        "w-full border-t border-white/[0.08] bg-[var(--contact-bg-obsidian)] py-8 sm:py-10",
        className
      )}
      role="contentinfo"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-4 px-5 md:px-10 lg:px-14 xl:px-20 md:flex-row">
        <p className="font-mono text-xs tabular-nums text-white/60 text-center md:text-left">
          {text}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-xs text-white/60">
          {stackText && <span>{stackText}</span>}
          {stackText && (
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
          )}
          <a
            href="#top"
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-medium text-white/60 motion-safe:transition-colors hover:text-[#A78BFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020104]"
            aria-label="Back to top of page"
          >
            <ArrowUp className="size-3.5" aria-hidden="true" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  )
}

export const SiteFooter = ContactFooter
