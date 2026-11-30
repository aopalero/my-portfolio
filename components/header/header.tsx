"use client"

import * as React from "react"
import { profileConfig } from "@/lib/profile-config"
import { ThemeToggle } from "./theme-toggle"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

export interface NavItem {
  id: string
  label: string
  href: string
}

export const navItems: NavItem[] = [
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "about", label: "About", href: "#about" },
  { id: "contact", label: "Contact", href: "#contact" },
]

export interface HeaderProps {
  fullName?: string
  className?: string
}

export function Header({
  fullName = profileConfig.name || "Abel Palero",
  className,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const [activeSection, setActiveSection] = React.useState<string>("")
  const headerRef = React.useRef<HTMLElement>(null)
  const menuButtonRef = React.useRef<HTMLButtonElement>(null)

  // Track active section via IntersectionObserver scrollspy
  React.useEffect(() => {
    const sectionIds = navItems.map((item) => item.id)
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)

        if (visible.length > 0 && visible[0]?.target.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0,
      }
    )

    elements.forEach((el) => observer.observe(el))

    const handleScrollTop = () => {
      if (window.scrollY < 120) {
        setActiveSection("")
      }
    }
    window.addEventListener("scroll", handleScrollTop, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", handleScrollTop)
    }
  }, [])

  // Close mobile menu on resize to desktop (>= 768px)
  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Close mobile menu on Escape key (returning focus to trigger) or outside click
  React.useEffect(() => {
    if (!mobileMenuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (
        headerRef.current &&
        event.target instanceof Node &&
        !headerRef.current.contains(event.target)
      ) {
        setMobileMenuOpen(false)
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    document.addEventListener("mousedown", handlePointerDown)
    document.addEventListener("touchstart", handlePointerDown)

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.removeEventListener("mousedown", handlePointerDown)
      document.removeEventListener("touchstart", handlePointerDown)
    }
  }, [mobileMenuOpen])

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 h-16 w-full border-b border-border bg-background transition-colors duration-200",
        className
      )}
      role="banner"
    >
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Anchor */}
        <a
          href="#top"
          className="group flex items-center rounded-lg py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-colors"
          aria-label={`${fullName} - Return to top`}
        >
          <span className="text-lg sm:text-xl font-heading font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
            {fullName}
          </span>
        </a>

        {/* Center: Desktop Navigation with Scrollspy */}
        <nav
          className="hidden md:flex items-center gap-1 lg:gap-2"
          aria-label="Main Navigation"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative inline-flex h-10 items-center rounded-lg px-3.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    className="absolute inset-x-3.5 bottom-0.5 h-0.5 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                )}
              </a>
            )
          })}
        </nav>

        {/* Right: Theme Toggle & Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex md:hidden size-9 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-2xs transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? (
              <X className="size-4.5" aria-hidden="true" />
            ) : (
              <Menu className="size-4.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer (Single <nav> landmark, solid opaque surface) */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden absolute top-16 left-0 right-0 w-full border-b border-border bg-background px-4 py-3 shadow-md"
        >
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex h-11 items-center justify-between rounded-lg px-4 text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    isActive
                      ? "bg-muted text-primary"
                      : "text-foreground hover:bg-muted hover:text-primary"
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className="size-2 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                  )}
                </a>
              )
            })}
          </nav>
        </div>
      )}
    </header>
  )
}
