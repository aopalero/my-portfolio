# UI/UX Design Specification: About Section Editorial Redesign (Inverted 2-Column Layout & Portrait Integration)

**Author:** `portfolio-ui-ux-designer`  
**Status:** Approved for Implementation (Design-First Gate)  
**Date:** 2026-11-11  
**Target Feature:** About Section (`id="about"`)  
**Target Container:** `w-full max-w-[800px] mx-auto` with `px-4 sm:px-6` padding  
**Visual Reference:** High-end editorial profile layout ([`media_1794405004219_3a01c272.jpg`](file:///C:/Users/Abel/.gemini/antigravity/brain/7831f8f5-6b68-4fcb-acee-e9492dc55b8e/.user_uploaded/media_1794405004219_3a01c272.jpg))  
**Global Layout Spec Reference:** [`docs/designs/section-spacing-system.md`](file:///c:/aopalero/my-portfolio/docs/designs/section-spacing-system.md)  
**Associated Subagents:** `portfolio-frontend-developer`, `portfolio-reviewer`, `portfolio-tester`  
**Target File Outputs for Dev:**  
- `lib/about-config.ts` (Data models, bio paragraphs, portrait configuration, backward-compatibility aliases)  
- `components/about/about-section.tsx` (Main section wrapper with loaded, skeleton, and empty states)  
- `components/about/about-card.tsx` (Inverted 2-column editorial card with portrait on LEFT and narrative prose on RIGHT)  
- `components/about/about-portrait.tsx` (Dedicated portrait component: transparent cutout PNG, no vignette, natural `rounded-2xl` crop, fallback monogram)  
- `components/about/about-skeleton.tsx` (Zero-CLS inverted 2-column animated skeleton)  
- `components/about/index.ts` (Clean export barrel)  
- `public/images/about-portrait.png` (1024x1024 transparent cutout PNG portrait asset)  

---

## 1. Executive Summary & Design Rationale

### 1.1 The Inverted Editorial Redesign
The About section follows an editorial layout inspired by high-end designer and founder portfolios. This specification formalizes the **inverted column layout**, placing the portrait photo of Abel on the **LEFT** and the narrative bio prose on the **RIGHT**, paired with high-contrast typography tokens and a clean 1024x1024 transparent cutout PNG.

Key structural and visual pillars:
1. **Inverted Asymmetric 2-Column Grid (5:7 Ratio):** 
   - **LEFT Column (5 columns / ~42%):** Dedicated portrait photo of Abel (`sm:col-span-5 sm:order-1`), establishing immediate visual identity and human warmth.
   - **RIGHT Column (7 columns / ~58%):** Narrative bio prose (`sm:col-span-7 sm:order-2`), delivering clear, scannable personal messaging alongside the visual anchor.
2. **Mobile-First Responsive Hierarchy:**
   - On mobile screens (`< 640px`), the portrait renders on top (`order-1`, centered `max-w-[220px] mx-auto`), followed immediately by the narrative bio prose (`order-2`).
   - On tablet/desktop screens (`sm:` $\ge 640\text{px}$), the portrait anchors the left column (`sm:order-1 sm:col-span-5 flex justify-center sm:justify-start`), while the narrative prose flows on the right (`sm:order-2 sm:col-span-7`).
3. **Image Asset & Clean Presentation:**
   - **Asset:** 1024x1024 transparent cutout PNG (`/images/about-portrait.png`).
   - **Elimination of Dark Vignette:** The previously applied bottom dark gradient overlay (`bg-gradient-to-t from-black/20`) is completely removed.
   - **Transparent Background & Natural Crop:** The container uses `bg-transparent` with a natural `rounded-2xl` overflow crop, allowing the portrait to blend organically into the card surface without artificial bounding blocks or bottom shadows.
4. **Maximal Contrast Typography Tokens:**
   - **Dark Mode:** Pure white text (`dark:text-white` / `#FFFFFF`) for crisp, luminous legibility against dark slate card surfaces (`#0D1520`), yielding an exceptional **18.2:1** WCAG AAA contrast ratio.
   - **Light Mode:** High-contrast `text-slate-900` (`#0F172A`) on white (`#FFFFFF`), delivering a commanding **18.7:1** WCAG AAA contrast ratio.
5. **Zero Cumulative Layout Shift (CLS = 0.00):**
   - The loading skeleton (`AboutSkeleton`) mirrors the exact inverted 5:7 column geometry, mobile stacking order, and container aspect ratio, ensuring zero visual jumping during initial render.
6. **Strict Adherence to Portfolio System Contracts:**
   - **Container:** Retains the exact `w-full max-w-[800px] mx-auto` column constraint.
   - **Header:** Retains the Global Centered Section Title Standard (`<h2 id="about-heading">About</h2>` inside `<div className="text-center mb-6 sm:mb-8">`).
   - **Vertical Rhythm:** Retains the Symmetric Half-Padding Contract (`py-8 sm:py-10 md:py-12 px-4 sm:px-6`) with a 96px combined desktop inter-section gap.
   - **Anchor Clearance:** Retains `scroll-mt-16` for pixel-perfect sticky header landing parity (56px offset below 56px sticky header).

---

## 2. Layout Grid Architecture & Proportions

### 2.1 The Inverted 5:7 Desktop Grid Split
Inside the `800px` card container, the layout transitions to a 12-column grid at the tablet/desktop breakpoint (`sm:` $\ge 640\text{px}$ or `md:` $\ge 768\text{px}$):

```
+======================================================================================================+
| CARD CONTAINER: w-full max-w-[800px] mx-auto | p-6 sm:p-8 rounded-2xl shadow-sm                     |
|                                                                                                      |
| +-------------------------------------------+  +---------------------------------------------------+ |
| | COLUMN 1: PORTRAIT PHOTO (5 COLS / ~42%)  |  | COLUMN 2: NARRATIVE PROSE (7 COLS / ~58%)         | |
| |                                           |  |                                                   | |
| |  +-------------------------------------+  |  | "I'm a Full-Stack Web Developer who enjoys        | |
| |  |                                     |  |  | turning ideas and manual processes into           | |
| |  |       1024x1024 Transparent         |  |  | simple, reliable web applications.                | |
| |  |            Cutout PNG               |  |  |                                                   | |
| |  |          Abel Palero                |  |  | I use modern technologies and AI-powered tools    | |
| |  |      Natural rounded-2xl crop       |  |  | to build user-friendly solutions that solve real  | |
| |  |       (NO bottom vignette)          |  |  | problems. My goal is to keep learning, grow as a  | |
| |  |                                     |  |  | developer, and create meaningful products that   | |
| |  +-------------------------------------+  |  | make a difference."                               | |
| +-------------------------------------------+  +---------------------------------------------------+ |
+======================================================================================================+
```

### 2.2 Mathematical Proportions & Sizing Breakdown
Within the `800px` max-width container with `p-6 sm:p-8` internal padding:
- **Available Card Interior Width (Desktop):** $800\text{px} - 64\text{px} = 736\text{px}$.
- **Grid Column Gap:** `gap-6 sm:gap-8` ($32\text{px}$ on desktop).
- **Net Usable Width:** $736\text{px} - 32\text{px} = 704\text{px}$.
- **Portrait Column (Left, 5/12):** $\frac{5}{12} \times 704\text{px} \approx 294\text{px}$ (~$41.8\%$).
- **Narrative Column (Right, 7/12):** $\frac{7}{12} \times 704\text{px} \approx 410\text{px}$ (~$58.2\%$).
- **Optical Balance:**
  - Left column: Portrait image container has `max-w-[220px] sm:max-w-[280px]` with `aspect-square` (1:1 ratio) or natural crop, occupying $\approx 260\text{px} - 280\text{px}$ on desktop.
  - Right column: 2 narrative prose stanzas at `text-base sm:text-lg` with `leading-relaxed` span 7–9 lines totaling $\approx 220\text{px} - 260\text{px}$ of vertical height.
  - `items-center` vertically aligns the portrait with the prose, creating a balanced, harmonious silhouette with no awkward blank voids.

---

## 3. Mobile Stacking Order & Responsive Hierarchy

### 3.1 Mobile Stacking Strategy (< 640px)
On mobile devices (`< 640px`), the 2-column grid collapses into a single vertical column.

#### Human-First Mobile Flow:
1. **Section Heading:** "About" (centered).
2. **Portrait Photo (`order-1`):** Centered above the bio with a controlled maximum width (`max-w-[220px] mx-auto`). Placing the portrait first establishes an immediate personal connection before the user reads the narrative copy.
3. **Narrative Prose (`order-2`):** Two stanzas with comfortable mobile line-height (`text-base leading-relaxed text-slate-900 dark:text-white`).

#### DOM / CSS Grid Configuration:
```tsx
<div className="grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-center">
  {/* Portrait Column (Left on sm+, Top on mobile) */}
  <div className="order-1 sm:order-1 sm:col-span-5 flex justify-center sm:justify-start">
    <AboutPortrait
      src="/images/about-portrait.png"
      alt="Abel Palero - Full-Stack Web Developer"
      className="w-full max-w-[220px] sm:max-w-[280px] aspect-square rounded-2xl"
    />
  </div>

  {/* Narrative Column (Right on sm+, Below on mobile) */}
  <div className="order-2 sm:order-2 sm:col-span-7 space-y-4">
    {/* Prose Stanzas */}
  </div>
</div>
```

### 3.2 Responsive Breakpoint Specifications

| Breakpoint | Viewport Width | Grid Structure | Portrait Alignment & Sizing | Narrative Width | Stacking Order |
|---|---|---|---|---|---|
| **Mobile (Compact)** | `320px – 374px` | 1 Column (`grid-cols-1`) | Centered, `max-w-[190px] mx-auto`, `aspect-square` | 100% | Photo (`order-1`) $\rightarrow$ Prose (`order-2`) |
| **Mobile (Standard)** | `375px – 639px` | 1 Column (`grid-cols-1`) | Centered, `max-w-[220px] mx-auto`, `aspect-square` | 100% | Photo (`order-1`) $\rightarrow$ Prose (`order-2`) |
| **Tablet** | `640px – 767px` | 2 Columns (`sm:grid-cols-12`) | Left-aligned, `max-w-[260px]`, `sm:col-span-5` | 7 cols (~58%), `sm:col-span-7` | Photo (left) $\parallel$ Prose (right) |
| **Desktop** | `768px – 1023px` | 2 Columns (`sm:grid-cols-12`) | Left-aligned, `max-w-[280px]`, `sm:col-span-5` | 7 cols (~58%), `sm:col-span-7` | Photo (left) $\parallel$ Prose (right) |
| **Large Desktop** | $\ge 1024\text{px}$ | 2 Columns (`sm:grid-cols-12`) | Left-aligned, `max-w-[280px]`, `sm:col-span-5` | 7 cols (~58%), `sm:col-span-7` | Photo (left) $\parallel$ Prose (right) |

---

## 4. Portrait Image Specifications & Fallback Mechanics

### 4.1 Portrait Asset Configuration
- **Image Source Token:** `imageSrc?: string` (defaults to `"/images/about-portrait.png"`).
- **Asset Characteristics:** 1024x1024 transparent cutout PNG (natural 1:1 aspect ratio, transparent background).
- **No Dark Bottom Vignette:** The previously applied gradient overlay (`bg-gradient-to-t from-black/20`) is **strictly removed**. The cutout portrait floats naturally against the card surface.
- **Surface & Framing:**
  - Background Base: `bg-transparent` (seamless integration with light `#FFFFFF` or dark `#0D1520` card background).
  - Corner Radius: `rounded-2xl` with `overflow-hidden` for a smooth natural edge crop.
  - Border: Subtle border `border border-slate-200/80 dark:border-slate-800/80` (or borderless on transparent assets when appropriate).
  - Hover Interaction: Subtle image scale `group-hover:scale-[1.02]` with smooth transition `transition-transform duration-300`.
  - Dimensions: `w-full max-w-[220px] sm:max-w-[280px] aspect-square`.

### 4.2 Graceful Image Fallback State
If the portrait photo fails to load (network error, missing asset, or 404), the component renders an intentional, polished editorial placeholder with identical left-column geometry:

```tsx
<div className="w-full max-w-[220px] sm:max-w-[280px] aspect-square rounded-2xl bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200/70 dark:from-[#121B29] dark:via-[#0E1724] dark:to-[#0D1520] border border-slate-200/80 dark:border-slate-800/80 flex flex-col items-center justify-center p-6 text-center shadow-xs">
  {/* Monogram Badge */}
  <div className="size-16 sm:size-20 rounded-2xl bg-white dark:bg-[#152032] border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-center shadow-xs mb-3 ring-2 ring-[#169B9B]/20 dark:ring-[#2DD4BF]/20">
    <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
      AP
    </span>
  </div>
  {/* Name & Subtitle */}
  <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white tracking-tight">
    Abel Palero
  </span>
  <span className="text-[11px] text-[#169B9B] dark:text-[#2DD4BF] font-medium mt-0.5">
    Full-Stack Developer
  </span>
</div>
```

---

## 5. Narrative Content & Typographic Specifications

### 5.1 Exact Bio Copy (from `lib/about-config.ts`)
The narrative is comprised of two stanzas:

> **Stanza 1:**  
> *"I'm a Full-Stack Web Developer who enjoys turning ideas and manual processes into **simple, reliable web applications**."*

> **Stanza 2:**  
> *"I use **modern technologies and AI-powered tools** to build user-friendly solutions that solve real problems. My goal is to keep learning, grow as a developer, and create meaningful products that make a difference."*

### 5.2 Typographic Hierarchy & High-Contrast Styling
To ensure effortless readability across all screen environments:
- **Base Body Prose (Both Stanzas):**
  - Light Mode: `text-slate-900` (`#0F172A`) for high-contrast, razor-sharp legibility.
  - Dark Mode: `dark:text-white` (`#FFFFFF`) for pure luminous contrast on `#0D1520`.
  - Sizing: `text-base sm:text-lg leading-relaxed font-normal`.
- **Inline Emphasis (Stanza 1):**
  - Text: `"simple, reliable web applications"`
  - Styling: `font-semibold text-slate-900 dark:text-white`.
- **Inline Emphasis (Stanza 2):**
  - Text: `"modern technologies and AI-powered tools"`
  - Styling: `font-medium text-slate-900 dark:text-white`.
- **Paragraph Spacing:** `space-y-4` between stanzas.

### 5.3 WCAG 2.1 AA & AAA Contrast Evaluation

| Text Token | Light Mode Value | Light Contrast on `#FFFFFF` | Dark Mode Value | Dark Contrast on `#0D1520` | WCAG Status |
|---|---|---|---|---|---|
| Section Heading | `#0D2137` / `#0F172A` | **15.6:1 – 18.7:1** | `#FFFFFF` | **18.2:1** | AAA Pass |
| **Narrative Bio Prose** | `#0F172A` (`text-slate-900`) | **18.7:1** | `#FFFFFF` (`dark:text-white`) | **18.2:1** | AAA Pass |
| Inline Emphasis 1 | `#0F172A` (`font-semibold`) | **18.7:1** | `#FFFFFF` (`font-semibold`) | **18.2:1** | AAA Pass |
| Inline Emphasis 2 | `#0F172A` (`font-medium`) | **18.7:1** | `#FFFFFF` (`font-medium`) | **18.2:1** | AAA Pass |
| Accent Teal (Badges) | `#169B9B` | **4.6:1** | `#2DD4BF` | **9.2:1** | AA Pass |

---

## 6. Section Spacing & Sticky Header Landing Parity

### 6.1 Adherence to the Unified Spacing System
The About section conforms strictly to the portfolio-wide spacing contract:

```tsx
<section
  id="about"
  className={cn(
    "scroll-mt-16 w-full py-8 sm:py-10 md:py-12 px-4 sm:px-6 bg-[#F8F9FA] dark:bg-[#090E17] transition-colors duration-200",
    className
  )}
  aria-labelledby="about-heading"
>
  <div className="w-full max-w-[800px] mx-auto">
    {/* Global Centered Section Title Standard */}
    <div className="text-center mb-6 sm:mb-8">
      <h2
        id="about-heading"
        className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight"
      >
        {sectionTitle}
      </h2>
    </div>
    {/* Inverted Card Container */}
  </div>
</section>
```

### 6.2 Inter-Section Vertical Rhythm Summary

```
========================================================================================================
                                SECTION FLOW & VERTICAL BREATHING ROOM
========================================================================================================
[ SECTION 3: SKILLS SECTION (id="skills") ]
  Canvas: bg-[#F8F9FA] dark:bg-[#090E17]
  Bottom Half-Padding: pb-8 sm:pb-10 md:pb-12 (32px mobile / 40px tablet / 48px desktop)
--------------------------------------------------------------------------------------------------------
  ▲ 48px desktop (Skills section bottom)
  ▼ 48px desktop (About section top)
  >>> COMBINED SKILLS-TO-ABOUT GAP: 96px Desktop / 80px Tablet / 64px Mobile <<<
  (Zero void defect, identical rhythm to Hero-to-Projects and Projects-to-Skills)
--------------------------------------------------------------------------------------------------------
[ SECTION 4: ABOUT SECTION (id="about", scroll-mt-16) ]
  Top Half-Padding: pt-8 sm:pt-10 md:pt-12 (32px mobile / 40px tablet / 48px desktop)
  Heading: "About" (text-center mb-6 sm:mb-8)
  
  +----------------------------------------------------------------------------------------------------+
  | CARD SURFACE: bg-white dark:bg-[#0D1520] border border-slate-200/80 dark:border-slate-800/80       |
  | p-6 sm:p-8 rounded-2xl shadow-sm                                                                   |
  |                                                                                                    |
  | [ Portrait Headshot: 5 cols (LEFT) ]                  [ Narrative Prose: 7 cols (RIGHT) ]          |
  | 1024x1024 Transparent Cutout PNG                      "I'm a Full-Stack Web Developer who enjoys..."|
  | aspect-square rounded-2xl (no vignette)              "I use modern technologies and AI tools..."  |
  +----------------------------------------------------------------------------------------------------+
  
  Bottom Half-Padding: pb-8 sm:pb-10 md:pb-12 (32px mobile / 40px tablet / 48px desktop)
--------------------------------------------------------------------------------------------------------
  ▲ 48px desktop (About section bottom)
  ▼ 48px desktop (Subsequent Section top)
  >>> COMBINED ABOUT-TO-NEXT GAP: 96px Desktop / 80px Tablet / 64px Mobile <<<
========================================================================================================
```

### 6.3 Anchor Scroll Landing Parity
Clicking `#about` in the fixed sticky navigation header:
- Header height: `56px` (`h-14`).
- Scroll margin: `scroll-mt-16` (`64px`).
- Net clearance: $64\text{px} - 56\text{px} = 8\text{px}$ buffer.
- Distance from header bottom to `<h2 id="about-heading">`: $8\text{px} + 48\text{px} = \mathbf{56\text{px}}$ on desktop.
- Matches `#projects` and `#skills` identically for zero visual jumping.

---

## 7. Zero-CLS Skeleton Geometry (`AboutSkeleton`)

To ensure Cumulative Layout Shift equals **0.00**, the loading skeleton replicates the exact inverted 5:7 column geometry, mobile stacking order, and container aspect ratio of the live loaded state:

```tsx
export function AboutSkeleton({ className, showHeader = false }: AboutSkeletonProps = {}) {
  const content = (
    <div
      className={cn("w-full", className)}
      role="status"
      aria-busy="true"
      aria-label="Loading About section"
    >
      <div className="bg-white dark:bg-[#0D1520] border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-center">
          
          {/* Portrait Column Skeleton (5 cols on sm+, Top on mobile) */}
          <div className="order-1 sm:order-1 sm:col-span-5 flex justify-center sm:justify-start">
            <div className="w-full max-w-[220px] sm:max-w-[280px] aspect-square rounded-2xl bg-slate-200 dark:bg-slate-800/80 animate-pulse border border-slate-200/60 dark:border-slate-800/60" />
          </div>

          {/* Narrative Column Skeleton (7 cols on sm+, Below on mobile) */}
          <div className="order-2 sm:order-2 sm:col-span-7 space-y-4">
            {/* Paragraph 1 Pulse Lines */}
            <div className="space-y-2.5">
              <div className="h-4 sm:h-5 w-full bg-slate-200 dark:bg-slate-800/80 rounded-md animate-pulse" />
              <div className="h-4 sm:h-5 w-[94%] bg-slate-200 dark:bg-slate-800/80 rounded-md animate-pulse" />
              <div className="h-4 sm:h-5 w-[65%] bg-slate-200 dark:bg-slate-800/80 rounded-md animate-pulse" />
            </div>

            {/* Paragraph 2 Pulse Lines */}
            <div className="space-y-2.5 pt-1">
              <div className="h-4 sm:h-5 w-full bg-slate-200 dark:bg-slate-800/80 rounded-md animate-pulse" />
              <div className="h-4 sm:h-5 w-[92%] bg-slate-200 dark:bg-slate-800/80 rounded-md animate-pulse" />
              <div className="h-4 sm:h-5 w-[80%] bg-slate-200 dark:bg-slate-800/80 rounded-md animate-pulse" />
              <div className="h-4 sm:h-5 w-[50%] bg-slate-200 dark:bg-slate-800/80 rounded-md animate-pulse" />
            </div>
          </div>

        </div>
      </div>
      <span className="sr-only">Loading About section...</span>
    </div>
  )

  if (showHeader) {
    return (
      <div className={cn("w-full max-w-[800px] mx-auto", className)} aria-hidden="true">
        <div className="text-center mb-6 sm:mb-8">
          <div className="h-8 sm:h-9 w-32 bg-slate-200 dark:bg-slate-800 rounded-md animate-pulse mx-auto" />
        </div>
        {content}
      </div>
    )
  }

  return content
}
```

---

## 8. State Specifications

### 8.1 State 1: Default Loaded State
- Renders `<h2 id="about-heading">About</h2>` centered with standard vertical margins (`mb-6 sm:mb-8`).
- Renders card container with `p-6 sm:p-8 rounded-2xl`.
- **Left column (5 cols):** Portrait photo rendered at `aspect-square` with `max-w-[220px] sm:max-w-[280px]`, natural `rounded-2xl` crop, transparent background, and **no dark bottom vignette**.
- **Right column (7 cols):** Two narrative stanzas rendered in high-contrast `text-slate-900` (Light) and pure white `dark:text-white` (Dark) with bold/semibold inline emphasis.
- **Mobile (< 640px):** Portrait renders on top (`order-1`, centered `max-w-[220px] mx-auto`), followed by narrative bio prose (`order-2`).

### 8.2 State 2: Fallback Portrait State
- Triggers when `imageSrc` is absent or image load fails (`onError`).
- Renders stylized monogram badge ("AP"), developer name ("Abel Palero"), and professional title ("Full-Stack Developer") in a matching `aspect-square` container on the left column (`sm:col-span-5`).
- Ensures zero layout degradation or broken asset appearance.

### 8.3 State 3: Loading Skeleton State (`AboutSkeleton`)
- Replaces content with shimmer pulse blocks matching the exact inverted 5:7 column geometry (portrait on left, prose on right) and mobile stacking order (`order-1` portrait top, `order-2` prose below).
- Guarantees CLS = 0.00 across all breakpoints.

### 8.4 State 4: Empty Fallback State
- Triggers when `paragraphs` is empty or undefined.
- Displays centered dashed placeholder with `User` icon and dignified explanatory copy ("About story in progress").

---

## 9. Design Tokens & Theme Harmony

| Semantic Role | Light Mode Value | Dark Mode Value | Tailwind CSS Token |
|---|---|---|---|
| **Canvas Background** | `#F8F9FA` | `#090E17` | `bg-[#F8F9FA] dark:bg-[#090E17]` |
| **Card Surface** | `#FFFFFF` | `#0D1520` | `bg-white dark:bg-[#0D1520]` |
| **Card Border** | `rgba(226, 232, 240, 0.8)` | `rgba(30, 41, 59, 0.8)` | `border-slate-200/80 dark:border-slate-800/80` |
| **Card Hover Border** | `#CBD5E1` (`slate-300`) | `rgba(51, 65, 85, 0.8)` | `hover:border-slate-300 dark:hover:border-slate-700/80` |
| **Portrait Container** | `transparent` | `transparent` | `bg-transparent` |
| **Section Title** | `#0F172A` (`slate-900`) | `#FFFFFF` | `text-slate-900 dark:text-white` |
| **Narrative Body Text** | `#0F172A` (`slate-900`) | `#FFFFFF` | `text-slate-900 dark:text-white` |
| **Inline Emphasis 1** | `#0F172A` (`font-semibold`) | `#FFFFFF` (`font-semibold`) | `font-semibold text-slate-900 dark:text-white` |
| **Inline Emphasis 2** | `#0F172A` (`font-medium`) | `#FFFFFF` (`font-medium`) | `font-medium text-slate-900 dark:text-white` |
| **Accent Primary** | `#169B9B` | `#2DD4BF` | `text-[#169B9B] dark:text-[#2DD4BF]` |
| **Skeleton Pulse Surface** | `#E2E8F0` (`slate-200`) | `rgba(30, 41, 59, 0.8)` | `bg-slate-200 dark:bg-slate-800/80` |

---

## 10. Frontend Developer Implementation Guide

### 10.1 Data Configuration Interface (`lib/about-config.ts`)

```ts
export interface AboutPortraitConfig {
  src: string
  alt: string
  fallbackInitials?: string
}

export interface AboutConfig {
  sectionTitle: string
  paragraphs: string[]
  portrait?: AboutPortraitConfig
  imageSrc?: string
  imageAlt?: string
  // Backward-compatibility aliases for legacy callers/tests
  highlights?: Array<{ id: string; title: string; description: string; icon: string }>
  pillars?: Array<{ id: string; title: string; description: string; icon: string }>
  leadParagraph?: string
  bodyParagraph?: string
}

export const aboutConfig: AboutConfig = {
  sectionTitle: "About",
  paragraphs: [
    "I'm a Full-Stack Web Developer who enjoys turning ideas and manual processes into simple, reliable web applications.",
    "I use modern technologies and AI-powered tools to build user-friendly solutions that solve real problems. My goal is to keep learning, grow as a developer, and create meaningful products that make a difference.",
  ],
  portrait: {
    src: "/images/about-portrait.png",
    alt: "Abel Palero - Full-Stack Web Developer",
    fallbackInitials: "AP",
  },
  imageSrc: "/images/about-portrait.png",
  imageAlt: "Abel Palero - Full-Stack Web Developer",
}

export const defaultAboutConfig = aboutConfig
```

### 10.2 Dedicated Portrait Component (`components/about/about-portrait.tsx`)

```tsx
"use client"

import * as React from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

export interface AboutPortraitProps {
  src?: string
  alt?: string
  fallbackInitials?: string
  className?: string
  priority?: boolean
}

export function AboutPortrait({
  src = "/images/about-portrait.png",
  alt = "Abel Palero - Full-Stack Web Developer",
  fallbackInitials = "AP",
  className,
  priority = false,
}: AboutPortraitProps) {
  const [imageError, setImageError] = React.useState(false)

  React.useEffect(() => {
    setImageError(false)
  }, [src])

  const showFallback = imageError || !src

  return (
    <div
      className={cn(
        "relative w-full max-w-[220px] sm:max-w-[280px] aspect-square rounded-2xl overflow-hidden bg-transparent group",
        className
      )}
    >
      {!showFallback ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 640px) 220px, 280px"
          className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          onError={() => setImageError(true)}
          priority={priority}
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200/70 dark:from-[#121B29] dark:via-[#0E1724] dark:to-[#0D1520] border border-slate-200/80 dark:border-slate-800/80 rounded-2xl"
          role="img"
          aria-label={alt || "Abel Palero monogram"}
        >
          <div className="size-16 sm:size-20 rounded-2xl bg-white dark:bg-[#152032] border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-center shadow-xs mb-3 ring-2 ring-[#169B9B]/20 dark:ring-[#2DD4BF]/20">
            <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {fallbackInitials}
            </span>
          </div>
          <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white tracking-tight">
            Abel Palero
          </span>
          <span className="text-[11px] text-[#169B9B] dark:text-[#2DD4BF] font-medium mt-0.5">
            Full-Stack Developer
          </span>
        </div>
      )}
    </div>
  )
}
```

### 10.3 Inverted About Card Component (`components/about/about-card.tsx`)

```tsx
"use client"

import * as React from "react"
import type { AboutCardProps } from "@/lib/about-config"
import { AboutPortrait } from "./about-portrait"
import { cn } from "@/lib/utils"

function renderFormattedParagraph(text: string, index: number) {
  if (text.includes("simple, reliable web applications")) {
    const parts = text.split("simple, reliable web applications")
    return (
      <>
        {parts[0]}
        <span className="font-semibold text-slate-900 dark:text-white">
          simple, reliable web applications
        </span>
        {parts.slice(1).join("simple, reliable web applications")}
      </>
    )
  }

  if (text.includes("modern technologies and AI-powered tools")) {
    const parts = text.split("modern technologies and AI-powered tools")
    return (
      <>
        {parts[0]}
        <span className="font-medium text-slate-900 dark:text-white">
          modern technologies and AI-powered tools
        </span>
        {parts.slice(1).join("modern technologies and AI-powered tools")}
      </>
    )
  }

  return text
}

export function AboutCard({
  config,
  paragraphs: paragraphsProp,
  portrait: portraitProp,
  imageSrc: imageSrcProp,
  imageAlt: imageAltProp,
  fallbackInitials: fallbackInitialsProp,
  className,
}: AboutCardProps) {
  const paragraphs =
    paragraphsProp ??
    config?.paragraphs ??
    (config?.leadParagraph
      ? [config.leadParagraph, config.bodyParagraph].filter((p): p is string => Boolean(p))
      : [])

  const portraitSrc =
    portraitProp?.src ??
    imageSrcProp ??
    config?.portrait?.src ??
    config?.imageSrc ??
    "/images/about-portrait.png"

  const portraitAlt =
    portraitProp?.alt ??
    imageAltProp ??
    config?.portrait?.alt ??
    config?.imageAlt ??
    "Abel Palero - Full-Stack Web Developer"

  const portraitFallbackInitials =
    portraitProp?.fallbackInitials ??
    fallbackInitialsProp ??
    config?.portrait?.fallbackInitials ??
    "AP"

  return (
    <div
      className={cn(
        "bg-white dark:bg-[#0D1520] border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6 sm:p-8 shadow-sm transition-all duration-200 hover:border-slate-300 dark:hover:border-slate-700/80",
        className
      )}
    >
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-center">
        
        {/* Dedicated Portrait Photo Column (Left on sm+, 5 Cols) */}
        <div className="order-1 sm:order-1 sm:col-span-5 flex justify-center sm:justify-start">
          <AboutPortrait
            src={portraitSrc}
            alt={portraitAlt}
            fallbackInitials={portraitFallbackInitials}
          />
        </div>

        {/* Narrative Prose Column (Right on sm+, 7 Cols) */}
        <div className="order-2 sm:order-2 sm:col-span-7 space-y-4">
          {paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-base sm:text-lg leading-relaxed font-normal text-slate-900 dark:text-white"
            >
              {renderFormattedParagraph(paragraph, index)}
            </p>
          ))}
        </div>

      </div>
    </div>
  )
}
```

---

## 11. Verification & Quality Assurance Checklist

The `portfolio-reviewer` and `portfolio-tester` agents must verify the following criteria:

- [ ] **Inverted 5:7 Desktop Grid Split:** Layout renders 5 columns portrait on the LEFT (`sm:col-span-5`) and 7 columns narrative prose on the RIGHT (`sm:col-span-7`) on `sm:` ($\ge 640\text{px}$) and `md:` ($\ge 768\text{px}$).
- [ ] **Mobile Hierarchy:** On mobile viewports (`< 640px`), the portrait renders on top centered with `max-w-[220px] mx-auto` (`order-1`), followed by the narrative prose (`order-2`).
- [ ] **Desktop Portrait Alignment:** On desktop viewports, portrait photo aligns cleanly to the left (`sm:justify-start`) with `max-w-[280px]`.
- [ ] **Image Asset & Vignette Removal:** Uses 1024x1024 transparent cutout PNG (`/images/about-portrait.png`); dark bottom vignette is completely removed; transparent background blends cleanly with card surface; natural `rounded-2xl` crop is preserved.
- [ ] **High-Contrast Typography Tokens:** Narrative bio text uses `text-slate-900` in Light Mode and pure white `dark:text-white` in Dark Mode, achieving $\ge 18:1$ WCAG AAA contrast ratios.
- [ ] **Zero Cumulative Layout Shift (CLS = 0.00):** `AboutSkeleton` mirrors the inverted column geometry (left portrait pulse, right prose lines) and exact dimensions of `AboutCard` within $\pm 2\text{px}$.
- [ ] **Image Fallback Mechanics:** If image path fails or is invalid, the component falls back cleanly to the editorial monogram placeholder on the left without breaking layout.
- [ ] **Symmetric Half-Padding Contract:** Outer section maintains `py-8 sm:py-10 md:py-12 px-4 sm:px-6` with 96px combined desktop inter-section gap.
- [ ] **Anchor Clearance Parity:** Sticky header jump `#about` positions `<h2 id="about-heading">` at exactly 56px below sticky header on desktop.
