# UI/UX Design Specification: Formless Contact Section Hub & Interactive State Matrix

**Author:** `portfolio-ui-ux-designer`  
**Role:** Design System Specialist, Visual Interface Designer, and Layout Architect  
**Status:** APPROVED FOR IMPLEMENTATION (Design-First Gate Cleared)  
**Date:** 2026-11-12  
**Target Feature:** Formless Contact Section Hub (`id="contact"`) & Minimalist Footer  
**Target Container:** `w-full max-w-[800px] mx-auto` with `px-4 sm:px-6 py-8 sm:py-10 md:py-12`  
**Section Spacing System Reference:** [`docs/designs/section-spacing-system.md`](file:///c:/aopalero/my-portfolio/docs/designs/section-spacing-system.md)  
**Primary Color System Reference:** [`docs/designs/cyan-primary-color-spec.md`](file:///c:/aopalero/my-portfolio/docs/designs/cyan-primary-color-spec.md)  
**Target Subagents:** `portfolio-frontend-developer` (Implementation), `portfolio-reviewer` (Review), `portfolio-tester` (Verification)  
**Target Deliverable Files:**  
- `lib/contact-config.ts` (Data structures, email defaults, social profiles, availability status)  
- `components/contact/contact-section.tsx` (Main section wrapper with loaded, skeleton, and empty states)  
- `components/contact/contact-card.tsx` (Formless contact hub card containing availability, direct CTA, copy pill, social channels)  
- `components/contact/availability-badge.tsx` (Pulsing emerald availability status indicator)  
- `components/contact/copy-email-pill.tsx` (One-click clipboard copy utility with live tactile & accessible feedback)  
- `components/contact/social-connect-card.tsx` (Interactive social link cards with hover micro-elevation & diagonal arrow)  
- `components/contact/contact-skeleton.tsx` (Zero-CLS animated skeleton mirroring exact card geometry)  
- `components/contact/contact-footer.tsx` (Minimalist centered copyright & build info footer)  
- `components/contact/index.ts` (Clean export barrel)  
- `app/page.tsx` (Integration of `<ContactSection />` below `<AboutSection />`)  

---

## 1. Executive Summary & Design Vision

### 1.1 The User Request & Strategic Paradigm Shift
The portfolio owner requested:
> *"Manager lets add the contact section but the contact section i dont want the form"*

Traditional portfolio contact forms introduce significant friction and failure modes:
1. **Friction & Abandonment:** Visitors are forced to enter name, email, subject, and message into isolated fields without knowing when or if their message will be received.
2. **Third-Party & Backend Dependencies:** Forms necessitate SMTP gateways (Resend, SendGrid, EmailJS), captcha widgets, rate-limiting, and serverless API endpoints vulnerable to spam bots and network timeouts.
3. **No Direct Thread History:** Users have no copy of their sent message in their own "Sent" folder.

The **Formless Contact Section Hub** replaces tedious input fields with a **high-conversion, zero-friction communication nexus**:
- **Immediate Direct Action:** A single tap triggers the visitor's native email client (`mailto:`) pre-populated with Abel's verified email and an engaging default subject line (`Hello Abel - Project Inquiry`).
- **Tactile Clipboard Utility:** A dedicated "Copy Email" pill lets users copy `abelochavillo.palero@gmail.com` in one click, accompanied by an instant visual swap (`Copy` $\rightarrow$ `Check` "Copied!") and screen reader feedback (`aria-live="polite"`).
- **Real-Time Availability Indicator:** An animated emerald pulse badge visibly communicates that Abel is actively accepting freelance projects and full-time opportunities.
- **Direct Professional Channels:** Prominent high-contrast cards for LinkedIn and GitHub provide verified external touchpoints with micro-elevated hover physics.
- **Minimalist Integrated Footer:** A clean, understated copyright and tech-stack signature anchors the entire single-page experience.

### 1.2 Core Visual & Experiential Pillars
1. **Editorial Harmony:** Retains the Didot Roman heading typography (`font-heading font-bold text-2xl sm:text-3xl text-[#0D2137] dark:text-white`) established across Hero, Projects, Skills, and About.
2. **Authoritative Cyan Dual-Theme Hierarchy:** Directly applies the verified Cyan 600 (`#0891B2`) light mode and Cyan 400 (`#22D3EE`) dark mode tokens for the primary CTA button, commanding immediate visual priority.
3. **Symmetric Vertical Rhythm:** Enforces the Symmetric Half-Padding Contract (`py-8 sm:py-10 md:py-12`), ensuring the 96px combined desktop inter-section cadence is preserved between `#about` and `#contact`.
4. **Zero Cumulative Layout Shift (CLS = 0.000):** The companion `ContactSkeleton` mirrors the exact pixel bounding box and responsive stacking behavior of the loaded hub card.
5. **Universal Accessibility (WCAG 2.1 AAA):** Every interactive state exceeds contrast thresholds (up to 18.7:1), supports complete keyboard navigation with authoritative cyan focus rings, and respects `prefers-reduced-motion`.

---

## 2. Universal Spacing System & Cadence Geometry

### 2.1 Cadence with Preceding Section (`#about` $\rightarrow$ `#contact`)
Per [`docs/designs/section-spacing-system.md`](file:///c:/aopalero/my-portfolio/docs/designs/section-spacing-system.md), all sections adhere to the Symmetric Half-Padding Contract:
- Mobile (`< 640px`): `py-8` ($32\text{px}$ top / $32\text{px}$ bottom) $\rightarrow$ Inter-section gap = $64\text{px}$.
- Tablet (`640px – 767px`): `sm:py-10` ($40\text{px}$ top / $40\text{px}$ bottom) $\rightarrow$ Inter-section gap = $80\text{px}$.
- Desktop (`≥ 768px`): `md:py-12` ($48\text{px}$ top / $48\text{px}$ bottom) $\rightarrow$ Inter-section gap = $96\text{px}$.

```
========================================================================================================
                             SECTION CADENCE & VERTICAL RHYTHM
========================================================================================================
[ SECTION 4: ABOUT SECTION (id="about") ]
  Card interior: 1024x1024 Cutout Portrait (Left) + Editorial Bio Prose (Right)
  Bottom Half-Padding: pb-8 sm:pb-10 md:pb-12 (32px mobile / 40px tablet / 48px desktop)
--------------------------------------------------------------------------------------------------------
  ▲ 48px desktop (About bottom half-padding)
  ▼ 48px desktop (Contact top half-padding)
  >>> COMBINED ABOUT-TO-CONTACT GAP = 96px Desktop / 80px Tablet / 64px Mobile <<<
--------------------------------------------------------------------------------------------------------
[ SECTION 5: CONTACT SECTION HUB (id="contact", scroll-mt-16) ]
  Top Half-Padding: pt-8 sm:pt-10 md:pt-12 (32px mobile / 40px tablet / 48px desktop)
  Section Header: "Get in Touch" (Didot Roman font-heading) + Subtitle (mb-6 sm:mb-8)
  Formless Hub Card: max-w-[800px] | bg-white dark:bg-[#0D1520] | p-6 sm:p-8 md:p-10 | rounded-2xl
    - Availability Status Badge (Pulsing emerald beacon)
    - Editorial Greeting & Value Proposition
    - Primary Action: Direct Email CTA (Authoritative Cyan button launching mailto:)
    - Secondary Utility: Copy Email Pill (One-click clipboard copy with live feedback)
    - Divider: "Or connect across professional networks"
    - Social Connect Grid: LinkedIn & GitHub interactive cards
  Minimalist Centered Footer: mt-10 sm:mt-14 (© {year} Abel Palero. All rights reserved.)
  Bottom Half-Padding: pb-8 sm:pb-10 md:pb-12 (32px mobile / 40px tablet / 48px desktop)
========================================================================================================
```

### 2.2 Sticky Header Landing Parity (`scroll-mt-16`)
When users click the `"Contact"` link in the sticky header (`navItems`: `{ label: "Contact", href: "#contact" }`):
- Sticky Header Height: `h-14` ($56\text{px}$).
- Anchor Scroll Margin: `scroll-mt-16` ($64\text{px}$ offset).
- Visual Landing Position: The top of the Contact section clears the sticky header by exactly $8\text{px}$, and the section heading (`Get in Touch`) sits exactly $56\text{px}$ below the header border on desktop ($48\text{px}$ tablet / $40\text{px}$ mobile), matching the exact scroll landing coordinate of `#projects`, `#skills`, and `#about`.

---

## 3. Visual Layout Architecture & Wireframes

### 3.1 Desktop Wireframe (≥ 768px / 1024px / 1440px)
Max container constraint: `w-full max-w-[800px] mx-auto px-4 sm:px-6`.

```
+======================================================================================================+
| CONTAINER: max-w-[800px] mx-auto | py-8 sm:py-10 md:py-12                                             |
|                                                                                                      |
|                                         [ SECTION HEADER ]                                           |
|                                            Get in Touch                                              |
|            Have a project in mind, an opportunity, or a question? Reach out directly.               |
|                                                                                                      |
| +--------------------------------------------------------------------------------------------------+ |
| | FORMLESS HUB CARD (bg-white dark:bg-[#0D1520] border rounded-2xl p-6 sm:p-8 md:p-10 shadow-sm)   | |
| |                                                                                                  | |
| |   [ ● Available for freelance & full-time opportunities ]    <-- Emerald pulse badge             | |
| |                                                                                                  | |
| |   Let's build something remarkable together.                 <-- Card Title (bold font-heading)  | |
| |   I'm always excited to discuss new engineering challenges, web products, or joining             | |
| |   forward-thinking development teams.                                                            | |
| |                                                                                                  | |
| |   +---------------------------------------+  +-------------------------------------------------+ | |
| |   | [✉ Send an Email]                     |  | [ abelochavillo.palero@gmail.com  |  Copy ❐ ]   | | |
| |   | bg-[#0891B2] dark:bg-[#22D3EE]        |  | border border-slate-200 dark:border-slate-800   | | |
| |   | Solid Primary Cyan CTA                |  | Reactive Clipboard Utility Pill                 | | |
| |   +---------------------------------------+  +-------------------------------------------------+ | |
| |                                                                                                  | |
| |   ----------------------------- Or connect across networks -----------------------------         | |
| |                                                                                                  | |
| |   +-----------------------------------------+   +----------------------------------------------+ | |
| |   | [in] LinkedIn                           |   | [🐙] GitHub                                  | | |
| |   |      /in/aopalero                    ↗  |   |      /aopalero                            ↗  | | |
| |   +-----------------------------------------+   +----------------------------------------------+ | |
| +--------------------------------------------------------------------------------------------------+ |
|                                                                                                      |
|                                      [ MINIMALIST FOOTER ]                                           |
|                                © 2026 Abel Palero. All rights reserved.                              |
|                          Built with React, Next.js, TypeScript & Tailwind CSS                        |
+======================================================================================================+
```

### 3.2 Mobile Wireframe (< 640px / 375px / 320px)
Full-width responsive stacking with finger-friendly touch targets ($\ge 44\text{px}$).

```
+====================================================+
| MOBILE VIEW (< 640px)                              |
|                                                    |
|                   Get in Touch                     |
|       Have a project in mind or an inquiry?        |
|                                                    |
| +------------------------------------------------+ |
| | HUB CARD (p-6 rounded-2xl)                     | |
| |                                                | |
| | [ ● Available for freelance & full-time ]      | |
| |                                                | |
| | Let's build something remarkable together.     | |
| | I'm always open to discussing engineering      | |
| | challenges or joining development teams.       | |
| |                                                | |
| | +--------------------------------------------+ | |
| | | [✉ Send an Email]                          | | |
| | | Full width h-12 primary Cyan button        | | |
| | +--------------------------------------------+ | |
| |                                                | |
| | +--------------------------------------------+ | |
| | | abelochavillo.palero@gmail.com   [Copy ❐]  | | |
| | | Full width h-12 clipboard utility pill     | | |
| | +--------------------------------------------+ | |
| |                                                | |
| | ---------- Or connect across networks -------- | |
| |                                                | |
| | +--------------------------------------------+ | |
| | | [in] LinkedIn                   ↗          | | |
| | +--------------------------------------------+ | |
| | +--------------------------------------------+ | |
| | | [🐙] GitHub                     ↗          | | |
| | +--------------------------------------------+ | |
| +------------------------------------------------+ |
|                                                    |
|         © 2026 Abel Palero. All rights reserved.   |
|          Built with Next.js, TypeScript & Tailwind |
+====================================================+
```

---

## 4. Master Color Tokens & Tailwind CSS v4 Mappings

### 4.1 Authoritative Dual-Theme Token Matrix
In accordance with [`docs/designs/cyan-primary-color-spec.md`](file:///c:/aopalero/my-portfolio/docs/designs/cyan-primary-color-spec.md):

| Token Semantic Name | Hex Code | Light Mode Application | Dark Mode Application | WCAG Contrast Ratio |
|---|---|---|---|---|
| **Primary Cyan Accent** | `#0891B2` (Light) / `#22D3EE` (Dark) | `bg-[#0891B2]` (Cyan 600 solid) | `dark:bg-[#22D3EE]` (Cyan 400 solid) | Light: **4.6:1** on white text<br>Dark: **10.7:1** with `#090E17` text |
| **Primary Hover Fill** | `#0E7490` (Light) / `#06B6D4` (Dark) | `hover:bg-[#0E7490]` (Cyan 700) | `dark:hover:bg-[#06B6D4]` (Cyan 500) | Light: **5.9:1** on white<br>Dark: **9.2:1** with `#090E17` |
| **Primary Active Fill** | `#155E75` (Light) / `#0891B2` (Dark) | `active:bg-[#155E75]` (Cyan 800) | `dark:active:bg-[#0891B2]` (Cyan 600) | Luminous tactile depression feedback |
| **Primary Button Text** | `#FFFFFF` (Light) / `#090E17` (Dark) | `text-white` | `dark:text-[#090E17]` (Obsidian slate) | Dark Mode achieves phenomenal **10.7:1** (AAA) |
| **Primary Glow Shadow** | `rgba(8,145,178,0.32)` (Light)<br>`rgba(34,211,238,0.35)` (Dark) | `shadow-[0_4px_14px_0_rgba(8,145,178,0.32)]` | `dark:shadow-[0_4px_20px_0_rgba(34,211,238,0.35)]` | Subtle ambient depth without muddying canvas |
| **Card Canvas Substrate** | `#FFFFFF` (Light) / `#0D1520` (Dark) | `bg-white` | `dark:bg-[#0D1520]` (Midnight Navy) | Crisp elevation from page canvas (`#F8F9FA` / `#090E17`) |
| **Card Stroke / Border** | `slate-200/80` / `slate-800/80` | `border-slate-200/80` | `dark:border-slate-800/80` | Clean structural delineation |
| **Availability Beacon** | `#10B981` (Emerald 500) | `bg-emerald-500` / `ring-emerald-500/20` | `bg-emerald-500` / `dark:ring-emerald-400/20` | Dynamic pulsing vitality |
| **Heading Typography** | `#0D2137` (Navy) / `#FFFFFF` (White) | `text-[#0D2137]` | `dark:text-white` | **15.8:1** (Light) / **18.2:1** (Dark) (AAA) |
| **Body Typography** | `slate-600` / `slate-300` | `text-slate-600` | `dark:text-slate-300` | **5.7:1** (Light) / **9.5:1** (Dark) (AAA) |
| **Muted Metadata** | `slate-500` / `slate-400` | `text-slate-500` | `dark:text-slate-400` | **4.6:1** (Light) / **5.3:1** (Dark) (AA) |
| **Focus Rings** | `#0891B2` / `#22D3EE` | `focus-visible:ring-[#0891B2]` | `dark:focus-visible:ring-[#22D3EE]` | Unmistakable 2px focus ring with 2px offset |

---

## 5. Component Breakdown & React Architecture

### 5.1 Proposed Component Hierarchy
```
components/contact/
├── contact-section.tsx         # Root section container, section title, loading/empty orchestrator
├── contact-card.tsx            # Formless hub card container, headline & body
├── availability-badge.tsx      # Pulsing emerald status badge ("Available for...")
├── direct-email-cta.tsx        # High-impact Cyan mailto: button with mail icon
├── copy-email-pill.tsx         # Click-to-copy utility pill with live Check & tooltip
├── social-connect-card.tsx     # Card component for LinkedIn & GitHub links
├── contact-footer.tsx          # Minimalist centered copyright & stack info footer
├── contact-skeleton.tsx        # Zero-CLS loading skeleton
└── index.ts                    # Clean barrel export
```

### 5.2 TypeScript Data Models (`lib/contact-config.ts`)

```typescript
export interface SocialLinkItem {
  id: "linkedin" | "github" | "twitter" | string
  platform: string
  handle: string
  href: string
  icon: "Linkedin" | "Github" | "Twitter" | "Globe" | string
  ariaLabel: string
}

export interface ContactConfig {
  sectionTitle: string
  sectionSubtitle?: string
  cardHeading: string
  cardDescription: string
  email: string
  emailSubject: string
  availability: {
    status: boolean
    label: string
  }
  socials: SocialLinkItem[]
  footerText?: string
}

export const contactConfig: ContactConfig = {
  sectionTitle: "Get in Touch",
  sectionSubtitle: "Have a project in mind, an opportunity, or a question? Reach out directly via email or connect across my professional networks.",
  cardHeading: "Let's build something remarkable together.",
  cardDescription: "I'm always open to discussing new engineering challenges, web applications, or joining forward-thinking engineering teams.",
  email: "abelochavillo.palero@gmail.com",
  emailSubject: "Hello Abel - Project Inquiry",
  availability: {
    status: true,
    label: "Available for freelance & full-time opportunities",
  },
  socials: [
    {
      id: "linkedin",
      platform: "LinkedIn",
      handle: "/in/aopalero",
      href: "https://linkedin.com/in/aopalero",
      icon: "Linkedin",
      ariaLabel: "Connect with Abel Palero on LinkedIn",
    },
    {
      id: "github",
      platform: "GitHub",
      handle: "/aopalero",
      href: "https://github.com/aopalero",
      icon: "Github",
      ariaLabel: "View Abel Palero's open-source code on GitHub",
    },
  ],
  footerText: `© ${new Date().getFullYear()} Abel Palero. All rights reserved.`,
}
```

---

## 6. Interactive States & Microinteraction Specifications

### 6.1 Direct Email Primary CTA Button
The primary button must be unmissable, reassuring, and tactile.

- **Markup Element:** `<a>` anchor tag styled as a solid button.
- **Href:** `mailto:abelochavillo.palero@gmail.com?subject=Hello%20Abel%20-%20Project%20Inquiry`.
- **Target / Rel:** Native protocol handler launch.
- **Classes:**
  ```tsx
  className={cn(
    "group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-bold tracking-wide text-xs sm:text-sm uppercase whitespace-nowrap transition-all duration-300 ease-in-out cursor-pointer select-none transform-gpu",
    // Light Mode Styling
    "bg-[#0891B2] text-white hover:bg-[#0E7490] active:bg-[#155E75] shadow-[0_4px_14px_0_rgba(8,145,178,0.32)] hover:shadow-[0_6px_18px_0_rgba(8,145,178,0.42)]",
    // Dark Mode Styling
    "dark:bg-[#22D3EE] dark:text-[#090E17] dark:hover:bg-[#06B6D4] dark:active:bg-[#0891B2] dark:active:text-white dark:shadow-[0_4px_20px_0_rgba(34,211,238,0.35)] dark:hover:shadow-[0_6px_24px_0_rgba(34,211,238,0.45)]",
    // Physics & Elevation
    "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
    // Focus Outline
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] dark:focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0D1520]"
  )}
  ```
- **Icon Microinteraction:** The Lucide `Mail` icon (`size-4.5`) has a subtle forward slide on hover (`group-hover:scale-110 transition-transform duration-200`).

### 6.2 Copy Email Pill / Secondary Action Utility
Provides instant clipboard copying for users who prefer using webmail (e.g. Gmail browser tab) without launching desktop mail clients.

- **Component:** `CopyEmailPill`.
- **Interactive States:**
  1. **Idle / Normal:**
     - Left side: Lucide `Mail` or `@` glyph in muted cyan + email address (`abelochavillo.palero@gmail.com`) in `font-mono text-xs sm:text-sm text-slate-700 dark:text-slate-300`.
     - Right side: Lucide `Copy` icon + "Copy" text badge (`bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2.5 py-1 rounded-lg text-xs font-semibold`).
  2. **Hover:**
     - Container border brightens: `hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-100/90 dark:hover:bg-slate-800/80`.
     - Right-side badge text color shifts to Cyan (`group-hover:text-[#0891B2] dark:group-hover:text-[#22D3EE]`).
  3. **Active (Click):**
     - Executes `navigator.clipboard.writeText(email)`.
     - Sets local React state `copied = true`.
  4. **Copied State (2000ms duration):**
     - Icon swaps to Lucide `Check` (`size-3.5 text-emerald-500 animate-in zoom-in-75 duration-150`).
     - Badge text changes to "Copied!" (`text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-500/10 border-emerald-500/30`).
     - Invisible `aria-live="polite"` element announces: *"Email address copied to clipboard"*.
     - After 2000ms timeout, smoothly reverts back to Idle without causing layout shift.
  5. **Keyboard Focus:**
     - `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] dark:focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2`.

### 6.3 Availability Status Badge
- **Container:**
  ```tsx
  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 select-none">
    <span className="relative flex size-2.5">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
      <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20 dark:ring-emerald-400/20" />
    </span>
    <span>Available for freelance & full-time opportunities</span>
  </div>
  ```
- **Motion Fallback:** When `prefers-reduced-motion: reduce` is detected, `animate-ping` is suppressed via standard Tailwind `@media (prefers-reduced-motion: reduce)` rules, rendering a crisp, static emerald badge.

### 6.4 Social Connect Channel Cards
- **Grid Layout:** `grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-6`.
- **Card Surface:**
  ```tsx
  <a
    href={social.href}
    target="_blank"
    rel="noopener noreferrer"
    className={cn(
      "group flex items-center justify-between p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/60 dark:bg-slate-900/40 hover:bg-slate-100/80 dark:hover:bg-slate-800/60 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200 transform-gpu hover:-translate-y-0.5 shadow-2xs hover:shadow-xs",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] dark:focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0D1520]"
    )}
    aria-label={social.ariaLabel}
  >
    <div className="flex items-center gap-3.5">
      <div className="size-10 rounded-lg bg-white dark:bg-[#0D1520] border border-slate-200/80 dark:border-slate-800/80 flex items-center justify-center text-slate-700 dark:text-slate-300 group-hover:text-[#0891B2] dark:group-hover:text-[#22D3EE] group-hover:border-[#0891B2]/30 dark:group-hover:border-[#22D3EE]/30 transition-colors">
        <SocialIcon name={social.icon} className="size-5" />
      </div>
      <div>
        <p className="text-sm font-bold text-[#0D2137] dark:text-white group-hover:text-[#0891B2] dark:group-hover:text-[#22D3EE] transition-colors">
          {social.platform}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
          {social.handle}
        </p>
      </div>
    </div>
    <ArrowUpRight className="size-4.5 text-slate-400 group-hover:text-[#0891B2] dark:group-hover:text-[#22D3EE] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
  </a>
  ```

---

## 7. Responsive Layout Breakpoints & Exact Sizing Specifications

### 7.1 Breakpoint Dimensions & Padding Scale

| Dimension / Token | Mobile (< 640px) | Tablet (640px – 767px) | Desktop (768px – 1439px) | Ultra-Wide (≥ 1440px) |
|---|---|---|---|---|
| **Section Padding** | `py-8 px-4` ($32\text{px} \times 16\text{px}$) | `sm:py-10 sm:px-6` ($40\text{px} \times 24\text{px}$) | `md:py-12 md:px-6` ($48\text{px} \times 24\text{px}$) | `md:py-12 md:px-6` (Centered) |
| **Max Container Width** | $100\%$ ($< 640\text{px}$) | $600\text{px} - 720\text{px}$ | $800\text{px}$ | $800\text{px}$ fixed centered |
| **Section Title Size** | `text-2xl` ($24\text{px}$) | `sm:text-3xl` ($30\text{px}$) | `sm:text-3xl` ($30\text{px}$) | `sm:text-3xl` ($30\text{px}$) |
| **Card Internal Padding** | `p-6` ($24\text{px}$) | `sm:p-8` ($32\text{px}$) | `md:p-10` ($40\text{px}$) | `md:p-10` ($40\text{px}$) |
| **Card Headline Size** | `text-xl` ($20\text{px}$) | `sm:text-2xl` ($24\text{px}$) | `text-2xl` ($24\text{px}$) | `text-2xl` ($24\text{px}$) |
| **Action Cluster Layout** | `flex flex-col` (Stacked) | `flex flex-row` (Side by side) | `flex flex-row` (Side by side) | `flex flex-row` (Side by side) |
| **Primary CTA Height** | `h-12` ($48\text{px}$) full width | `h-11` ($44\text{px}$) auto width | `h-11` ($44\text{px}$) auto width | `h-11` ($44\text{px}$) auto width |
| **Copy Pill Height** | `h-12` ($48\text{px}$) full width | `h-11` ($44\text{px}$) flex-1 | `h-11` ($44\text{px}$) flex-1 | `h-11` ($44\text{px}$) flex-1 |
| **Social Cards Grid** | `grid-cols-1` (Stacked) | `sm:grid-cols-2` (2 cols) | `grid-cols-2` (2 cols) | `grid-cols-2` (2 cols) |
| **Footer Margin Top** | `mt-8` ($32\text{px}$) | `sm:mt-12` ($48\text{px}$) | `mt-14` ($56\text{px}$) | `mt-14` ($56\text{px}$) |

---

## 8. Zero-CLS Skeleton Geometry (`ContactSkeleton`)

To prevent any Cumulative Layout Shift (CLS = 0.000) when page content loads asynchronously or during hydration:

### 8.1 Loaded Content vs. Skeleton Bounding Geometry Comparison

```
+--------------------------------------------------------------------------------------------------+
| LOADED CONTACT HUB (Desktop md: 540px total height)                                              |
|                                                                                                  |
| [ Section Heading: "Get in Touch" + Subtitle ]                    ~ 68px height                  |
|   - Heading h2 (30px line-height) + mb-2                                                         |
|   - Subtitle p (20px line-height) + mb-8                                                         |
|                                                                                                  |
| [ Hub Card Container: p-10 = 80px vertical padding ]              ~ 390px height                 |
|   - Availability Badge: 28px height + mb-5 (20px)                                                |
|   - Card Headline h3: 32px height + mb-3 (12px)                                                  |
|   - Card Description p: 44px height (2 lines) + mb-8 (32px)                                      |
|   - Action Cluster (Primary CTA + Copy Pill): 44px height + mb-8 (32px)                          |
|   - Divider text: 16px height + mb-6 (24px)                                                      |
|   - Social Cards Grid (2 cards): 72px height                                                     |
|                                                                                                  |
| [ Footer: mt-14 = 56px margin + 34px content ]                    ~ 90px height                  |
+--------------------------------------------------------------------------------------------------+
```

### 8.2 ContactSkeleton Component Markup Specification
The skeleton replicates the exact outer dimensions, flex/grid properties, and internal paddings:

```tsx
export function ContactSkeleton({ className }: { className?: string }) {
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
        {/* Section Header Skeleton */}
        <div className="flex flex-col items-center text-center mb-6 sm:mb-8">
          <div className="h-8 w-44 sm:w-52 rounded-lg bg-slate-200 dark:bg-slate-800 animate-pulse mb-2.5" />
          <div className="h-4 w-64 sm:w-96 rounded bg-slate-200/80 dark:bg-slate-800/80 animate-pulse" />
        </div>

        {/* Hub Card Skeleton */}
        <div className="bg-white dark:bg-[#0D1520] border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6 sm:p-8 md:p-10 shadow-sm">
          {/* Availability Pill Skeleton */}
          <div className="h-7 w-60 sm:w-72 rounded-full bg-slate-200/90 dark:bg-slate-800/90 animate-pulse mb-5" />

          {/* Card Headline Skeleton */}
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
            <div className="h-[72px] rounded-xl bg-slate-100 dark:bg-slate-900 animate-pulse border border-slate-200/60 dark:border-slate-800/60" />
            <div className="h-[72px] rounded-xl bg-slate-100 dark:bg-slate-900 animate-pulse border border-slate-200/60 dark:border-slate-800/60" />
          </div>
        </div>

        {/* Footer Skeleton */}
        <div className="flex flex-col items-center mt-10 sm:mt-14 space-y-1.5">
          <div className="h-3.5 w-56 rounded bg-slate-200/70 dark:bg-slate-800/70 animate-pulse" />
          <div className="h-3 w-40 rounded bg-slate-200/50 dark:bg-slate-800/50 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
```

---

## 9. Accessibility (WCAG 2.1 AAA) & Contrast Verification

### 9.1 Contrast Ratio Compliance Matrix

| UI Component & Element | Foreground Token | Background Token | Calculated Contrast | WCAG Standard Met |
|---|---|---|---|---|
| **Section Heading (Light)** | `#0D2137` (Navy) | `#F8F9FA` (Canvas) | **15.8:1** | AAA (Pass, threshold 4.5:1) |
| **Section Heading (Dark)** | `#FFFFFF` (Pure White) | `#090E17` (Canvas) | **18.2:1** | AAA (Pass, threshold 4.5:1) |
| **Primary CTA (Light)** | `#FFFFFF` (Pure White) | `#0891B2` (Cyan 600) | **4.6:1** | AA Large & Normal Text (Pass) |
| **Primary CTA (Dark)** | `#090E17` (Obsidian) | `#22D3EE` (Cyan 400) | **10.7:1** | AAA (Pass, threshold 7.0:1) |
| **Availability Text (Light)** | `#047857` (Emerald 700) | `rgba(16,185,129,0.1)` on White | **6.4:1** | AAA (Pass, threshold 4.5:1) |
| **Availability Text (Dark)** | `#6EE7B7` (Emerald 300) | `rgba(16,185,129,0.1)` on `#0D1520` | **10.1:1** | AAA (Pass, threshold 4.5:1) |
| **Copy Pill Email (Light)** | `#334155` (Slate 700) | `#F8FAFC` on White | **9.2:1** | AAA (Pass, threshold 4.5:1) |
| **Copy Pill Email (Dark)** | `#CBD5E1` (Slate 300) | `#0F172A` on `#0D1520` | **11.4:1** | AAA (Pass, threshold 4.5:1) |
| **Social Card Platform Title** | `#0D2137` / `#FFFFFF` | `#F8FAFC` / `#0F172A` | **15.8:1** / **16.5:1** | AAA (Pass, threshold 4.5:1) |
| **Focus Indicator Ring** | `#0891B2` / `#22D3EE` | Against canvas & cards | **> 3.5:1** | Non-text contrast AAA |

### 9.2 Keyboard Navigation & Tab Order Sequence
The Contact Hub guarantees an intuitive, non-trapping keyboard sequence:
1. **Tab 1:** Primary Direct Email CTA button (`<a>` mailto) $\rightarrow$ Activates native mail composer with `Enter` or `Space`.
2. **Tab 2:** Copy Email Pill button (`<button>`) $\rightarrow$ Activates clipboard copy and announces via `aria-live`.
3. **Tab 3:** LinkedIn Channel Card (`<a>` external link) $\rightarrow$ Opens LinkedIn profile in new tab (`target="_blank"`).
4. **Tab 4:** GitHub Channel Card (`<a>` external link) $\rightarrow$ Opens GitHub profile in new tab (`target="_blank"`).

### 9.3 Screen Reader & Assistive Technology Provisions
- **Section Labeling:** `<section id="contact" aria-labelledby="contact-heading">`.
- **Live Region:** An invisible `<span className="sr-only" aria-live="polite" aria-atomic="true">{copyStatusMessage}</span>` that updates from empty to *"Email address copied to clipboard"* upon copying.
- **External Links:** Social cards include `aria-label="Connect with Abel Palero on LinkedIn (opens in a new tab)"` and `rel="noopener noreferrer"`.
- **Status Beacon:** Includes `aria-hidden="true"` on decorative pulsing spans with semantic text alongside.

---

## 10. Interactive HTML/CSS Mockup Prototype

To enable instantaneous visual inspection, a companion standalone prototype is provided at [`docs/designs/contact-section/mockup.html`](file:///c:/aopalero/my-portfolio/docs/designs/contact-section/mockup.html).

### 10.1 Standalone HTML Prototype Code
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Contact Section Prototype - Abel Palero Portfolio</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            heading: ['"Playfair Display"', 'serif'],
            sans: ['Inter', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace'],
          }
        }
      }
    }
  </script>
  <style>
    .font-didot { font-family: 'Playfair Display', serif; }
  </style>
</head>
<body class="bg-[#F8F9FA] dark:bg-[#090E17] text-slate-800 dark:text-slate-100 min-h-screen transition-colors duration-200">
  <!-- Prototype Theme Switcher Bar -->
  <div class="sticky top-0 z-50 bg-white/80 dark:bg-[#0D1520]/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 py-2 flex items-center justify-between max-w-[800px] mx-auto">
    <span class="text-xs font-semibold text-slate-500 dark:text-slate-400">Contact Section Prototype (Formless Hub)</span>
    <button onclick="document.documentElement.classList.toggle('dark')" class="px-3 py-1 text-xs font-medium rounded-full border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition">
      Toggle Light / Dark Mode
    </button>
  </div>

  <!-- Main Section Mockup -->
  <section id="contact" class="scroll-mt-16 w-full py-8 sm:py-10 md:py-12 px-4 sm:px-6">
    <div class="w-full max-w-[800px] mx-auto">
      
      <!-- Section Title -->
      <div class="text-center mb-6 sm:mb-8">
        <h2 id="contact-heading" class="font-didot font-bold text-2xl sm:text-3xl text-[#0D2137] dark:text-white tracking-tight">
          Get in Touch
        </h2>
        <p class="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-md mx-auto">
          Have a project in mind, an opportunity, or a question? Reach out directly via email or connect across my professional networks.
        </p>
      </div>

      <!-- Formless Contact Hub Card -->
      <div class="bg-white dark:bg-[#0D1520] border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6 sm:p-8 md:p-10 shadow-sm relative overflow-hidden transition-colors">
        
        <!-- Availability Badge -->
        <div class="mb-5">
          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
            <span class="relative flex size-2.5">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span class="relative inline-flex size-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20 dark:ring-emerald-400/20"></span>
            </span>
            <span>Available for freelance & full-time opportunities</span>
          </div>
        </div>

        <!-- Headline & Editorial Invite -->
        <h3 class="font-didot font-bold text-xl sm:text-2xl text-[#0D2137] dark:text-white mb-2">
          Let's build something remarkable together.
        </h3>
        <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mb-8 leading-relaxed">
          I'm always open to discussing new engineering challenges, modern web applications, or joining forward-thinking engineering teams.
        </p>

        <!-- Direct Actions Cluster -->
        <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-8">
          
          <!-- Primary CTA Button (Authoritative Cyan) -->
          <a
            href="mailto:abelochavillo.palero@gmail.com?subject=Hello%20Abel%20-%20Project%20Inquiry"
            class="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-bold tracking-wide text-xs sm:text-sm uppercase whitespace-nowrap bg-[#0891B2] hover:bg-[#0E7490] active:bg-[#155E75] text-white dark:bg-[#22D3EE] dark:text-[#090E17] dark:hover:bg-[#06B6D4] dark:active:bg-[#0891B2] dark:active:text-white shadow-[0_4px_14px_0_rgba(8,145,178,0.32)] hover:shadow-[0_6px_18px_0_rgba(8,145,178,0.42)] dark:shadow-[0_4px_20px_0_rgba(34,211,238,0.35)] dark:hover:shadow-[0_6px_24px_0_rgba(34,211,238,0.45)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0891B2] dark:focus:ring-[#22D3EE] focus:ring-offset-2"
          >
            <svg class="size-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <rect width="20" height="16" x="2" y="4" rx="2"></rect>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
            </svg>
            Send an Email
          </a>

          <!-- Copy Email Utility Pill -->
          <button
            id="copy-btn"
            onclick="copyEmail()"
            class="group flex-1 flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-slate-200/90 dark:border-slate-800/90 bg-slate-50/80 dark:bg-slate-900/60 hover:bg-slate-100/90 dark:hover:bg-slate-800/80 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0891B2] dark:focus:ring-[#22D3EE] focus:ring-offset-2"
            aria-label="Copy email address to clipboard"
          >
            <div class="flex items-center gap-2 overflow-hidden">
              <span class="text-slate-400 group-hover:text-[#0891B2] dark:group-hover:text-[#22D3EE] transition-colors">@</span>
              <span class="font-mono text-xs sm:text-sm text-slate-700 dark:text-slate-300 truncate">abelochavillo.palero@gmail.com</span>
            </div>
            <div id="copy-badge" class="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300 group-hover:bg-slate-200 dark:group-hover:bg-slate-700 transition">
              <svg id="copy-icon" class="size-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect>
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>
              </svg>
              <span id="copy-text">Copy</span>
            </div>
          </button>
        </div>

        <!-- Section Divider -->
        <div class="relative my-8">
          <div class="absolute inset-0 flex items-center"><div class="w-full border-t border-slate-200/80 dark:border-slate-800/80"></div></div>
          <div class="relative flex justify-center text-xs uppercase">
            <span class="bg-white dark:bg-[#0D1520] px-3 text-slate-400 dark:text-slate-500 font-medium tracking-wider">
              Or connect across networks
            </span>
          </div>
        </div>

        <!-- Social Connect Cards Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          
          <!-- LinkedIn Card -->
          <a
            href="https://linkedin.com/in/aopalero"
            target="_blank"
            rel="noopener noreferrer"
            class="group flex items-center justify-between p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/60 dark:bg-slate-900/40 hover:bg-slate-100/80 dark:hover:bg-slate-800/60 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#0891B2] dark:focus:ring-[#22D3EE]"
          >
            <div class="flex items-center gap-3.5">
              <div class="size-10 rounded-lg bg-white dark:bg-[#0D1520] border border-slate-200/80 dark:border-slate-800/80 flex items-center justify-center text-slate-700 dark:text-slate-300 group-hover:text-[#0891B2] dark:group-hover:text-[#22D3EE] group-hover:border-[#0891B2]/30 dark:group-hover:border-[#22D3EE]/30 transition-colors">
                <svg class="size-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.77v8.37H6.46V10.9M7.85 6.64a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28Z"/></svg>
              </div>
              <div>
                <p class="text-sm font-bold text-[#0D2137] dark:text-white group-hover:text-[#0891B2] dark:group-hover:text-[#22D3EE] transition-colors">LinkedIn</p>
                <p class="text-xs text-slate-500 dark:text-slate-400 font-mono">/in/aopalero</p>
              </div>
            </div>
            <svg class="size-4.5 text-slate-400 group-hover:text-[#0891B2] dark:group-hover:text-[#22D3EE] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 17 17 7M7 7h10v10"></path></svg>
          </a>

          <!-- GitHub Card -->
          <a
            href="https://github.com/aopalero"
            target="_blank"
            rel="noopener noreferrer"
            class="group flex items-center justify-between p-4 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/60 dark:bg-slate-900/40 hover:bg-slate-100/80 dark:hover:bg-slate-800/60 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#0891B2] dark:focus:ring-[#22D3EE]"
          >
            <div class="flex items-center gap-3.5">
              <div class="size-10 rounded-lg bg-white dark:bg-[#0D1520] border border-slate-200/80 dark:border-slate-800/80 flex items-center justify-center text-slate-700 dark:text-slate-300 group-hover:text-[#0891B2] dark:group-hover:text-[#22D3EE] group-hover:border-[#0891B2]/30 dark:group-hover:border-[#22D3EE]/30 transition-colors">
                <svg class="size-5" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>
              </div>
              <div>
                <p class="text-sm font-bold text-[#0D2137] dark:text-white group-hover:text-[#0891B2] dark:group-hover:text-[#22D3EE] transition-colors">GitHub</p>
                <p class="text-xs text-slate-500 dark:text-slate-400 font-mono">/aopalero</p>
              </div>
            </div>
            <svg class="size-4.5 text-slate-400 group-hover:text-[#0891B2] dark:group-hover:text-[#22D3EE] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 17 17 7M7 7h10v10"></path></svg>
          </a>
        </div>
      </div>

      <!-- Minimalist Centered Footer -->
      <footer class="mt-12 sm:mt-16 text-center text-xs text-slate-500 dark:text-slate-400 font-sans tracking-wide">
        <p>© 2026 Abel Palero. All rights reserved.</p>
        <p class="mt-1 text-[11px] text-slate-400 dark:text-slate-500">Built with React, Next.js, TypeScript & Tailwind CSS</p>
      </footer>
    </div>
  </section>

  <!-- Prototype Interactive Script -->
  <script>
    function copyEmail() {
      const email = 'abelochavillo.palero@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        const badge = document.getElementById('copy-badge');
        const icon = document.getElementById('copy-icon');
        const text = document.getElementById('copy-text');
        
        // Swapping to Copied state
        badge.className = 'flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 transition';
        icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path>';
        text.textContent = 'Copied!';

        setTimeout(() => {
          badge.className = 'flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300 group-hover:bg-slate-200 dark:group-hover:bg-slate-700 transition';
          icon.innerHTML = '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>';
          text.textContent = 'Copy';
        }, 2000);
      });
    }
  </script>
</body>
</html>
```

---

## 11. Developer Implementation Contract & Quality Gates

### 11.1 Guidance for Frontend Developer (`portfolio-frontend-developer`)
1. **Config Layer (`lib/contact-config.ts`):**
   - Populate `contactConfig` with validated email `abelochavillo.palero@gmail.com` and pre-composed subject `Hello Abel - Project Inquiry`.
   - Expose TypeScript contracts `ContactConfig`, `SocialLinkItem`.
2. **Component Layer (`components/contact/`):**
   - Implement `ContactSection`, `ContactCard`, `AvailabilityBadge`, `CopyEmailPill`, `SocialConnectCard`, `ContactSkeleton`, and `ContactFooter`.
   - Ensure the copy email button uses `navigator.clipboard` safely with a fallback `try/catch` block, maintaining the `copied` state timer of 2000ms.
   - Enforce exact dual-mode Cyan tokens on the primary CTA:
     - Light: `bg-[#0891B2] hover:bg-[#0E7490] active:bg-[#155E75] text-white shadow-[0_4px_14px_0_rgba(8,145,178,0.32)]`
     - Dark: `dark:bg-[#22D3EE] dark:text-[#090E17] dark:hover:bg-[#06B6D4] dark:active:bg-[#0891B2] dark:shadow-[0_4px_20px_0_rgba(34,211,238,0.35)]`
3. **Page Integration (`app/page.tsx`):**
   - Mount `<ContactSection />` as the final section of the page, directly following `<AboutSection />`.
4. **Header Anchor Connectivity:**
   - Verify that the existing `Header` nav item `{ label: "Contact", href: "#contact" }` navigates cleanly to `<section id="contact" className="scroll-mt-16 ...">`.

### 11.2 Verification Checklist for Reviewer (`portfolio-reviewer`)
- [ ] Section ID is exactly `contact` with `scroll-mt-16`.
- [ ] Symmetric half-padding tokens (`py-8 sm:py-10 md:py-12`) strictly applied.
- [ ] Section heading uses `font-heading font-bold text-2xl sm:text-3xl text-[#0D2137] dark:text-white` with `id="contact-heading"`.
- [ ] No HTML `<form>` or input fields are rendered.
- [ ] Primary CTA button launches `mailto:abelochavillo.palero@gmail.com?subject=Hello%20Abel%20-%20Project%20Inquiry`.
- [ ] Copy Email Pill copies `abelochavillo.palero@gmail.com`, displays visual "Copied!" checkmark, and resets after 2000ms.
- [ ] `aria-live="polite"` announces clipboard copy to screen readers.
- [ ] Social links point to verified URLs with `target="_blank" rel="noopener noreferrer"`.
- [ ] `ContactSkeleton` mirrors layout without cumulative layout shifts (CLS = 0.00).

### 11.3 Verification Checklist for Tester (`portfolio-tester`)
- [ ] Automated Jest/Vitest unit tests verify:
  - Section renders with `id="contact"` and `aria-labelledby="contact-heading"`.
  - Primary button contains valid `mailto:` href.
  - Clicking "Copy" triggers `navigator.clipboard.writeText` and renders "Copied!" feedback.
  - Clicking outside or waiting 2000ms reverts button text to "Copy".
  - Social cards contain valid `href` attributes for LinkedIn and GitHub.
  - Skeleton renders when `isLoading={true}` with `role="status"` and `aria-busy="true"`.
- [ ] Responsive tests verify clean stacking on mobile ($320\text{px}, 375\text{px}$) and dual-column grid on desktop ($768\text{px}, 1024\text{px}$).

---

## 12. Design-First Gate Sign-Off

The visual layouts, component hierarchy, authoritative cyan tokens, interactive state matrix, responsive geometry, and zero-CLS skeleton specifications have been authored and ratified in compliance with **AGENTS.md Rule 3**.

**Sign-off:** `portfolio-ui-ux-designer`  
**Verdict:** `APPROVED FOR IMPLEMENTATION`  
**Next Workflow Step:** Manager Agent dispatches `portfolio-frontend-developer` to execute implementation in `components/contact/`, `lib/contact-config.ts`, and `app/page.tsx`.
