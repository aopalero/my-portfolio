import * as React from "react"
import { ArrowUpRight, Mail } from "lucide-react"
import { AvailabilityBadge } from "./availability-badge"
import { DirectEmailCTA } from "./direct-email-cta"
import { CopyEmailPill } from "./copy-email-pill"
import { SocialConnectCard } from "./social-connect-card"
import {
  contactConfig as defaultContactConfig,
  type ContactCardProps,
} from "@/lib/contact-config"
import { cn } from "@/lib/utils"

export function ContactCard({
  config = defaultContactConfig,
  sectionNumber,
  sectionTitle,
  className,
}: ContactCardProps) {
  const {
    cardHeading = "Let's build something remarkable together.",
    cardDescription = "I'm always open to discussing new engineering challenges, modern web applications, or joining forward-thinking engineering teams.",
    focusStatement = "FOCUS. PLAN. BUILD. SHIP.",
    responseNote = "Direct response within 24 hours for product engineering roles and select web builds.",
    email = "abelochavillo.palero@gmail.com",
    emailSubject = "Hello Abel - Project Inquiry",
    availability,
    socials,
  } = config ?? defaultContactConfig

  const resolvedSectionNumber = sectionNumber ?? config?.sectionNumber ?? "05"
  const mailtoHref = `mailto:${email}${emailSubject ? `?subject=${encodeURIComponent(emailSubject)}` : ""}`

  return (
    <div className={cn("w-full", className)}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Editorial Headline & Direct Channels (7 Cols on lg+) */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {sectionTitle && (
            <>
              <span className="inline-flex items-center justify-center rounded-full border border-white/30 px-3.5 py-1 font-mono text-xs tabular-nums tracking-[0.12em] text-white/75 mb-4">
                {resolvedSectionNumber}
              </span>

              <h2
                id="contact-heading"
                className="font-display text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.95] tracking-[-0.01em] uppercase text-white"
              >
                {sectionTitle}
              </h2>
            </>
          )}

          <p
            className={cn(
              "font-mono text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl",
              sectionTitle ? "mt-4" : ""
            )}
          >
            {cardHeading}
          </p>

          <p className="mt-5 font-mono text-sm sm:text-[15px] leading-relaxed text-white/80 max-w-xl">
            {cardDescription}
          </p>

          {/* Vertical Contact Channels List */}
          <div className="mt-8 w-full max-w-md space-y-2.5">
            <a
              href={mailtoHref}
              aria-label={`Send an email to ${email}`}
              className="group flex items-center justify-between gap-3 rounded-xl px-2.5 py-2.5 -mx-2.5 motion-safe:transition-colors motion-safe:duration-150 hover:bg-white/[0.04] active:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020104]"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className="size-8 rounded-lg bg-[var(--contact-badge-lavender)] text-[#020104] flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Mail className="size-4 stroke-[2.25]" />
                </div>
                <div className="min-w-0">
                  <span className="block text-sm font-heading font-semibold text-white group-hover:text-[#A78BFA] motion-safe:transition-colors">
                    Email
                  </span>
                  <span className="block font-mono text-xs text-white/75 truncate">
                    {email}
                  </span>
                </div>
              </div>
              <ArrowUpRight
                className="size-4 text-white/45 group-hover:text-[#A78BFA] motion-safe:transition-colors shrink-0"
                aria-hidden="true"
              />
            </a>

            {socials &&
              socials.length > 0 &&
              socials.map((social) => (
                <SocialConnectCard key={social.id} social={social} />
              ))}
          </div>
        </div>

        {/* Right Column: Single Dark Focal Action Panel (5 Cols on lg+) */}
        <div className="lg:col-span-5">
          <div className="w-full bg-[var(--contact-panel-bg)] border border-white/10 rounded-2xl p-6 sm:p-8">
            {availability?.status && (
              <AvailabilityBadge
                status={availability.status}
                label={availability.label}
              />
            )}

            <p
              className={cn(
                "font-display text-2xl sm:text-3xl leading-[1.05] tracking-[0.01em] uppercase text-white",
                availability?.status ? "mt-6" : ""
              )}
            >
              {focusStatement}
            </p>

            <p className="mt-2.5 font-mono text-xs sm:text-sm leading-relaxed text-white/70">
              {responseNote}
            </p>

            <div className="border-t border-white/[0.08] my-6" aria-hidden="true" />

            <div className="flex flex-col gap-3">
              <DirectEmailCTA email={email} subject={emailSubject} />
              <CopyEmailPill email={email} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
