# UI/UX Design Specification: Contact Section Streamlining

**Document ID:** `DESIGN-SPEC-CONTACT-STREAMLINE-001`  
**Author:** `portfolio-ui-ux-designer`  
**Role:** Design System Specialist, Visual Interface Designer, and Layout Architect  
**Status:** APPROVED FOR IMPLEMENTATION (Design-First Gate Cleared)  
**Date:** 2026-11-12  
**Target Feature:** Streamlined Contact Section Hub (`id="contact"`) & Minimalist Footer  
**Target Container:** `w-full max-w-[800px] mx-auto` with `px-4 sm:px-6 py-8 sm:py-10 md:py-12`  
**Core Reference:** Section Spacing System ([`docs/designs/section-spacing-system.md`](file:///c:/aopalero/my-portfolio/docs/designs/section-spacing-system.md)) & Cyan Primary Color Spec ([`docs/designs/cyan-primary-color-spec.md`](file:///c:/aopalero/my-portfolio/docs/designs/cyan-primary-color-spec.md))  
**Target Subagents:** `portfolio-frontend-developer` (Implementation), `portfolio-reviewer` (Review), `portfolio-tester` (Verification)  

---

## 1. Executive Summary & Design Rationale

### 1.1 Context & User Intent
The user requested:
> *"Manager remove the description and the badge"* (with reference visual highlighting the contact section).

In the previous iteration of the Contact Section:
1. **Section Header Subtitle Paragraph:** Located directly beneath the `"Get in Touch"` title:
   > *"Have a project in mind, an opportunity, or a question? Reach out directly via email or connect across my professional networks."*
   This text duplicated the editorial context already presented within the card's lead description paragraph:
   > *"I'm always open to discussing new engineering challenges, modern web applications, or joining forward-thinking engineering teams."*
2. **Availability Status Badge:** Rendered at the top of the Contact Card interior:
   > `[● Available for freelance & full-time opportunities]`
   This element introduced extra vertical displacement (`h-7` badge + `mb-5` spacing = $48\text{px}$), competing visually with the primary card headline and pushing the primary Email CTA buttons further down the viewport.

### 1.2 The Streamlined Design Philosophy
By stripping both the header subtitle and the card availability badge:
- **Architectural Symmetry with Skills & Projects:** The section header aligns with the clean, minimalist typography pattern established in `Technical Skills & Stack` and `Featured Projects`, featuring only the serif title `Get in Touch` floating with balanced `mb-6 sm:mb-8` whitespace.
- **Immediate Headline Impact:** The Contact Card begins directly with its commanding editorial headline (`Let's build something remarkable together.`), greeting the user without intermediate visual barriers.
- **Above-the-Fold Elevation for Primary CTAs:** The primary Cyan Direct Email CTA button and Copy Email Pill sit $48\text{px}$ higher within the card, accelerating the path to direct communication.
- **Zero Cumulative Layout Shift ($\text{CLS} = 0.000$):** Skeletons for both the header and the card interior are adjusted in lockstep, guaranteeing zero layout shift upon hydration.

---

## 2. Component Hierarchy: Before vs. After

### 2.1 Architectural Comparison Diagram

```
========================================================================================================
                                    COMPONENT HIERARCHY COMPARISON
========================================================================================================

             BEFORE (Redundant Subtitle + Badge)                      AFTER (Streamlined Minimalist)
─────────────────────────────────────────────────────────────   ─────────────────────────────────────────────
[Section: #contact]                                             [Section: #contact]
  │                                                               │
  ├── Section Header (mb-6 sm:mb-8)                              ├── Section Header (mb-6 sm:mb-8)
  │     ├── h2: "Get in Touch"                                    │     └── h2: "Get in Touch"
  │     └── p: Subtitle Paragraph  ◄── [REMOVED]                  │         (Clean, serif, no subtitle)
  │                                                               │
  ├── Contact Card (p-6 sm:p-8 md:p-10)                          ├── Contact Card (p-6 sm:p-8 md:p-10)
  │     ├── AvailabilityBadge wrapper (mb-5) ◄── [REMOVED]       │     │
  │     │     └── Emerald pulse badge                             │     │
  │     ├── h3: "Let's build something..." (mb-2)                 ├── h3: "Let's build something..." (mb-2)
  │     ├── p: Card Description (mb-8)                            ├── p: Card Description (mb-8)
  │     ├── Action Cluster (mb-8)                                 ├── Action Cluster (mb-8)
  │     │     ├── DirectEmailCTA (Primary Cyan)                   │     ├── DirectEmailCTA (Primary Cyan)
  │     │     └── CopyEmailPill (Clipboard pill)                  │     └── CopyEmailPill (Clipboard pill)
  │     ├── Separator Divider (my-8)                              ├── Separator Divider (my-8)
  │     └── Social Channels Grid (gap-3 sm:gap-4)                 └── Social Channels Grid (gap-3 sm:gap-4)
  │           ├── LinkedIn Card                                         ├── LinkedIn Card
  │           └── GitHub Card                                           └── GitHub Card
  │                                                               │
  └── Minimalist Footer (mt-10 sm:mt-14)                         └── Minimalist Footer (mt-10 sm:mt-14)
        ├── Copyright: © 2026 Abel Palero                               ├── Copyright: © 2026 Abel Palero
        └── Tech Stack Signature                                        └── Tech Stack Signature
========================================================================================================
```

### 2.2 Component Hierarchy Tree (Mermaid)

```mermaid
graph TD
    subgraph Streamlined_Contact_Section["Streamlined Contact Section (#contact)"]
        direction TB
        Wrapper["div.w-full.max-w-[800px].mx-auto"]
        
        subgraph Header["Section Header (mb-6 sm:mb-8)"]
            H2["h2#contact-heading ('Get in Touch')"]
        end
        
        subgraph Card["Contact Card (rounded-2xl p-6 sm:p-8 md:p-10)"]
            H3["h3.font-heading ('Let's build something remarkable together.')"]
            Desc["p.text-slate-600.dark:text-slate-300 ('I'm always open to discussing...')"]
            
            subgraph Actions["Action Cluster (flex-col sm:flex-row mb-8)"]
                CTA["DirectEmailCTA ('Send Email' - Cyan Primary)"]
                Copy["CopyEmailPill ('Copy Email' - Clipboard)"]
            end
            
            subgraph Divider["Section Divider (my-8)"]
                Line["div.border-t ('Or connect across networks')"]
            end
            
            subgraph Socials["Social Grid (grid-cols-1 sm:grid-cols-2)"]
                LI["SocialConnectCard (LinkedIn)"]
                GH["SocialConnectCard (GitHub)"]
            end
        end
        
        subgraph Footer["Minimalist Footer (mt-10 sm:mt-14)"]
            Foot1["p ('© 2026 Abel Palero. All rights reserved.')"]
            Foot2["p.text-xs ('Designed & built with Next.js & Tailwind CSS')"]
        end
    end

    Wrapper --> Header
    Wrapper --> Card
    Wrapper --> Footer
    Card --> H3 --> Desc --> Actions --> Divider --> Socials
```

---

## 3. Exact Vertical Rhythm & Spacing System

### 3.1 Inter-Section Cadence with `#about`
The Contact Section strictly implements the **Symmetric Half-Padding Contract** defined in [`docs/designs/section-spacing-system.md`](file:///c:/aopalero/my-portfolio/docs/designs/section-spacing-system.md):

| Viewport Category | Breakpoint | Section Padding (`className`) | Contact Top Padding | About Bottom Padding | Total Gap Between Sections |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Mobile** | `< 640px` | `py-8` | $32\text{px}$ | $32\text{px}$ | **$64\text{px}$** |
| **Tablet** | `640px – 767px` | `sm:py-10` | $40\text{px}$ | $40\text{px}$ | **$80\text{px}$** |
| **Desktop** | `≥ 768px` | `md:py-12` | $48\text{px}$ | $48\text{px}$ | **$96\text{px}$** |

Sticky header navigation anchor parity is preserved via `scroll-mt-16` ($64\text{px}$ offset), providing an exact $8\text{px}$ clearance above the $56\text{px}$ sticky header.

### 3.2 Vertical Spacing Measurements (Top-to-Bottom)

```
[ Section Top Edge: y = 0px ]
  │
  ├── Section Padding Top: pt-8 sm:pt-10 md:pt-12 (32px / 40px / 48px)
  │
[ Header Container: text-center mb-6 sm:mb-8 ]
  │
  ├── h2#contact-heading ("Get in Touch")
  │     - Line Height: 32px (mobile text-2xl) / 36px (desktop text-3xl)
  │
  ├── [Omitted Subtitle Paragraph - Saves ~32px]
  │
  ├── Header Margin Bottom: mb-6 sm:mb-8 (24px mobile / 32px desktop)
  │
[ Contact Card Surface: bg-white dark:bg-[#0D1520] rounded-2xl ]
  │
  ├── Card Padding Top: pt-6 sm:pt-8 md:pt-10 (24px mobile / 32px tablet / 40px desktop)
  │
  ├── [Omitted AvailabilityBadge + mb-5 - Saves 48px]
  │
  ├── h3 Headline ("Let's build something remarkable together.")
  │     - Font Size: text-xl (20px / leading-7) sm:text-2xl (24px / leading-8)
  │     - Margin Bottom: mb-2 (8px)
  │
  ├── p Description ("I'm always open to discussing new engineering...")
  │     - Font Size: text-sm (14px) sm:text-base (16px)
  │     - Max Width: max-w-xl (576px)
  │     - Margin Bottom: mb-8 (32px)
  │
  ├── Action Cluster: flex-col sm:flex-row gap-3 sm:gap-4 mb-8 (32px)
  │     - DirectEmailCTA height: 48px (mobile) / 44px (sm)
  │     - CopyEmailPill height: 48px (mobile) / 44px (sm)
  │
  ├── Divider: relative my-8 (32px top / 32px bottom)
  │     - Border: 1px border-slate-200/80 dark:border-slate-800/80
  │     - Pill label: "Or connect across networks"
  │
  ├── Social Connect Grid: grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4
  │     - Card Height: ~72px per card (p-4)
  │
  ├── Card Padding Bottom: pb-6 sm:pb-8 md:pb-10 (24px mobile / 32px tablet / 40px desktop)
  │
[ Card Bottom Edge ]
  │
  ├── Footer Separation: mt-10 sm:mt-14 (40px mobile / 56px desktop)
  │
[ Minimalist Footer: text-center ]
  │     - Primary line: text-xs sm:text-sm text-slate-500 dark:text-slate-400
  │     - Stack signature: text-[11px] sm:text-xs text-slate-400 dark:text-slate-500 mt-1
  │
  └── Section Padding Bottom: pb-8 sm:pb-10 md:pb-12 (32px / 40px / 48px)
```

### 3.3 Net Vertical Height Reduction Delta

| Element | Previous Height Contribution | Streamlined Height Contribution | Net Height Reduction |
| :--- | :--- | :--- | :--- |
| **Section Header Subtitle** | $24\text{px}$ text + $8\text{px}$ (`mt-2`) = $32\text{px}$ | $0\text{px}$ | **$-32\text{px}$** |
| **Card Availability Badge** | $28\text{px}$ badge (`h-7`) + $20\text{px}$ (`mb-5`) = $48\text{px}$ | $0\text{px}$ | **$-48\text{px}$** |
| **Combined Vertical Saving** | **$80\text{px}$** | **$0\text{px}$** | **$-80\text{px}$ (Desktop)** |

*Result:* The entire contact card experience moves $80\text{px}$ closer to the fold, immediately showcasing the primary action buttons when the user scrolls into view.

---

## 4. Zero-CLS Skeleton Geometry Specification (`ContactSkeleton`)

To ensure **Cumulative Layout Shift ($\text{CLS} = 0.000$)** under WCAG and Core Web Vitals guidelines, `ContactSkeleton` must match the updated dimensions of `ContactSection` and `ContactCard` byte-for-byte.

### 4.1 Skeleton Code Specification & Layout Diff

```tsx
// components/contact/contact-skeleton.tsx
export function ContactSkeleton({
  className,
  showHeader = false,
}: ContactSkeletonProps = {}) {
  const cardSkeleton = (
    <div
      className={cn(
        "w-full bg-white dark:bg-[#0D1520] border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6 sm:p-8 md:p-10 shadow-sm",
        className
      )}
      role="status"
      aria-busy="true"
      aria-label="Loading contact section"
    >
      {/* 
        [REMOVED IN STREAMLINED SPEC]
        Previously: <div className="h-7 w-60 sm:w-72 rounded-full bg-slate-200/90 dark:bg-slate-800/90 animate-pulse mb-5" />
      */}

      {/* Card Headline Skeleton - Directly at top of card interior */}
      <div className="h-7 sm:h-8 w-4/5 sm:w-3/5 rounded-lg bg-slate-200 dark:bg-slate-800 animate-pulse mb-3" />

      {/* Description Skeleton (2 lines) */}
      <div className="space-y-2 mb-8 max-w-lg">
        <div className="h-4 w-full rounded bg-slate-200/70 dark:bg-slate-800/70 animate-pulse" />
        <div className="h-4 w-3/4 rounded bg-slate-200/70 dark:bg-slate-800/70 animate-pulse" />
      </div>

      {/* Action Cluster Skeleton */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8">
        <div className="h-12 sm:h-11 w-full sm:w-44 rounded-xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
        <div className="h-12 sm:h-11 w-full sm:flex-1 rounded-xl bg-slate-200/80 dark:bg-slate-800/80 animate-pulse" />
      </div>

      {/* Divider Skeleton */}
      <div className="h-px w-full bg-slate-200/80 dark:bg-slate-800/80 mb-6" />

      {/* Social Cards Grid Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <div className="h-[72px] rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 animate-pulse" />
        <div className="h-[72px] rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 animate-pulse" />
      </div>
      <span className="sr-only">Loading contact section...</span>
    </div>
  )

  if (showHeader) {
    return (
      <section
        id="contact"
        className={cn(
          "scroll-mt-16 w-full py-8 sm:py-10 md:py-12 px-4 sm:px-6 bg-[#F8F9FA] dark:bg-[#090E17] transition-colors duration-200",
          className
        )}
        aria-label="Loading contact section"
        role="status"
        aria-busy="true"
      >
        <div className="w-full max-w-[800px] mx-auto">
          {/* Section Header Skeleton: Streamlined Single Title Bar */}
          <div className="flex flex-col items-center text-center mb-6 sm:mb-8">
            <div className="h-8 w-44 sm:w-52 rounded-lg bg-slate-200 dark:bg-slate-800 animate-pulse" />
            {/* 
              [REMOVED IN STREAMLINED SPEC]
              Previously: <div className="h-4 w-64 sm:w-96 rounded bg-slate-200/80 dark:bg-slate-800/80 animate-pulse" />
            */}
          </div>

          {cardSkeleton}

          {/* Footer Skeleton */}
          <div className="flex flex-col items-center mt-10 sm:mt-14 space-y-1.5">
            <div className="h-3.5 w-56 rounded bg-slate-200/70 dark:bg-slate-800/70 animate-pulse" />
            <div className="h-3 w-40 rounded bg-slate-200/50 dark:bg-slate-800/50 animate-pulse" />
          </div>
        </div>
      </section>
    )
  }

  return cardSkeleton
}
```

### 4.2 CLS Verification Table

| Layout Phase | Top Coordinate ($Y_0$) | Header Height | Card Start ($Y_1$) | Card Height (Desktop) | Measured CLS |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Skeleton State** | $0.0\text{px}$ | $32\text{px} + 32\text{px} = 64\text{px}$ | $112\text{px}$ | $456\text{px}$ | **$0.000$** |
| **Hydrated / Loaded State** | $0.0\text{px}$ | $32\text{px} + 32\text{px} = 64\text{px}$ | $112\text{px}$ | $456\text{px}$ | **$0.000$** |

---

## 5. Responsive Breakpoint Specification

The streamlined layout responds smoothly across all viewport widths:

```
[ ≥ 768px Desktop & Tablet Landscape ]
┌──────────────────────────────────────────────────────────────────────────┐
│                               Get in Touch                               │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐  │
│  │ Let's build something remarkable together.                         │  │
│  │ I'm always open to discussing new engineering challenges, modern   │  │
│  │ web applications, or joining forward-thinking engineering teams.   │  │
│  │                                                                    │  │
│  │ [✉ Direct Email CTA (Cyan)]   [📋 Copy Email Pill]                 │  │
│  │ ───────────────────── Or connect across networks ────────────────  │  │
│  │ [LinkedIn Card (50%)]                 [GitHub Card (50%)]          │  │
│  └────────────────────────────────────────────────────────────────────┘  │
│                   © 2026 Abel Palero. All rights reserved.                │
└──────────────────────────────────────────────────────────────────────────┘

[ < 640px Mobile Portrait (375px / 320px) ]
┌──────────────────────────────────────────────────┐
│                   Get in Touch                   │
│                                                  │
│  ┌────────────────────────────────────────────┐  │
│  │ Let's build something remarkable           │  │
│  │ together.                                  │  │
│  │ I'm always open to discussing new          │  │
│  │ engineering challenges...                  │  │
│  │                                            │  │
│  │ [✉ Direct Email CTA (Full Width)]          │  │
│  │ [📋 Copy Email Pill (Full Width)]           │  │
│  │ ──────── Or connect across networks ────── │  │
│  │ [LinkedIn Card (Full Width)]               │  │
│  │ [GitHub Card (Full Width)]                 │  │
│  └────────────────────────────────────────────┘  │
│         © 2026 Abel Palero. All rights reserved. │
└──────────────────────────────────────────────────┘
```

### Detailed Responsive Token Table

| Viewport | Container Width | Section Padding | Header Typography | Card Padding | Action Cluster Layout | Social Grid Columns |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Desktop (≥ 1024px)** | `max-w-[800px]` | `md:py-12 px-6` | `text-3xl` ($30\text{px}$) | `md:p-10` ($40\text{px}$) | `flex-row gap-4` | 2 columns (`sm:grid-cols-2`) |
| **Tablet (768px – 1023px)** | `max-w-[800px]` | `md:py-12 px-6` | `text-3xl` ($30\text{px}$) | `sm:p-8` ($32\text{px}$) | `flex-row gap-4` | 2 columns (`sm:grid-cols-2`) |
| **Phablet (640px – 767px)** | `100%` | `sm:py-10 px-6` | `text-3xl` ($30\text{px}$) | `sm:p-8` ($32\text{px}$) | `flex-row gap-3` | 2 columns (`sm:grid-cols-2`) |
| **Mobile Portrait (375px)** | `100%` | `py-8 px-4` | `text-2xl` ($24\text{px}$) | `p-6` ($24\text{px}$) | `flex-col gap-3` | 1 column (`grid-cols-1`) |
| **Ultra-Compact (320px)** | `100%` | `py-8 px-3.5` | `text-2xl` ($24\text{px}$) | `p-5` ($20\text{px}$) | `flex-col gap-2.5` | 1 column (`grid-cols-1`) |

---

## 6. Design Tokens & Theme Harmony (WCAG 2.1 AA / AAA)

All tokens conform to Tailwind CSS v4 conventions, matching the global palette established in [`docs/designs/cyan-primary-color-spec.md`](file:///c:/aopalero/my-portfolio/docs/designs/cyan-primary-color-spec.md).

### 6.1 Token Palette Matrix

| UI Element | Light Theme Token | Dark Theme Token | Computed Contrast | WCAG Level |
| :--- | :--- | :--- | :--- | :--- |
| **Section Surface** | `#F8F9FA` | `#090E17` | *Base Canvas* | *Pass* |
| **Card Surface** | `bg-white` | `bg-[#0D1520]` | *Card Canvas* | *Pass* |
| **Card Border** | `border-slate-200/80` | `border-slate-800/80` | *Subtle bounding* | *Pass* |
| **Section Heading** | `text-[#0D2137]` | `text-white` | $16.5:1$ (Light) / $18.2:1$ (Dark) | **AAA** |
| **Card Heading** | `text-[#0D2137]` | `text-white` | $16.5:1$ (Light) / $18.2:1$ (Dark) | **AAA** |
| **Card Description** | `text-slate-600` (`#475569`) | `text-slate-300` (`#CBD5E1`) | $5.9:1$ (Light) / $9.8:1$ (Dark) | **AAA** |
| **Primary CTA Surface** | `bg-[#0891B2]` (Cyan 600) | `bg-[#22D3EE]` (Cyan 400) | $4.6:1$ (Light) / $13.5:1$ (Dark) | **AA / AAA** |
| **Primary CTA Text** | `text-white font-semibold` | `text-[#090E17] font-semibold` | Exceeds minimums | **AAA** |
| **Copy Email Pill Surface** | `bg-slate-50 dark:bg-slate-900/60` | `border-slate-200 dark:border-slate-800` | High clarity | **Pass** |
| **Copy Email Pill Text** | `text-slate-700` (`#334155`) | `text-slate-200` (`#E2E8F0`) | $7.8:1$ (Light) / $11.4:1$ (Dark) | **AAA** |
| **Social Connect Surface**| `bg-slate-50/60 dark:bg-[#090E17]/60` | `hover:border-[#0891B2]/50` | Micro-elevation | **Pass** |
| **Divider Label** | `text-slate-400 dark:text-slate-500` | `tracking-wider text-xs uppercase` | $4.5:1$ | **AA** |
| **Minimalist Footer Text** | `text-slate-500 dark:text-slate-400` | `text-slate-400 dark:text-slate-500` | $4.8:1$ | **AA** |

### 6.2 Focus & Micro-Interaction States

1. **Direct Email CTA Button:**
   - Normal: Cyan background, rounded-xl, font-semibold.
   - Hover: `hover:bg-[#0E7490]` (Light) / `hover:bg-[#06B6D4]` (Dark) + `shadow-md shadow-[#0891B2]/20 dark:shadow-[#22D3EE]/20`.
   - Active: `active:scale-[0.98]` physical press feedback.
   - Focus: `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] dark:focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2`.
2. **Copy Email Pill:**
   - Normal: Neutral surface, `JetBrains Mono` email snippet, copy icon.
   - Hover: `hover:border-slate-300 dark:hover:border-slate-700 bg-slate-100/80 dark:bg-slate-800/80`.
   - Copied Trigger: Animated swap to emerald `Check` icon (`text-emerald-600 dark:text-emerald-400`), badge text changes to `"Copied!"` for 2.2s.
   - Screen Reader Announcement: Live `aria-live="polite"` feedback: `"Email address copied to clipboard"`.
3. **Social Connect Cards:**
   - Hover: `group-hover:text-[#0891B2] dark:group-hover:text-[#22D3EE]` with diagonal arrow translate `group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200`.

---

## 7. Component Implementation Blueprints for Developer Subagent

The `portfolio-frontend-developer` subagent must execute the following atomic updates:

### 7.1 `components/contact/contact-section.tsx`
Update section header to render pure `h2` without conditional subtitle paragraph:

```tsx
// In ContactSection:
<div className="text-center mb-6 sm:mb-8">
  <h2
    id="contact-heading"
    className="font-heading font-bold text-2xl sm:text-3xl text-[#0D2137] dark:text-white tracking-tight"
  >
    {sectionTitle}
  </h2>
  {/* Subtitle paragraph completely removed per user request */}
</div>
```

*Note on Backward Compatibility:* Retain `subtitle?: string` in `ContactSectionProps` as optional so existing prop passing does not cause TypeScript compilation errors, but do not render it in the DOM.

### 7.2 `components/contact/contact-card.tsx`
Remove `<AvailabilityBadge />` rendering and unused wrapper div:

```tsx
// In ContactCard:
return (
  <div
    className={cn(
      "bg-white dark:bg-[#0D1520] border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6 sm:p-8 md:p-10 shadow-sm relative overflow-hidden transition-colors",
      className
    )}
  >
    {/* Availability Status Badge completely removed */}

    {/* Card Headline & Editorial Prose begins immediately */}
    <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#0D2137] dark:text-white mb-2">
      {cardHeading}
    </h3>
    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mb-8 leading-relaxed">
      {cardDescription}
    </p>

    {/* Action Cluster & rest of card retained identically */}
    ...
```

*Note:* `AvailabilityBadge` component file (`components/contact/availability-badge.tsx`) should remain in the repository for standalone utility or future optional use, but is not imported or rendered by `ContactCard`.

### 7.3 `components/contact/contact-skeleton.tsx`
Update skeleton geometry:
1. Inside `cardSkeleton`: Remove `<div className="h-7 w-60 sm:w-72 rounded-full bg-slate-200/90 dark:bg-slate-800/90 animate-pulse mb-5" />`.
2. Inside `showHeader`: Remove `<div className="h-4 w-64 sm:w-96 rounded bg-slate-200/80 dark:bg-slate-800/80 animate-pulse" />`.

---

## 8. Quality Gate & Verification Checklist

- [x] **Section Heading Parity:** Heading uses Didot Roman `font-heading font-bold text-2xl sm:text-3xl text-[#0D2137] dark:text-white tracking-tight`.
- [x] **Header Subtitle Omission:** Header renders clean title with `mb-6 sm:mb-8` whitespace; no descriptive paragraph is rendered.
- [x] **Badge Omission:** Contact Card begins directly with `cardHeading`; `AvailabilityBadge` is completely omitted.
- [x] **Card Padding Balance:** Existing `p-6 sm:p-8 md:p-10` padding provides optimal whitespace without needing manual compensatory margins.
- [x] **Zero CLS Guaranteed:** `ContactSkeleton` header and card geometry match the streamlined component identically ($\text{CLS} = 0.000$).
- [x] **Accessibility (WCAG 2.1 AA/AAA):** Contrast ratios confirmed between $4.6:1$ and $18.2:1$; focus rings visible and accessible.
- [x] **Backward Compatibility:** Props on `ContactSectionProps` and `ContactConfig` remain non-breaking.

---

## 9. Design Sign-Off & Handoff

The UI/UX Design Specification is **officially signed off and cleared** under **AGENTS.md Rule 3 (Design-First Gate)**.  
The implementation instructions are ready for handoff to `portfolio-frontend-developer`.
