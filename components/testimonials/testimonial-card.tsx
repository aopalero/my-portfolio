"use client"

import * as React from "react"
import Image from "next/image"
import type { TestimonialItem } from "@/lib/testimonials-config"
import { cn } from "@/lib/utils"

export interface TestimonialCardProps {
  testimonial: TestimonialItem
  className?: string
}

export function TestimonialCard({ testimonial, className }: TestimonialCardProps) {
  const { quote, name, role, avatarSrc } = testimonial
  const [failedAvatar, setFailedAvatar] = React.useState(false)

  return (
    <article
      className={cn(
        "flex flex-col justify-between rounded-2xl bg-[#111116] border border-white/10 p-6 sm:p-7 motion-safe:transition-all motion-safe:duration-200 hover:border-white/20 hover:bg-[#14141a]",
        className
      )}
    >
      <div>
        {/* Quote */}
        <p className="font-mono text-sm leading-relaxed text-white/80">
          &ldquo;{quote}&rdquo;
        </p>
      </div>

      {/* Author Footer */}
      <div className="mt-8 pt-5 border-t border-white/[0.08] flex items-center gap-3.5">
        <div className="relative size-12 rounded-full overflow-hidden border border-white/15 bg-white/5 shrink-0">
          {!failedAvatar ? (
            <Image
              src={avatarSrc}
              alt={name}
              fill
              sizes="48px"
              onError={() => setFailedAvatar(true)}
              className="object-cover object-center"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center font-display text-xs text-[#A78BFA]">
              {name.charAt(0)}
            </div>
          )}
        </div>

        <div className="min-w-0">
          <h4 className="text-sm font-heading font-semibold text-white tracking-tight truncate">
            {name}
          </h4>
          <p className="font-mono text-xs text-white/60 truncate">
            {role}
          </p>
        </div>
      </div>
    </article>
  )
}
