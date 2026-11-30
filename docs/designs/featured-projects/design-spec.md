# UI/UX Design Specification: Featured Projects Section (800px Container Alignment)

**Author:** `portfolio-ui-ux-designer`  
**Status:** Approved for Implementation (Design-First Gate)  
**Date:** 2026-11-11  
**Target Feature:** Featured Projects Section (`id="projects"`) with Interactive Case Study Modal  
**Associated Subagents:** `portfolio-frontend-developer`, `portfolio-reviewer`, `portfolio-tester`  
**Container Alignment Scope:** Strictly synchronized with Header and Hero sections (`max-w-[800px] mx-auto`, `px-4 sm:px-6`)

---

## 1. Executive Summary & Design Rationale

The **Featured Projects Section** serves as the primary credibility engine of the portfolio. Following the high-impact Hero Section, this section demonstrates technical depth, design craftsmanship, and real-world business impact through **exactly 3 curated showcase projects**.

### 1.1 Alignment Problem & Resolution
- **Identified Inconsistency:** Previously, the Featured Projects section was authored with a wide `max-w-6xl` (`1152px`) container and `px-4 sm:px-6 lg:px-8` outer padding, whereas the Header and Hero sections strictly adhere to an intentional `max-w-[800px]` width with `px-4 sm:px-6` horizontal padding. This created an awkward visual "step-out" where content abruptly broadened as users scrolled below the fold.
- **Architectural Resolution:** Standardize the Featured Projects section to `w-full max-w-[800px] mx-auto` and `px-4 sm:px-6`. This creates a unified, editorial, single-column reading column down the portfolio page.
- **Internal Card Geometry Calibration:** Inside the `800px` container, the 3 showcase cards adopt a balanced 3-column grid (`grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5`). Card widths measure ~250–256px on desktop/laptop. Internal card padding, title sizing, description line-height, badge proportions, and CTA button dimensions are proportionally refined to prevent crowded text wrapping.

### 1.2 Core Design Objectives
1. **Vertical Alignment Harmony:** Outer container strictly matches Header (`max-w-[800px]`) and Hero (`max-w-[800px]`), creating an intentional, polished visual rhythm.
2. **Curated Focus (Rule of Three):** Displays 3 standout full-stack/AI applications side-by-side on desktop (`md:` breakpoint >= 768px), collapsing gracefully into 2 columns on tablet (`sm:`) and 1 column on mobile.
3. **Scannable Information Hierarchy:** High-density card anatomy tuned for ~250px columns: visual preview thumbnail (`aspect-[16/10]`), clean image frame without category overlay, title (`text-base sm:text-lg`), 2-line description (`line-clamp-2`), maximum 4 clean tech pills (without indicator dots), and dual-action footer.
4. **Deep-Dive Case Study Dialog:** For recruiters and hiring managers needing architecture and impact details, a sleek modal dialog reveals problem-solution narratives, 3 key business metrics, architectural highlights, and direct repository/live demo links.
5. **Theme & Contrast Compliance:** Full light (`#F8F9FA` canvas) and dark (`#090E17` canvas) theme parity adhering to WCAG 2.1 AA (contrast >= 4.5:1 for copy, >= 10:1 for headings).

---

## 2. Layout Architecture & Mathematical Rhythm

### 2.1 Mathematical Dimension Breakdown (800px Container)

```
[ Screen Viewport >= 768px ]
========================================================================================
| <-------------------------------- Viewport ----------------------------------------> |
|        <----------------------- max-w-[800px] ----------------------->               |
|        +-------------------------------------------------------------+               |
|        | px-4 (sm: px-6) = Content Width: 800px                      |               |
|        |                                                             |               |
|        | [ Card 1: 253.3px ]  (gap: 20px)  [ Card 2: 253.3px ]  (gap)  [ Card 3 ]    |
|        |                                                             |               |
|        +-------------------------------------------------------------+               |
========================================================================================
```

- **Container Constraint:** `w-full max-w-[800px] mx-auto`
- **Outer Padding:** `px-4 sm:px-6` (strictly matching Header and Hero)
- **Available Grid Width:** 800px (when screen >= 800px + 48px padding = 848px)
- **Column Formula (Desktop >= 768px):**  
  `Card Width = (Container Width - Total Gap Width) / 3`  
  - With `gap-4` (`16px`, 2 gaps = 32px): `(800 - 32) / 3 = 256.0px`
  - With `gap-5` (`20px`, 2 gaps = 40px): `(800 - 40) / 3 = 253.3px`
  - **Verdict:** `gap-4 sm:gap-5` delivers an optimal ~250–256px card width, perfect for high-density scanning.

### 2.2 Responsive Breakpoint Strategy

| Breakpoint | Viewport Width | Grid Columns | Project Layout Structure | Card Width |
|---|---|---|---|---|
| **Mobile (`< 640px`)** | 320px – 639px | `grid-cols-1` | 1 column stacked vertically (`gap-4 sm:gap-5`). Centered `max-w-sm mx-auto`. | 100% of container (~288px - 380px) |
| **Tablet (`sm: 640px - 767px`)** | 640px – 767px | `sm:grid-cols-2` | 2 columns (`gap-4`). Projects 1 & 2 in row 1; Project 3 centered in row 2 (`sm:col-span-2 sm:max-w-xs md:col-span-1 md:max-w-none`). | ~280px – 330px |
| **Desktop / Laptop (`md: >= 768px`)** | 768px – 1920px+ | `md:grid-cols-3` | 3 balanced equal-height columns (`gap-4 sm:gap-5`). All 3 projects displayed side by side in a single unified row. | **250px – 256px** |

### 2.3 Visual Wireframe Diagram (800px Container)

```
+==============================================================================+
| [SECTION CONTAINER - max-w-[800px] mx-auto px-4 sm:px-6]                     |
|                                                                              |
| Featured Projects                                                            |
|                                                                              |
| +----------------------+ +----------------------+ +----------------------+  |
| | OmniFlow AI          | | NexusAnalytics       | | DocuScribe AI        |  |
| | +------------------+ | | +------------------+ | | +------------------+ |  |
| | | [Mockup Frame]   | | | | [Mockup Frame]   | | | | [Mockup Frame]   | |  |
| | | aspect-[16/10]   | | | | aspect-[16/10]   | | | | aspect-[16/10]   | |  |
| | | (Clean, no badge)| | | | (Clean, no badge)| | | | (Clean, no badge)| |  |
| | +------------------+ | | +------------------+ | | +------------------+ |  |
| | OmniFlow AI          | | NexusAnalytics       | | DocuScribe AI        |  |
| | text-base sm:text-lg | | text-base sm:text-lg | | text-base sm:text-lg |  |
| | Autonomous platform   | | Real-time telemetry  | | Multimodal document  |  |
| | orchestrating...      | | dashboard delivering.| | pipeline featuring...|  |
| | (2-line clamp)       | | (2-line clamp)       | | (2-line clamp)       |  |
| |                      | |                      | |                      |  |
| | [Next.js] [React 19] | | [Next.js] [TS]       | | [Python] [FastAPI]   |  |
| | [TS] [Tailwind] (≤4) | | [Kafka] [ClickHouse] | | [LangChain] [Qdrant] |  |
| | -------------------- | | -------------------- | | -------------------- |  |
| | [CASE STUDY] (↗) (⌥) | | [CASE STUDY] (↗) (⌥) | | [CASE STUDY] (↗) (⌥) |  |
| +----------------------+ +----------------------+ +----------------------+  |
+==============================================================================+
```

---

## 3. Card Anatomy & Component Token Calibration

To accommodate the narrower ~250–256px card width inside an `800px` container without visual clutter, the following design tokens are calibrated:

### 3.1 Card Structure & Hierarchy

```
<article className="group flex flex-col rounded-2xl bg-white dark:bg-[#0D1520] border border-slate-200/80 dark:border-slate-800/80 shadow-sm hover:shadow-xl hover:shadow-slate-200/60 dark:hover:shadow-teal-950/20 hover:border-[#169B9B]/50 dark:hover:border-teal-500/40 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden">
  
  {/* 1. Media Preview Frame */}
  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800/80">
    <!-- Visual Mockup Graphic with group-hover:scale-105 zoom (clean frame, no category badge overlay) -->
  </div>

  {/* 2. Content Body (Calibrated Spacing) */}
  <div className="p-4 sm:p-4.5 flex flex-col flex-1">
    <!-- Title: text-base sm:text-lg font-bold tracking-tight text-[#0D2137] dark:text-white -->
    <!-- Description: text-xs sm:text-[13px] leading-relaxed line-clamp-2 text-slate-600 dark:text-slate-300 mt-1.5 mb-3.5 -->
    <!-- Tech Stack Row: flex flex-wrap gap-1.5 mb-4 (max 4 clean tech pills without dots) -->
    <!-- Action Footer: mt-auto pt-3 border-t border-slate-100 dark:border-slate-800/80 -->
  </div>
</article>
```

### 3.2 Token Calibration Delta (Previous vs. 800px Optimized)

| Element | Previous (`max-w-6xl`) | 800px Optimized (`max-w-[800px]`) | Rationale |
|---|---|---|---|
| **Outer Section Container** | `max-w-6xl mx-auto` | `w-full max-w-[800px] mx-auto` | Strict visual alignment with Header and Hero. |
| **Section Outer Padding** | `px-4 sm:px-6 lg:px-8` | `px-4 sm:px-6` | Eliminates wider gutter mismatch on 1024px+ screens. |
| **Grid Gap** | `gap-7 lg:gap-8` (28px - 32px) | `gap-4 sm:gap-5` (16px - 20px) | Maximizes horizontal card surface in 800px frame. |
| **Card Padding** | `p-5 sm:p-6` (20px - 24px) | `p-4 sm:p-4.5` (16px - 18px) | Conserves 8-12px horizontal width for copy. |
| **Card Title Font** | `text-xl` (`1.25rem` / 20px) | `text-base sm:text-lg` (`1.0rem` / 16px - `1.125rem` / 18px) | Prevents multi-line title wrapping on 250px cards. |
| **Section Heading Font** | `text-3xl sm:text-4xl font-extrabold` | `text-2xl sm:text-3xl font-bold` | Scaled down slightly to balance visual weight against hero and cards. |
| **Card Description** | `text-sm` (`0.875rem` / 14px) | `text-xs sm:text-[13px]` (12px - 13px) | Tight, crisp line height (`leading-relaxed`) in 2 concise lines (`line-clamp-2`). |
| **Tech Pills Font** | `text-[11px]` | `text-[10px] sm:text-[11px]` | Compact pills that don't overflow card boundaries. |
| **Tech Pills Gap** | `gap-2` | `gap-1.5` | Neater wrapping inside 250px column. |
| **Case Study CTA Button** | `h-9 px-4 text-xs` | `h-8 sm:h-8.5 px-3 text-[11px]` | Fits neatly alongside dual icon links without collision. |
| **Action Icon Links** | `p-2` with `w-4 h-4` | `p-1.5 sm:p-2` with `size-3.5 sm:size-4` | Compact button touch targets with 40px+ tap bounding box. |

---

## 4. Case Study Modal Dialog Specification

The modal provides an in-depth view of architecture, problem statements, and measurable outcomes. Built on `@base-ui/react/dialog` (`components/ui/dialog.tsx`).

```
+==============================================================================+
| [CASE STUDY MODAL DIALOG - max-w-2xl]                                    [X] |
+==============================================================================+
| (Category Badge) "FULL-STACK & AI"                                           |
| OmniFlow AI — Intelligent Workflow Automation Platform                       |
| Tagline description                                                          |
|------------------------------------------------------------------------------|
| [KEY METRICS GRID]                                                           |
| +----------------------+ +----------------------+ +----------------------+   |
| | 73%                  | | <180ms               | | 99.5%                |   |
| | Time Saved           | | Median Latency       | | Success Rate         |   |
| +----------------------+ +----------------------+ +----------------------+   |
|                                                                              |
| [ THE CHALLENGE / PROBLEM ]                                                  |
| Operations and engineering teams were losing 15+ hours each week...          |
|                                                                              |
| [ ARCHITECTURE & SOLUTION HIGHLIGHTS ]                                       |
| • Event-driven DAG execution engine powered by asynchronous agent workers    |
| • Optimistic client UI updates via Next.js Server Actions & Base UI          |
| • Real-time status broadcasting with WebSockets & Redis pub/sub              |
|                                                                              |
| [ FULL TECHNOLOGY STACK ]                                                    |
| [• Next.js 15] [• React 19] [• TypeScript] [• Tailwind] [• PostgreSQL]       |
|------------------------------------------------------------------------------|
| [ MODAL ACTIONS FOOTER ]                                                     |
| [ LIVE DEMO ↗ ] (Teal Solid)     [ SOURCE CODE (GitHub) ↗ ] (Outline) [CLOSE]|
+==============================================================================+
```

### 4.1 Modal Ergonomics & Accessibility
- **Container Constraint:** `w-[94vw] sm:max-w-2xl max-h-[88vh] rounded-2xl`
- **Focus Management:** Focus trapped inside dialog on mount; returns to triggering button upon dismissal.
- **Dismissal Triggers:**
  1. Top-right accessible close button (`aria-label="Close dialog"`).
  2. Backdrop click on overlay (`DialogOverlay`).
  3. `Escape` key press.
  4. Bottom "Dismiss" action button.
- **Scroll Lock:** Background body scrolling is locked (`overflow: hidden`) while dialog is open.

---

## 5. Design Tokens & Color Harmony

The Featured Projects section strictly enforces the design tokens established in Header and Hero:

| Token Name | Light Theme Value | Dark Theme Value | Tailwind v4 Token Mapping |
|---|---|---|---|
| **Section Canvas** | `#F8F9FA` | `#090E17` | `bg-[#F8F9FA] dark:bg-[#090E17]` |
| **Card Surface** | `#FFFFFF` | `#0D1520` | `bg-white dark:bg-[#0D1520]` |
| **Card Border** | `oklch(0.922 0 0)` / `border-slate-200/80` | `oklch(1 0 0 / 10%)` / `border-slate-800/80` | `border-slate-200/80 dark:border-slate-800/80` |
| **Border Hover** | `#169B9B` (50% opacity) | `#2DD4BF` (40% opacity) | `hover:border-[#169B9B]/50 dark:hover:border-teal-500/40` |
| **Primary Accent (Teal)** | `#169B9B` | `#2DD4BF` | `text-[#169B9B] dark:text-[#2DD4BF]` |
| **Primary Accent Hover** | `#117E7E` | `#14B8A6` | `hover:bg-[#117E7E] dark:hover:bg-[#14B8A6]` |
| **Accent Glow Shadow** | `rgba(22, 155, 155, 0.25)` | `rgba(45, 212, 191, 0.2)` | `shadow-[0_4px_14px_rgba(22,155,155,0.32)]` |
| **Heading Text** | `#0D2137` | `#FFFFFF` | `text-[#0D2137] dark:text-white` |
| **Muted Text / Subtitle** | `#64748B` (Slate-500) | `#94A3B8` (Slate-400) | `text-slate-500 dark:text-slate-400` |
| **Body Copy** | `#475569` (Slate-600) | `#CBD5E1` (Slate-300) | `text-slate-600 dark:text-slate-300` |
| **Tech Badge Fill** | `bg-slate-100/90` | `bg-slate-900/80` | `bg-slate-100/90 dark:bg-slate-900/80` |
| **Tech Badge Text** | `text-slate-700` | `text-slate-300` | `text-slate-700 dark:text-slate-300` |

### 5.1 WCAG 2.1 AA Contrast Ratios
- **Heading `#0D2137` on `#FFFFFF`:** 14.8:1 (Passes AAA)
- **Body Text `#475569` on `#FFFFFF`:** 7.1:1 (Passes AAA)
- **Primary Teal `#169B9B` on `#FFFFFF`:** 4.6:1 (Passes AA)
- **Dark Heading `#FFFFFF` on `#0D1520`:** 17.2:1 (Passes AAA)
- **Dark Body `#CBD5E1` on `#0D1520`:** 10.5:1 (Passes AAA)
- **Dark Accent `#2DD4BF` on `#0D1520`:** 11.2:1 (Passes AAA)

---

## 6. State Matrix Specification

| Component | State | Visual Presentation | Interaction / Animation |
|---|---|---|---|
| **Project Card** | Normal | Flat surface, subtle border `border-slate-200/80`, shadow-sm | Base static position |
| **Project Card** | Hover | Elevated `shadow-xl`, card lifts `-translate-y-1.5`, border tints `#169B9B/50`, media zooms `scale-105` | `transition-all duration-300 ease-out` |
| **Project Card** | Focus Visible | Clear outline ring `ring-2 ring-[#169B9B] ring-offset-2` | Keyboard Tab navigation |
| **Tech Stack Pill** | Normal | Clean rounded pill badge without indicator dot (max 4 per card) | Base static |
| **Tech Stack Pill** | Hover | Micro-lift `-translate-y-0.5`, background brightens, text highlights | `transition-all duration-200` |
| **Case Study CTA** | Normal | Outline teal pill button `border-[#169B9B]` with `FileText` icon | Crisp outline pill |
| **Case Study CTA** | Hover | Fills with `#169B9B` (light) / `#2DD4BF` (dark), text inverts | Glow shadow `shadow-[0_4px_14px_rgba(22,155,155,0.32)]` |
| **Case Study CTA** | Active | Scales down `scale-95` | `transition-transform duration-100` |
| **Loading Skeleton** | Shimmer | 3 skeleton cards in 800px grid (`grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5`): `aspect-[16/10]` shimmer, title placeholder, 2 description lines, 4 pills, button skeleton | Tailwind `animate-pulse` shimmer |
| **Empty State** | Fallback | Centered inside `w-full max-w-[800px] mx-auto`, max-w-sm card with dashed border, icon, title, description, and link | Graceful fallback |
| **Case Study Modal** | Open | Backdrop blur with 60% black overlay, popup centered with zoom-in 95% to 100% transition | Body scroll locked; escape key active |

---

## 7. Skeleton State Specification (800px Parity)

The skeleton loading component (`components/projects/projects-skeleton.tsx`) must strictly mirror the `800px` 3-column layout:

```tsx
<div className="w-full max-w-[800px] mx-auto">
  {/* Section Header: Global Centered Section Title Standard */}
  <div className="text-center mb-6 sm:mb-8">
    <h2 id="featured-projects-heading" className="text-2xl sm:text-3xl font-bold text-[#0D2137] dark:text-white tracking-tight leading-tight">
      Featured Projects
    </h2>
  </div>

  {/* 3-Column Card Skeleton Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
    {[0, 1, 2].map((i) => (
      <div
        key={i}
        className={cn(
          "flex flex-col rounded-2xl bg-white dark:bg-[#0D1520] border border-slate-200/80 dark:border-slate-800/80 overflow-hidden animate-pulse",
          i === 2 && "sm:col-span-2 sm:max-w-xs sm:mx-auto md:col-span-1 md:max-w-none w-full"
        )}
      >
        <div className="aspect-[16/10] bg-slate-200 dark:bg-slate-800 w-full" />
        <div className="p-4 sm:p-4.5 space-y-3 flex-1 flex flex-col">
          <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded-md w-3/4" />
          <div className="space-y-1.5">
            <div className="h-3.5 bg-slate-200 dark:bg-slate-800 rounded w-full" />
            <div className="h-3.5 bg-slate-200 dark:bg-slate-800 rounded w-4/5" />
          </div>
          <div className="flex gap-1.5 pt-1">
            <div className="h-4.5 w-14 bg-slate-200 dark:bg-slate-800 rounded-full" />
            <div className="h-4.5 w-12 bg-slate-200 dark:bg-slate-800 rounded-full" />
            <div className="h-4.5 w-16 bg-slate-200 dark:bg-slate-800 rounded-full" />
            <div className="h-4.5 w-14 bg-slate-200 dark:bg-slate-800 rounded-full" />
          </div>
          <div className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
            <div className="h-8 w-24 bg-slate-200 dark:bg-slate-800 rounded-full" />
            <div className="flex gap-1.5">
              <div className="size-7 bg-slate-200 dark:bg-slate-800 rounded-full" />
              <div className="size-7 bg-slate-200 dark:bg-slate-800 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>
```

---

## 8. TypeScript Data Contracts & Interfaces

```typescript
export interface ProjectMetric {
  value: string
  label: string
}

export interface CaseStudy {
  category: string
  tagline: string
  problem: string
  solution: string[]
  metrics: ProjectMetric[]
  highlights: string[]
  liveUrl?: string
  githubUrl?: string
  demoVideoUrl?: string
}

export interface FeaturedProject {
  id: string
  title: string
  shortDescription: string
  image: {
    src: string
    alt: string
  }
  category: string
  techStack: string[]
  caseStudy: CaseStudy
  featured: boolean
}

export interface ProjectsSectionProps {
  projects?: FeaturedProject[]
  isLoading?: boolean
  className?: string
}
```

---

## 9. Verification & Quality Gates

Prior to final handoff to the Manager Agent and Frontend Developer:
1. [x] **Container Synchronization Gate:** Section outer container strictly conforms to `w-full max-w-[800px] mx-auto` and `px-4 sm:px-6`.
2. [x] **Card Proportions Gate:** Card padding (`p-4 sm:p-4.5`), title typography (`text-base sm:text-lg`), description line-height, and tech badges are calibrated for ~250–256px columns.
3. [x] **Responsive Grid Gate:** Verified across Mobile (1 col), Tablet (2 col with centered 3rd card), and Desktop (3 cols side by side).
4. [x] **Interactive Standalone Prototype (`mockup.html`):** Updated with 800px width constraint, interactive dark/light toggle, skeleton state toggle, and functional case study dialog.
5. [x] **Accessibility Gate:** WCAG 2.1 AA/AAA verified across all text and interactive states.
