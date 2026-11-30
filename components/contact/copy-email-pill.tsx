"use client"

import * as React from "react"
import { Check, Copy } from "lucide-react"
import { cn } from "@/lib/utils"
import type { CopyEmailPillProps } from "@/lib/contact-config"

export function CopyEmailPill({ email, className }: CopyEmailPillProps) {
  const [copied, setCopied] = React.useState(false)
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const handleCopy = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email)
      } else if (typeof document !== "undefined") {
        const textArea = document.createElement("textarea")
        textArea.value = email
        textArea.style.position = "fixed"
        textArea.style.opacity = "0"
        document.body.appendChild(textArea)
        textArea.focus()
        textArea.select()
        document.execCommand("copy")
        document.body.removeChild(textArea)
      }

      setCopied(true)
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch (err) {
      console.error("Failed to copy email to clipboard:", err)
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "group flex w-full h-12 items-center justify-between gap-3 px-4 rounded-full border border-white/15 bg-[var(--contact-pill-bg)] hover:bg-[var(--contact-pill-bg-hover)] hover:border-white/30 active:bg-[#202028] motion-safe:transition-colors motion-safe:duration-150 cursor-pointer select-none",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111116]",
        className
      )}
      aria-label={copied ? "Email copied to clipboard" : "Copy email address to clipboard"}
    >
      <div className="flex items-center gap-2 overflow-hidden min-w-0">
        <span
          className="text-[var(--contact-subtitle-lavender)] font-semibold shrink-0"
          aria-hidden="true"
        >
          @
        </span>
        <span className="font-mono text-xs sm:text-sm text-white/90 truncate">
          {email}
        </span>
      </div>

      <div
        className={cn(
          "flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold shrink-0 motion-safe:transition-colors motion-safe:duration-150 border",
          copied
            ? "bg-[#8B5CF6]/15 text-[#A78BFA] border-[#8B5CF6]/40"
            : "bg-white/[0.06] text-white/80 border-white/10 group-hover:text-white group-hover:border-white/25"
        )}
      >
        {copied ? (
          <>
            <Check className="size-3.5 text-[#A78BFA] shrink-0" aria-hidden="true" />
            <span>Copied!</span>
          </>
        ) : (
          <>
            <Copy className="size-3.5 shrink-0" aria-hidden="true" />
            <span>Copy</span>
          </>
        )}
      </div>

      <span className="sr-only" aria-live="polite" aria-atomic="true">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </button>
  )
}
