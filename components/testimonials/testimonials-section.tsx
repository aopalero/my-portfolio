"use client"

import * as React from "react"
import { testimonialsConfig, type TestimonialsConfig } from "@/lib/testimonials-config"
import { TestimonialCard } from "./testimonial-card"
import { cn } from "@/lib/utils"

export interface TestimonialsSectionProps {
  config?: TestimonialsConfig
  className?: string
}

export function TestimonialsSection({
  config = testimonialsConfig,
  className,
}: TestimonialsSectionProps) {
  const {
    sectionNumber = "05",
    sectionTitle = "CLIENT TESTIMONIALS",
    subtitle = "Kind words",
    testimonials = [],
  } = config

  return (
    <section
      id="testimonials"
      className={cn(
        "scroll-mt-20 relative w-full overflow-x-clip section-obsidian-glow-bl border-t border-white/[0.08] py-16 sm:py-20 lg:py-24 xl:py-28",
        className
      )}
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-14 xl:px-20">
        {/* Header Stack */}
        <div className="flex flex-col items-start text-left mb-10 sm:mb-12 lg:mb-14">
          <span className="inline-flex items-center justify-center rounded-full border border-white/30 px-3.5 py-1 font-mono text-xs tabular-nums tracking-[0.12em] text-white/75 mb-4">
            {sectionNumber}
          </span>

          <h2
            id="testimonials-heading"
            className="font-display text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.95] tracking-[-0.01em] uppercase text-white"
          >
            {sectionTitle}
          </h2>

          {subtitle && (
            <p className="mt-4 font-mono text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>

        {/* 3-Column Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  )
}
