# UI/UX Design Specification: Featured Projects Editorial Showcase

**Author:** UI/UX Designer Agent (`portfolio-ui-ux-designer`)  
**Status:** Approved for Implementation (`Design-First Gate: PASSED`)  
**Date:** 2026-11-30  
**Revision:** 1.0 (Editorial Showcase Redesign)  
**Target Feature:** `FeaturedProjectsSection`, `ProjectCard`, `TechPill` (`variant="editorial"`), `ProjectsSkeleton`  
**Reference Adaptation:** Editorial dark-canvas 3-column tall showcase (`media_1795997433496_aa31f74d.jpg`)

---

## 1. Executive Summary & Design Invariants

This specification adapts the dark editorial showcase layout to the **Featured Projects** section so it flows seamlessly beneath `HeroSection` without light/dark surface seams, while preserving all existing portfolio data (`lib/projects-config.ts`) and modal interactions (`CaseStudyDialog`).

### Core Invariants
1. **Unbroken Obsidian Continuity:** The section renders on a deep matte obsidian canvas (`#0A0A0C`) in **both light and dark site themes**, matching the dark editorial language of `HeroSection` and eliminating abrupt background transitions.
2. **Exact Horizontal Axis Lock:** The inner container uses `max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 xl:px-20`, aligning the flush-left header and card edges directly with `HeroSection`.
3. **Editorial 3-Card Symmetry with Spotlight-Dimming:** Selecting a category in the bottom 4-dot legend spotlights matching project card(s) and dims non-matching cards (`opacity-35`) rather than collapsing the 3-column grid into an asymmetrical single card.
4. **WCAG AA Contrast Over Artwork:** Because project previews include light-toned SVGs (`nexus-analytics.svg`, `docuscribe-ai.svg`), every card uses a solid dark base (`#111116`), a protective dark gradient scrim (`#0C0C10`), and a solid dark top-left category pill (`#0C0C10/85`) to guarantee `>= 4.5:1` contrast with zero glassmorphism (`backdrop-blur`).
5. **Zero Content Mutation:** Existing project titles, categories, descriptions, tech stacks (capped at 4 pills on cards), GitHub/Live URLs, and `CaseStudyDialog` behavior remain intact.

---

## 2. Color, Surface & Typography Token Architecture

### Surface & Border Tokens

| Token / Utility | Value | Usage |
| :--- | :--- | :--- |
| Section Canvas | `#0A0A0C` | Full-bleed `section#projects` background (`bg-[#0A0A0C]`) |
| Section Top Hairline | `rgba(255, 255, 255, 0.08)` | Subtle separation from `HeroSection` (`border-t border-white/[0.08]`) |
| Card Base Surface | `#111116` | Solid dark card background (`bg-[#111116]`) |
| Card Media Backdrop | `#16161D` | Artwork container fallback behind `next/image` |
| Protective Scrim Base | `#0C0C10` | Lower-card scrim terminus guaranteeing WCAG AA/AAA text legibility |
| Card Border (Default) | `rgba(255, 255, 255, 0.10)` | `border-white/10` |
| Card Border (Hover) | `rgba(255, 255, 255, 0.24)` | `hover:border-white/24` |
| Divider / Footer Rule | `rgba(255, 255, 255, 0.10)` | Action bar top border (`border-t border-white/10`) |
| Tech Pill (`editorial`) | `bg-white/[0.06]` / `border-white/15` | Compact dark-editorial stack tag (`text-white/80`) |

### Typography & Ink Tokens

| Element | Font Token | Spec / Tailwind Classes | Color & Contrast (on `#0A0A0C` / `#0C0C10`) |
| :--- | :--- | :--- | :--- |
| Section Index Badge (`01`) | `--font-mono` (`JetBrains Mono`) | `text-xs font-mono tabular-nums tracking-[0.12em] px-3.5 py-1 rounded-full border border-white/30` | `text-white/75` (~11.8:1) |
| Section Display Headline | `--font-display` (`Anton`) | `text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.95] tracking-[-0.01em] uppercase` | `#FFFFFF` (19.6:1) |
| Section Subtitle | `--font-sans` (`Inter`) | `text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl` | `text-white/80` (~13.2:1) |
| Card Category Label | `--font-mono` (`JetBrains Mono`) | `text-[11px] font-mono font-medium uppercase tracking-[0.1em]` | `text-white/90` (~16.0:1) |
| Card Project Title | `--font-heading` (`Plus Jakarta Sans`) | `text-xl sm:text-[22px] font-heading font-bold tracking-tight leading-snug` | `#FFFFFF` (19.3:1) |
| Card Description | `--font-sans` (`Inter`) | `text-sm leading-relaxed line-clamp-2` | `text-white/75` (~11.5:1) |
| Card Action (`Case Study`) | `--font-mono` (`JetBrains Mono`) | `text-xs font-mono font-semibold uppercase tracking-[0.08em]` | `#FFFFFF` default / `#0A0A0C` on `#D8F832` hover |
| Legend Filter Item | `--font-mono` (`JetBrains Mono`) | `text-xs font-mono uppercase tracking-[0.12em]` | `text-white/60` inactive (~7.9:1) / `#FFFFFF` active (19.6:1) |

### Category Accent Tokens (4-Dot Legend & Card Category Dots)

| Legend Label | Category String (`Project.category`) | Hex Color | Usage |
| :--- | :--- | :--- | :--- |
| `ALL` | `null` (All Projects) | `#D8F832` | Default legend dot, focus rings, primary CTA hover fill |
| `FULL-STACK & AI` | `"Full-Stack & Generative AI"` | `#7DD3FC` | OmniFlow AI dot & active spotlight border (`border-[#7DD3FC]/60`) |
| `DATA SYSTEMS` | `"Data Systems & Cloud"` | `#8B5CF6` | NexusAnalytics dot & active spotlight border (`border-[#8B5CF6]/60`) |
| `DOCUMENT AI` | `"Document AI & ML"` | `#4F46E5` | DocuScribe AI dot & active spotlight border (`border-[#4F46E5]/60`) |

---

## 3. Component Hierarchy & Structural Wireframe

```text
FeaturedProjectsSection (section#projects — w-full bg-[#0A0A0C] border-t border-white/[0.08] py-16 sm:py-20 lg:py-24 xl:py-28)
└── Container (max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 xl:px-20)
    ├── Zone A: Flush-Left Editorial Header Stack (flex flex-col items-start text-left mb-10 sm:mb-12 lg:mb-14)
    │   ├── Section Badge: "01" (tabular-nums, border border-white/30 rounded-full px-3.5 py-1 text-xs font-mono text-white/75)
    │   ├── Display Headline (h2#projects-heading): "FEATURED PROJECTS" (font-display Anton, clamp(2.5rem,6vw,4.75rem))
    │   └── Subtitle (p): "Selected engineering work focused on speed and clarity." (font-sans text-white/80)
    │
    ├── Zone B: 3-Column Editorial Card Grid (grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5)
    │   └── ProjectCard × 3 (article — relative group flex flex-col justify-between rounded-2xl overflow-hidden bg-[#111116] border min-h-[460px] sm:min-h-[500px] lg:min-h-[540px])
    │       ├── Background Artwork Layer (absolute inset-x-0 top-0 h-[58%] bg-[#16161D] overflow-hidden)
    │       │   └── next/image (fill, object-cover object-top, group-hover:scale-[1.03]) OR Error Fallback Surface
    │       ├── Protective Gradient Scrims (pointer-events-none absolute inset-0)
    │       │   ├── Lower Scrim: bg-gradient-to-t from-[#0C0C10] via-[#0C0C10]/90 via-48% to-[#0C0C10]/25
    │       │   └── Top Vignette: bg-gradient-to-b from-[#0C0C10]/65 via-transparent to-transparent (h-24)
    │       └── Foreground Content Layer (relative z-10 flex flex-col flex-1 justify-between p-5 sm:p-6)
    │           ├── Top-Left Category Pill (inline-flex items-center gap-2 self-start rounded-full bg-[#0C0C10]/85 border border-white/12 px-2.5 py-1)
    │           │   ├── Category Dot (size-2 rounded-full, category accent hex)
    │           │   └── Category Label (text-[11px] font-mono uppercase tracking-[0.1em] text-white/90)
    │           └── Bottom Content Zone (mt-auto pt-36 sm:pt-44 lg:pt-48 flex flex-col)
    │               ├── Title (h3 — text-xl sm:text-[22px] font-heading font-bold text-white)
    │               ├── Short Description (p — mt-2 text-sm text-white/75 line-clamp-2)
    │               ├── Tech Stack Row (mt-4 flex flex-wrap gap-1.5 — max 4 × TechPill variant="editorial")
    │               └── Action Bar (mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-2)
    │                   ├── Case Study Trigger (button — FileText icon + "Case Study" -> opens CaseStudyDialog)
    │                   └── External Quick Links (flex items-center gap-1 — GitHub & Live Preview 36×36px icon anchors)
    │
    └── Zone C: Bottom Centered 4-Dot Legend / Interactive Category Filter Row
        ├── Button Group (role="group" aria-label="Filter featured projects by category")
        │   ├── [● #D8F832] ALL
        │   ├── [● #7DD3FC] FULL-STACK & AI
        │   ├── [● #8B5CF6] DATA SYSTEMS
        │   └── [● #4F46E5] DOCUMENT AI
        └── SR-Only Live Region (aria-live="polite" announcing active filter/spotlight status)
```

---

## 4. Interactive Legend Filter Behavior (Spotlight-Dimming UX)

### Rationale: Spotlight-Dimming over Destructive Filtering
With 3 curated featured projects (one per category), removing non-matching cards from the DOM collapses the 3-column architectural row into a single left-aligned card, creating empty horizontal space and layout shift. **Spotlight-Dimming** preserves the 3-card gallery symmetry while providing crisp visual filtering:

| Selected Filter | Matching Card(s) | Non-Matching Cards |
| :--- | :--- | :--- |
| **`ALL` (Default)** | `opacity-100`, `border-white/10` | N/A (all 3 cards active) |
| **Specific Category** | `opacity-100`, category-colored border highlight (`border-[#7DD3FC]/60`, `border-[#8B5CF6]/60`, or `border-[#4F46E5]/60`), `data-spotlight="active"` | `opacity-35`, `border-white/10`, `hover:opacity-75 focus-within:opacity-100` (remains keyboard & pointer accessible), `data-spotlight="dimmed"` |

### Toggle Mechanics & Accessibility
- Clicking an inactive category activates spotlighting for that category.
- Clicking the already-active category toggles back to `ALL` (or clicking `ALL` resets immediately).
- Each legend item is a native `<button type="button" aria-pressed={isActive}>` with a `border` reserved in both active (`border-white/20 bg-white/[0.08]`) and inactive (`border-transparent`) states to guarantee zero width/height shift on toggle.
- An `sr-only` `aria-live="polite"` status node announces the selection change (e.g., `"Showing all 3 featured projects"` or `"Highlighting 1 project in Full-Stack & Generative AI"`).

---

## 5. 5-Tier Responsive Layout Matrix

| Breakpoint Tier | Viewport Range | Container & Spacing | Header Scale | Card Grid & Height | Legend Filter Row |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Mobile** | `< 640px` | `px-5 py-16` | Badge `01` (`text-xs`), Headline `clamp(2.5rem, 6vw, 4.75rem)` (~40px), Subtitle `text-sm` | `grid-cols-1 gap-4`, card `min-h-[460px]`, padding `p-5` | `mt-10 flex-wrap justify-center gap-x-5 gap-y-2.5` (wraps cleanly into 2 balanced rows) |
| **Tablet** | `640px – 767px` (`sm:`) | `px-5 py-20` | Headline ~44–48px, Subtitle `text-base` | `grid-cols-1 gap-5`, card `min-h-[500px]`, padding `p-6` | `mt-10 flex-wrap justify-center gap-x-6 gap-y-3` (single or 2-row centered) |
| **Laptop** | `768px – 1023px` (`md:`) | `px-10 py-20` | Headline ~52–60px, Subtitle `text-base` | `grid-cols-3 gap-4`, card `min-h-[500px]`, padding `p-5` | `mt-10 flex-wrap justify-center gap-x-7 gap-y-3` (single centered row) |
| **Desktop** | `1024px – 1279px` (`lg:`) | `px-14 py-24` | Headline ~64–72px, Subtitle `text-lg` | `grid-cols-3 gap-5`, card `min-h-[540px]`, padding `p-6` | `mt-12 flex-wrap justify-center gap-x-8 gap-y-3` (single centered row) |
| **Large** | `>= 1280px` (`xl:`) | `max-w-[1440px] mx-auto px-20 py-28` | Headline `4.75rem` (76px), Subtitle `text-lg` | `grid-cols-3 gap-5`, card `min-h-[540px]`, padding `p-6` | `mt-12 flex-wrap justify-center gap-x-8 gap-y-3` (single centered row) |

---

## 6. Component State Specifications (All 7 Mandatory States)

| State | Visual & Interaction Specification |
| :--- | :--- |
| **1. Normal (Default)** | Full-bleed `#0A0A0C` canvas; flush-left `01` pill, `FEATURED PROJECTS` Anton display headline, and crisp subtitle; 3 equal-height `#111116` editorial cards (`border-white/10`) with upper artwork preview, protective `#0C0C10` gradient scrim, top-left category pill, bottom title/description/4 `editorial` tech pills/action bar; bottom centered 4-dot legend with `ALL` (`#D8F832`) active. |
| **2. Hover** | • **Card:** Border shifts smoothly (`200ms ease-out`) from `border-white/10` to `border-white/24`; artwork scales subtly `group-hover:scale-[1.03]` (`300ms ease-out`, disabled under `prefers-reduced-motion`). Dimmed cards recover to `opacity-75` on hover.<br>• **`Case Study` Button:** Transitions to `bg-[#D8F832] border-[#D8F832] text-[#0A0A0C]`.<br>• **GitHub / Live Preview Icons:** Transition from `text-white/70` to `text-white bg-white/10`.<br>• **Legend Item:** Inactive label brightens from `text-white/60` to `text-white/90`; dot shifts from `opacity-75` to `opacity-100`. |
| **3. Active (Pressed)** | • **`Case Study` Button:** `active:scale-[0.98]` with `#D8F832` fill at `90%` opacity.<br>• **External Icon Links:** `active:scale-95 bg-white/15`.<br>• **Legend Item (`aria-pressed="true"`):** Solid subtle dark pill `bg-white/[0.08] border-white/20 text-white` with full-opacity category dot. |
| **4. Focus-Visible** | Every interactive control (`Case Study` button, GitHub/Live Preview anchors, 4 legend filter buttons) renders a high-contrast `2px solid #D8F832` focus ring (`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8F832] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0C10]` or `ring-offset-[#0A0A0C]` on legend), meeting WCAG 2.1 AA (`> 14:1` contrast). Dimmed cards with focused descendants immediately restore to `focus-within:opacity-100`. |
| **5. Loading / Skeleton** | `ProjectsSkeleton` mirrors the exact 3-column dark editorial geometry (`grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5`) with zero CLS: 3 tall `#111116` cards (`min-h-[460px] sm:min-h-[500px] lg:min-h-[540px]`, `border-white/10`), top-left category pill bar (`h-6 w-32 bg-white/10`), lower title (`h-6 w-2/3`), 2 description lines (`h-3.5 w-full`, `h-3.5 w-4/5`), 4 compact pill bars (`h-5 w-16`), footer button + 2 circular icon bars, plus a centered 4-item legend skeleton row beneath (`mt-10 lg:mt-12`). Pulse animation uses `motion-safe:animate-pulse`. |
| **6. Empty** | When `projects.length === 0`, renders a centered obsidian empty state container (`max-w-md mx-auto rounded-2xl border border-dashed border-white/15 bg-[#111116] py-16 px-6 text-center`) with crisp `#FFFFFF` heading (`"No projects currently published"`) and `text-white/65` body copy. The bottom 4-dot legend is omitted when no projects exist. |
| **7. Error (Artwork Load Failure)** | If a project's `image.src` fails to load (`onError`), `ProjectCard` replaces the `<Image>` inside the upper `h-[58%]` frame with a clean architectural fallback surface (`bg-[#16161D]` with a subtle `1px` category-colored accent hairline and centered monospace initials/title code in `text-white/40`) — zero broken-image icons, zero layout shift, and zero disruption to card text or `CaseStudyDialog`. |

---

## 7. Frontend Implementation Notes

- **`components/projects/featured-projects-section.tsx`:** Convert to `"use client"` (or wrap the interactive grid + legend in a small client wrapper while keeping the section shell clean) to manage `activeCategory: string | null` state (`null` = `ALL`).
- **`components/projects/tech-pill.tsx`:** Add optional `variant?: "default" | "editorial"` prop (defaulting to `"default"` so `CaseStudyDialog` and existing usages remain unchanged).
- **`components/projects/project-card.tsx`:** Accept optional `spotlightState?: "default" | "active" | "dimmed"` and `accentColor?: string` props. Preserve `CaseStudyDialog` trigger and `lucide-react` icons (`FileText`, `ExternalLink`, and `GitHubIcon` SVG).
- **`components/projects/projects-skeleton.tsx`:** Update to match the dark editorial `#111116` tall cards and bottom 4-dot legend skeleton.
- **Motion Safety:** All hover transforms and skeleton pulses must respect `prefers-reduced-motion: reduce` (already reinforced globally in `app/globals.css`).

---

## 8. Anti-Slop Audit Checklist

- [x] **Zero Generic AI Gradients / Neon Glows:** No purple/cyan neon outer glows, no rainbow gradient text, no glowing box-shadows. Only a functional dark scrim (`#0C0C10`) for WCAG AA text legibility over artwork.
- [x] **Zero Glassmorphism / Backdrop Blur:** Zero `backdrop-blur-*` utilities anywhere in the section, cards, pills, or legend. All overlays use solid/opaque dark fills (`#111116`, `#0C0C10/85`).
- [x] **Zero Emojis:** Pure `lucide-react` icons and geometric 8px/10px category dots only.
- [x] **Zero Filler Marketing Copy:** Preserves concise, technical engineering copy from `lib/projects-config.ts`.
- [x] **Zero Nested Card Clutter:** Flat editorial card architecture — no cards inside cards, no redundant badges or floating stat boxes.
- [x] **Mandatory `tabular-nums`:** Applied to the `01` section index badge (and preserved on `CaseStudyDialog` metrics).
- [x] **5-Tier Responsive & 7-State Completeness:** All 5 breakpoints and all 7 UI states fully specified with zero CLS.

**Anti-Slop Audit: PASSED**
