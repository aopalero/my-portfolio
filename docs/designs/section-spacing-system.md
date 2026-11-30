# UI/UX Design Specification: Unified Section Spacing System & Natural Flow Geometry

**Author:** `portfolio-ui-ux-designer`  
**Status:** Approved for Implementation (Design-First Gate)  
**Date:** 2026-11-11  
**Target Feature:** Global Layout & Spacing Harmonization across all Portfolio Sections  
**Associated Subagents:** `portfolio-frontend-developer`, `portfolio-reviewer`, `portfolio-tester`  
**Target File Outputs for Dev:**  
- `components/hero/hero-section.tsx` (Natural document flow transition & spacing tokens)  
- `components/projects/featured-projects-section.tsx` (Half-padding contract standardization)  
- `components/skills/skills-section.tsx` (Half-padding contract standardization)  
- `docs/designs/section-spacing-system.md` (Authoritative Design System Reference)  

---

## 1. Executive Summary & Design Rationale

### 1.1 The Problem: Fragmented Rhythm & Forced Viewport Centering
Across the initial iterations of the portfolio, sections were developed with localized, ad-hoc vertical paddings:
1. **Hero Viewport Locking:** The Hero section utilized `min-h-[calc(100dvh-3.5rem)] md:h-[calc(100dvh-3.5rem)]` with `flex items-center justify-center`. On typical desktop screens (1080p or 1440p), dynamic centering created an unpredictable vertical void (180px–320px+) between the bottom of the Hero content and the top of the Projects section. Conversely, on short display heights (laptops at 768px or mobile landscape), content risked being vertically squished against the sticky navigation header.
2. **Asymmetric Section Paddings:** 
   - `FeaturedProjectsSection` carried `pt-16 sm:pt-20 md:pt-24 pb-8 sm:pb-10 md:pb-12` (96px top / 48px bottom on desktop).
   - `SkillsSection` carried `pt-8 sm:pt-10 md:pt-12 pb-16 sm:pb-20 md:pb-24` (48px top / 96px bottom on desktop).
3. **Erratic Anchor Scroll Landings:** Because top paddings varied between 96px (`FeaturedProjects`) and 48px (`Skills`), clicking navigation anchor links (`#projects` vs `#skills`) landed the user at radically different vertical distances below the fixed 56px sticky header, creating a jarring, disorienting visual stutter.

### 1.2 The Solution: The Symmetric Half-Padding Contract & Natural Flow
This specification formalizes the **Unified Section Spacing System**, governed by three mathematical principles:
1. **The Symmetric Half-Padding Contract:** Every standard section contributes exactly half of the inter-section breathing room via symmetric vertical padding:
   - Token scale: `py-8 sm:py-10 md:py-12` (32px mobile / 40px tablet / 48px desktop).
   - The combined inter-section gap between **any two adjacent sections** is mathematically identical across the entire page:
     - **Desktop (≥768px):** `48px + 48px = 96px`
     - **Tablet (640px–767px):** `40px + 40px = 80px`
     - **Mobile (<640px):** `32px + 32px = 64px`
2. **Hero Natural Document Flow:** Remove forced `100dvh` viewport constraints. The Hero enters the natural document flow with calibrated top breathing room below the sticky header (`pt-10 sm:pt-12 md:pt-14`), while its bottom adheres to the standard half-padding token (`pb-8 sm:pb-10 md:pb-12`). This guarantees the Hero-to-Projects gap is **identically 96px on desktop (80px tablet / 64px mobile)**.
3. **Anchor Scroll Landing Parity:** Pairing `scroll-mt-16` (64px offset) with the uniform section top padding (`pt-8 sm:pt-10 md:pt-12`) guarantees that clicking **any** anchor link (`#projects`, `#skills`, `#about`, `#contact`) positions every section heading at the exact same vertical coordinate below the sticky header.

---

## 2. Universal Spacing Token Scale

### 2.1 The Token Definition Matrix

| Breakpoint Range | Screen Width | Half-Padding Token (Per Edge) | Inter-Section Gap (2 Adjacent Sections) | Heading-to-Header Landing Offset |
|---|---|---|---|---|
| **Mobile** | `< 640px` | `py-8` (`32px`) | **64px** (`32px + 32px`) | **40px** (`8px buffer + 32px padding`) |
| **Tablet** | `640px – 767px` | `sm:py-10` (`40px`) | **80px** (`40px + 40px`) | **48px** (`8px buffer + 40px padding`) |
| **Desktop / Laptop** | `≥ 768px` | `md:py-12` (`48px`) | **96px** (`48px + 48px`) | **56px** (`8px buffer + 48px padding`) |
| **Ultra-Wide** | `≥ 1440px` | `md:py-12` (`48px` max container) | **96px** (`48px + 48px`) | **56px** (`8px buffer + 48px padding`) |

### 2.2 Mathematical Inter-Section Cadence Diagram

```
========================================================================================================
                                     FULL PAGE CADENCE OVERVIEW
========================================================================================================
[ FIXED STICKY HEADER: h-14 = 56px | max-w-[800px] | backdrop-blur-md ]
--------------------------------------------------------------------------------------------------------
  Hero Top Entry Padding: pt-10 sm:pt-12 md:pt-14 (40px mobile / 48px tablet / 56px desktop)
========================================================================================================
[ SECTION 1: HERO SECTION ]
  Inner Content: Avatar + Two-Column Showcase (Profile info + Project preview)
  Bottom Half-Padding: pb-8 sm:pb-10 md:pb-12 (32px mobile / 40px tablet / 48px desktop)
--------------------------------------------------------------------------------------------------------
  ▲ 48px desktop (Hero bottom)
  ▼ 48px desktop (Projects top)
  >>> TOTAL HERO-TO-PROJECTS GAP = 96px Desktop / 80px Tablet / 64px Mobile <<<
--------------------------------------------------------------------------------------------------------
[ SECTION 2: FEATURED PROJECTS (id="projects", scroll-mt-16) ]
  Top Half-Padding: pt-8 sm:pt-10 md:pt-12 (32px mobile / 40px tablet / 48px desktop)
  Heading: "Featured Projects" (mb-6 sm:mb-8)
  Inner Content: 3 Showcase Project Cards (grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5)
  Bottom Half-Padding: pb-8 sm:pb-10 md:pb-12 (32px mobile / 40px tablet / 48px desktop)
--------------------------------------------------------------------------------------------------------
  ▲ 48px desktop (Projects bottom)
  ▼ 48px desktop (Skills top)
  >>> TOTAL PROJECTS-TO-SKILLS GAP = 96px Desktop / 80px Tablet / 64px Mobile <<<
--------------------------------------------------------------------------------------------------------
[ SECTION 3: SKILLS SECTION (id="skills", scroll-mt-16) ]
  Top Half-Padding: pt-8 sm:pt-10 md:pt-12 (32px mobile / 40px tablet / 48px desktop)
  Heading: "Skills" (mb-6 sm:mb-8)
  Inner Content: 2x2 Domain Category Grid (grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5)
  Bottom Half-Padding: pb-8 sm:pb-10 md:pb-12 (32px mobile / 40px tablet / 48px desktop)
--------------------------------------------------------------------------------------------------------
  ▲ 48px desktop (Skills bottom)
  ▼ 48px desktop (Subsequent section top)
  >>> TOTAL SKILLS-TO-NEXT GAP = 96px Desktop / 80px Tablet / 64px Mobile <<<
--------------------------------------------------------------------------------------------------------
[ SECTION 4+: FUTURE SECTIONS (About / Contact / Footer) ]
  Symmetric Contract preserved indefinitely across all modular additions.
========================================================================================================
```

---

## 3. Hero Section Geometry & Natural Flow Transition

### 3.1 Defect Elimination: Removing Forced Viewport Height
The Hero section previously enforced full-viewport centering:
```tsx
// ❌ PREVIOUS FORCED VIEWPORT CENTERING (PRONE TO OVERFLOW & DRIFT)
className="min-h-[calc(100dvh-3.5rem)] md:h-[calc(100dvh-3.5rem)] w-full flex items-center justify-center ..."
```
**Why this failed:**
- On laptops with 1366x768 or 1440x900 displays, 100dvh minus 3.5rem header left only ~650px–780px. After avatar, two columns of text, pills, and the interactive preview frame, content pushed against top/bottom boundaries or required unexpected internal scrolling.
- On large displays (1440p or 4K), 100dvh stretched the empty space above and below the Hero content, pushing the "Featured Projects" section far below the viewport fold and disconnecting the user from the content flow.
- The gap between the Hero CTAs and the "Featured Projects" heading fluctuated dynamically with browser window resizing, violating design system consistency.

### 3.2 The Natural Flow Specification
The Hero section transitions to **natural document flow** without height locking:
```tsx
// ✅ STANDARDIZED NATURAL DOCUMENT FLOW
className="w-full pt-10 sm:pt-12 md:pt-14 pb-8 sm:pb-10 md:pb-12 px-4 sm:px-6 bg-[#F8F9FA] dark:bg-[#090E17] transition-colors duration-200"
```

#### Padding Breakdown:
1. **Top Padding (`pt-10 sm:pt-12 md:pt-14`):**
   - Mobile: `40px` (`pt-10`)
   - Tablet: `48px` (`sm:pt-12`)
   - Desktop: `56px` (`md:pt-14`)
   - *Design Note:* Desktop `56px` top padding matches the exact `56px` height (`h-14`) of the sticky header. This creates a visually satisfying 1:1 balance between header altitude and hero breathing room.
2. **Bottom Padding (`pb-8 sm:pb-10 md:pb-12`):**
   - Mobile: `32px` (`pb-8`)
   - Tablet: `40px` (`sm:pb-10`)
   - Desktop: `48px` (`md:pb-12`)
   - Strictly conforms to the Half-Padding Contract.

#### Container Tag Standardization:
- The internal Hero wrapper previously used `<main className="w-full max-w-[800px] transition-all duration-300">`.
- To establish a uniform component hierarchy across all sections and eliminate nested semantic landmark confusion, the Hero inner container standardizes to:
  ```tsx
  <div className="w-full max-w-[800px] mx-auto">
  ```

---

## 4. Anchor Scroll Clearance & Viewport Landing Parity

### 4.1 Sticky Header Collision Physics
The global header is fixed to the top viewport edge:
- **Header Height:** `56px` (`h-14` / `3.5rem`)
- **Header Positioning:** `sticky top-0 z-50`

When an in-page anchor link (e.g. `<a href="#projects">`) is triggered:
- Without `scroll-mt`, the browser aligns the top of `<section id="projects">` with viewport `Y = 0px`. The top 56px of the section is rendered underneath the translucent blurred header.
- With `scroll-mt-16` (`64px`), the browser positions the top of the section at viewport `Y = 64px`.
- This leaves an immediate intentional **8px negative-space buffer** (`64px - 56px = 8px`) between the bottom edge of the sticky header and the top edge of the section's background padding box.

### 4.2 Pixel-Perfect Vertical Landing Parity Formula
Because every standard section heading sits immediately beneath the section's top padding, the perceived distance from the bottom edge of the sticky header to the baseline of the section heading is calculated as:

$$\text{Visual Offset to Heading} = (\text{scroll-mt} - \text{Header Height}) + \text{Section Top Padding}$$

$$\text{Visual Offset to Heading} = (64\text{px} - 56\text{px}) + \text{Padding Top} = 8\text{px} + \text{Padding Top}$$

#### Resulting Landing Coordinates:
- **Mobile (<640px):** $8\text{px} + 32\text{px} = \mathbf{40px}$ below header
- **Tablet (640px–767px):** $8\text{px} + 40\text{px} = \mathbf{48px}$ below header
- **Desktop (≥768px):** $8\text{px} + 48\text{px} = \mathbf{56px}$ below header

```
========================================================================================================
                               ANCHOR SCROLL LANDING VISUAL PROOF
========================================================================================================
Viewport Top (Y = 0)
+------------------------------------------------------------------------------------------------------+
| [ HEADER NAVBAR: h-14 = 56px ]  (Abel Palero | Projects | Skills | About | Contact | Theme Toggle)   |
+------------------------------------------------------------------------------------------------------+  <-- Y = 56px
  |  8px Negative-Space Buffer (scroll-mt-16 = 64px offset minus 56px header)
+------------------------------------------------------------------------------------------------------+  <-- Y = 64px
  |
  |  pt-8 / sm:pt-10 / md:pt-12 (32px mobile / 40px tablet / 48px desktop)
  |
  +----------------------------------------------------------------------------------------------------+
  |  SECTION HEADING: "Featured Projects" or "Skills" or "About" or "Contact"                          |
  |  text-2xl sm:text-3xl font-bold text-[#0D2137] dark:text-white                                     |
  +----------------------------------------------------------------------------------------------------+
  |
  |  mb-6 sm:mb-8 (24px mobile / 32px tablet & desktop)
  |
  +----------------------------------------------------------------------------------------------------+
  |  [ SECTION CONTENT GRID / CARDS ]                                                                 |
  +----------------------------------------------------------------------------------------------------+
```

**Key Benefit:** Whether the user clicks "Projects" or "Skills" in the navigation bar, the section title snaps to the **exact same vertical pixel distance** (56px desktop / 48px tablet / 40px mobile) below the header. The layout feels rock-solid, cohesive, and intentional.

---

## 5. Section Container Standard & Global Centered Section Title Standard

### 5.1 The Standard Container & Global Centered Title Contract
To maintain an unyielding reading column down the portfolio, all sections must implement the standard outer and inner container contracts. In addition, all section headings across `Featured Projects`, `Skills`, and `About` (and future sections) are standardized to **`text-center mb-6 sm:mb-8`** (replacing the previous `text-left` standard):

```tsx
// Outer Section Element
<section
  id="<section-id>"
  className={cn(
    "scroll-mt-16 w-full py-8 sm:py-10 md:py-12 px-4 sm:px-6 bg-[#F8F9FA] dark:bg-[#090E17] transition-colors duration-200",
    className
  )}
  aria-labelledby="<section-heading-id>"
>
  {/* Inner Unified 800px Column */}
  <div className="w-full max-w-[800px] mx-auto">
    {/* Global Centered Section Header */}
    <div className="text-center mb-6 sm:mb-8">
      <h2
        id="<section-heading-id>"
        className="text-2xl sm:text-3xl font-bold text-[#0D2137] dark:text-white tracking-tight leading-tight"
      >
        {title}
      </h2>
      {description && (
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xl mx-auto">
          {description}
        </p>
      )}
    </div>

    {/* Section Body */}
    ...
  </div>
</section>
```

#### Optical & Architectural Rationale for Centered Section Titles:
1. **Symmetrical Balance with Centered Content:** Both the 3-column project showcase, the organically centered static capsule cloud (Skills), and the centered narrative card (About) achieve peak aesthetic equilibrium when anchored by a centered title.
2. **Uniform Cross-Section Cadence:** Whether arriving via scroll or navigation anchor jump, each section presents an identical visual entry point along the document centerline.

### 5.2 Header-to-Content Spacing Standard
The internal gap separating the section title from the first row of cards or content is standardized across all sections:
- **Mobile (<640px):** `mb-6` (`24px`)
- **Tablet / Desktop (≥640px):** `sm:mb-8` (`32px`)

This provides ample breathing room without detaching the title from the content it introduces.

---

## 6. Section-by-Section Specification & Migration Map

### 6.1 Hero Section (`components/hero/hero-section.tsx`)

#### Migration Diff Specification:
```diff
  <section
    className={cn(
-     "min-h-[calc(100dvh-3.5rem)] md:h-[calc(100dvh-3.5rem)] w-full flex items-center justify-center bg-[#F8F9FA] dark:bg-[#090E17] px-4 sm:px-6 py-6 sm:py-8 md:py-0 select-auto transition-colors duration-200",
+     "w-full pt-10 sm:pt-12 md:pt-14 pb-8 sm:pb-10 md:pb-12 px-4 sm:px-6 bg-[#F8F9FA] dark:bg-[#090E17] select-auto transition-colors duration-200",
      className
    )}
    aria-label="Profile Hero Section"
  >
-   <main className="w-full max-w-[800px] transition-all duration-300">
+   <div className="w-full max-w-[800px] mx-auto transition-all duration-300">
      {/* Hero Avatar & Showcase Grid */}
      ...
-   </main>
+   </div>
  </section>
```

#### Skeleton Loader Synchronization:
The skeleton fallback in `HeroSectionSkeleton` must mirror the exact outer geometry:
```diff
  <section
    className={cn(
-     "min-h-[calc(100dvh-3.5rem)] md:h-[calc(100dvh-3.5rem)] w-full flex items-center justify-center bg-[#F8F9FA] dark:bg-[#090E17] px-4 sm:px-6 py-6 sm:py-8 md:py-0 transition-colors duration-200",
+     "w-full pt-10 sm:pt-12 md:pt-14 pb-8 sm:pb-10 md:pb-12 px-4 sm:px-6 bg-[#F8F9FA] dark:bg-[#090E17] transition-colors duration-200",
      className
    )}
    aria-label="Loading Profile Hero Section"
  >
-   <div className="w-full max-w-[800px]">
+   <div className="w-full max-w-[800px] mx-auto">
```

---

### 6.2 Featured Projects Section (`components/projects/featured-projects-section.tsx`)

#### Migration Diff Specification:
```diff
  <section
    id="projects"
    className={cn(
-     "scroll-mt-16 w-full pt-16 sm:pt-20 md:pt-24 pb-8 sm:pb-10 md:pb-12 px-4 sm:px-6 bg-[#F8F9FA] dark:bg-[#090E17] transition-colors duration-200",
+     "scroll-mt-16 w-full py-8 sm:py-10 md:py-12 px-4 sm:px-6 bg-[#F8F9FA] dark:bg-[#090E17] transition-colors duration-200",
      className
    )}
    aria-labelledby="featured-projects-heading"
  >
```

- **Top Padding:** Transitions from `pt-16 sm:pt-20 md:pt-24` (64px/80px/96px) to `pt-8 sm:pt-10 md:pt-12` (32px/40px/48px).
- **Bottom Padding:** Maintained as `pb-8 sm:pb-10 md:pb-12` (32px/40px/48px).
- **Result:** Together with Hero's bottom padding (`48px`), total gap is `48px + 48px = 96px` (80px tablet / 64px mobile).

---

### 6.3 Skills Section (`components/skills/skills-section.tsx`)

#### Migration Diff Specification:
```diff
  <section
    id="skills"
    className={cn(
-     "scroll-mt-16 w-full pt-8 sm:pt-10 md:pt-12 pb-16 sm:pb-20 md:pb-24 px-4 sm:px-6 bg-[#F8F9FA] dark:bg-[#090E17] transition-colors duration-200",
+     "scroll-mt-16 w-full py-8 sm:py-10 md:py-12 px-4 sm:px-6 bg-[#F8F9FA] dark:bg-[#090E17] transition-colors duration-200",
      className
    )}
    aria-labelledby="skills-heading"
  >
```

- **Top Padding:** Maintained as `pt-8 sm:pt-10 md:pt-12` (32px/40px/48px).
- **Bottom Padding:** Transitions from legacy `pb-16 sm:pb-20 md:pb-24` (64px/80px/96px) to symmetric `pb-8 sm:pb-10 md:pb-12` (32px/40px/48px).
- **Result:** The Skills section now strictly honors the Half-Padding Contract. When About or Contact is appended, the inter-section gap remains automatically locked at 96px without manual rebalancing.

---

### 6.4 Future Sections Contract (`#about`, `#contact`, etc.)

Any upcoming section added to the portfolio must adopt the identical outer signature and Global Centered Section Title Standard:
```tsx
<section
  id="about" // or "contact"
  className={cn(
    "scroll-mt-16 w-full py-8 sm:py-10 md:py-12 px-4 sm:px-6 bg-[#F8F9FA] dark:bg-[#090E17] transition-colors duration-200",
    className
  )}
  aria-labelledby="about-heading"
>
  <div className="w-full max-w-[800px] mx-auto">
    <div className="text-center mb-6 sm:mb-8">
      <h2 id="about-heading" className="text-2xl sm:text-3xl font-bold text-[#0D2137] dark:text-white tracking-tight leading-tight">
        About Me
      </h2>
    </div>
    ...
  </div>
</section>
```

---

## 7. State Coverage & Behavioral Specifications

To adhere to the Design System Guidelines, spacing and alignment must remain bulletproof across all component states:

### 7.1 Normal State
- Default static render with content fully loaded.
- Container centered via `mx-auto` inside `max-w-[800px]`.
- Section title centered via `<div className="text-center mb-6 sm:mb-8">`.
- Symmetric padding creates a continuous canvas feel across `#F8F9FA` (light) and `#090E17` (dark).

### 7.2 Hover & Interactive State
- Card hover elevations (`hover:-translate-y-1` or `hover:-translate-y-1.5`) apply exclusively via hardware-accelerated CSS `transform`.
- Card transformations must **never alter the parent container's layout height or margins**, preventing layout shifts (CLS = 0) or jitter in adjacent sections.

### 7.3 Active & Focus States
- Keyboard navigation (`Tab`, `Shift+Tab`) focuses interactive links and buttons.
- Focus rings use `focus-visible:ring-2 focus-visible:ring-[#169B9B] focus-visible:ring-offset-2`.
- Focus outlines must be contained within card boundaries or padded section limits so they are never clipped by `overflow-hidden` containers.

### 7.4 Loading Skeleton State
- Skeletons (`HeroSectionSkeleton`, `ProjectsSkeleton`, `SkillsSkeleton`, `AboutSkeleton`) must render with **identical outer section paddings and inner container widths** (`py-8 sm:py-10 md:py-12 px-4 sm:px-6 w-full max-w-[800px] mx-auto`).
- **Heading Pulse Placeholder Centering (Zero CLS):** Skeleton loaders (`ProjectsSkeleton`, `SkillsSkeleton`, `AboutSkeleton`) must also use `text-center mb-6 sm:mb-8` and `mx-auto` on the heading pulse placeholder:
  ```tsx
  <div className="text-center mb-6 sm:mb-8">
    <div className="h-8 sm:h-9 w-32 sm:w-44 bg-slate-200 dark:bg-slate-800 rounded-md animate-pulse mx-auto" />
  </div>
  ```
- Prevents Cumulative Layout Shift (CLS = 0.00) when real data or profile configurations hydrate on client render.

### 7.5 Empty State
- When `projects.length === 0` or `categories.length === 0`:
  - The empty state card (`border-dashed border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-[#0D1520]/60`) is rendered inside the standard container.
  - Section vertical padding remains strictly `py-8 sm:py-10 md:py-12`.
  - Empty state internal padding is `py-16 px-4 max-w-md mx-auto`.

### 7.6 Error State
- If a section fails to load remote configuration or throws an error caught by an Error Boundary:
  - The fallback card must reside within the standard `<div className="w-full max-w-[800px] mx-auto">` wrapper.
  - Vertical section margins and paddings remain invariant.

---

## 8. Theme Harmony & Accessibility (WCAG 2.1 AA)

| Theme Element | Light Mode (`default`) | Dark Mode (`.dark`) | WCAG 2.1 AA Compliance |
|---|---|---|---|
| **Canvas Background** | `#F8F9FA` | `#090E17` | Base canvas tone across all sections |
| **Sticky Header Surface** | `#F8F9FA`/85 (`backdrop-blur-md`) | `#0D1520`/85 (`backdrop-blur-md`) | Seamless frosted glass blending |
| **Section Heading** | `#0D2137` (Deep Navy) | `#FFFFFF` (Pure White) | Contrast > 10:1 (Passes AAA) |
| **Subtitles / Meta** | `text-slate-500` / `text-slate-600` | `text-slate-400` / `text-slate-300` | Contrast > 4.5:1 (Passes AA) |
| **Section Divider** | None needed (continuous canvas) | None needed (continuous canvas) | Seamless tonal flow between sections |
| **Reduced Motion** | `@media (prefers-reduced-motion)` disables smooth scroll offsets | Transitions disabled | Compliant |

---

## 9. Comprehensive Acceptance Criteria & Verification Plan

### 9.1 Developer Implementation Checklist (`portfolio-frontend-developer`)
- [ ] **Hero Section Updated:**
  - [ ] Replace `min-h-[calc(100dvh-3.5rem)] md:h-[calc(100dvh-3.5rem)] flex items-center justify-center ... py-6 sm:py-8 md:py-0` with `pt-10 sm:pt-12 md:pt-14 pb-8 sm:pb-10 md:pb-12`.
  - [ ] Replace inner `<main>` with `<div className="w-full max-w-[800px] mx-auto transition-all duration-300">`.
  - [ ] Mirror geometry in `HeroSectionSkeleton`.
- [ ] **Featured Projects Section Updated:**
  - [ ] Replace `pt-16 sm:pt-20 md:pt-24 pb-8 sm:pb-10 md:pb-12` with `py-8 sm:py-10 md:py-12`.
  - [ ] Ensure `scroll-mt-16` remains intact on `<section id="projects">`.
  - [ ] Apply **Global Centered Section Title Standard**: `<div className="text-center mb-6 sm:mb-8"><h2 id="featured-projects-heading" ...>`.
- [ ] **Skills Section Updated:**
  - [ ] Replace `pt-8 sm:pt-10 md:pt-12 pb-16 sm:pb-20 md:pb-24` with `py-8 sm:py-10 md:py-12`.
  - [ ] Ensure `scroll-mt-16` remains intact on `<section id="skills">`.
  - [ ] Apply **Global Centered Section Title Standard**: `<div className="text-center mb-6 sm:mb-8"><h2 id="skills-heading" ...>`.
- [ ] **About Section Updated:**
  - [ ] Ensure outer section adheres to `scroll-mt-16 w-full py-8 sm:py-10 md:py-12 px-4 sm:px-6` within `max-w-[800px] mx-auto`.
  - [ ] Apply **Global Centered Section Title Standard**: `<div className="text-center mb-6 sm:mb-8"><h2 id="about-heading" ...>`.
- [ ] **Skeleton Loader Heading Centering (Zero CLS):**
  - [ ] Synchronize `ProjectsSkeleton`, `SkillsSkeleton`, and `AboutSkeleton` heading placeholders to `text-center mb-6 sm:mb-8` with `mx-auto` on the pulse block for CLS = 0.00.

### 9.2 Reviewer Verification Checklist (`portfolio-reviewer`)
- [ ] **Mathematical Parity Verification:**
  - [ ] Hero bottom (`48px`) + Projects top (`48px`) = `96px` (Desktop).
  - [ ] Projects bottom (`48px`) + Skills top (`48px`) = `96px` (Desktop).
  - [ ] Hero bottom (`40px`) + Projects top (`40px`) = `80px` (Tablet).
  - [ ] Projects bottom (`40px`) + Skills top (`40px`) = `80px` (Tablet).
  - [ ] Hero bottom (`32px`) + Projects top (`32px`) = `64px` (Mobile).
  - [ ] Projects bottom (`32px`) + Skills top (`32px`) = `64px` (Mobile).
- [ ] **Global Centered Section Title Standard:**
  - [ ] All section headings across `Featured Projects`, `Skills`, and `About` are wrapped in `<div className="text-center mb-6 sm:mb-8">`.
  - [ ] Skeleton loaders (`ProjectsSkeleton`, `SkillsSkeleton`, `AboutSkeleton`) match with `text-center mb-6 sm:mb-8` and `mx-auto` pulse bar.
- [ ] **Container Discipline:**
  - [ ] Header, Hero, Projects, and Skills all use `w-full max-w-[800px] mx-auto px-4 sm:px-6`.
  - [ ] No section container steps out or exceeds 800px maximum width.
- [ ] **Sticky Header Non-Collision:**
  - [ ] Anchor scroll clicks land with an identical 56px desktop offset below the header.
  - [ ] No section title is obscured or clipped by the fixed 56px header.

### 9.3 Tester Automation Checklist (`portfolio-tester`)
- [ ] **Unit / Snapshot Tests:**
  - [ ] Update any snapshot tests expecting `md:h-[calc(100dvh-3.5rem)]` or `pt-24` / `pb-24`.
- [ ] **E2E / Layout Regression Tests:**
  - [ ] Verify `getBoundingClientRect()` of section titles when anchored: `#projects` and `#skills` headings must land at the identical vertical pixel distance relative to viewport top.
  - [ ] Measure distance between last card of Hero showcase and `#projects` heading: must equal 96px desktop.
  - [ ] Measure distance between last card of Projects and `#skills` heading: must equal 96px desktop.
  - [ ] Run Lighthouse / Core Web Vitals check: CLS must remain 0.00.

---

## 10. Design Sign-Off & Delivery

This specification is complete and verified. It officially clears the **Design-First Gate** for the Unified Section Spacing System, empowering `portfolio-frontend-developer` to execute code modifications with zero ambiguity.
