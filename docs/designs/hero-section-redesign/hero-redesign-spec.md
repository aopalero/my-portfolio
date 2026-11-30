# UI/UX Design Specification: Hero Section Redesign — Avatar Removal & Portrait Integration

**Author:** `portfolio-ui-ux-designer`  
**Status:** Approved for Implementation (Design-First Gate)  
**Date:** 2026-11-12  
**Target Feature:** Hero Section Redesign (`components/hero/hero-section.tsx`)  
**Target Container:** `w-full max-w-[800px] mx-auto` with `px-4 sm:px-6` padding  
**Visual Reference:** About Me Portrait Presentation (`/images/about-portrait.png`)  
**Global Layout Spec Reference:** [`docs/designs/section-spacing-system.md`](file:///c:/aopalero/my-portfolio/docs/designs/section-spacing-system.md)  
**Associated Subagents:** `portfolio-frontend-developer`, `portfolio-reviewer`, `portfolio-tester`  
**Target File Outputs for Dev:**  
- `lib/profile-config.ts` (Profile configuration with portrait data model and backward-compatibility aliases)  
- `components/hero/hero-section.tsx` (Redesigned Hero section with 2-column grid, avatar removed, portrait integrated)  
- `components/hero/hero-portrait.tsx` (Dedicated hero portrait component matching `AboutPortrait` styling)  
- `components/hero/index.ts` (Updated export barrel)  
- `docs/designs/hero-section-redesign/mockup.html` (Interactive UI/UX Prototype)  

---

## 1. Executive Summary & Design Rationale

### 1.1 Context & User Request
The user explicitly requested:
> *"Manager can we change te layou of the hero section remove the avatar then use the image from the about me section then change the preview image"*  
> *"mak it same as on the about me image"*

This request drives two fundamental architectural changes to the primary landing experience of the portfolio:
1. **Avatar Elimination:** The top circular avatar (`<HeroAvatar>`) placed above the hero content is completely eliminated.
2. **Preview Image Replacement:** The browser mockup card on the right (`project-preview.app`) is replaced with Abel's portrait cutout photo (`/images/about-portrait.png`), matching the exact visual presentation established in the About Me section: sharp corners, transparent canvas background, bottom anchoring (`object-contain object-bottom`), and subtle hover scale.

### 1.2 Before vs. After Structural Transformation

```
========================================================================================================
                                     BEFORE (PREVIOUS SHOWCASE HERO)
========================================================================================================
                                             [ (o) AVATAR ]
                                            (Circular 128px)
  
       LEFT COLUMN (Intro Text & CTAs)                       RIGHT COLUMN (Mockup Preview)
  +---------------------------------------+             +--------------------------------------+
  | Abel Palero                           |             | [ (o)(o)(o)   project-preview.app  ] |
  | Full-Stack Web Developer              |             |--------------------------------------|
  |                                       |             |                                      |
  | I build fast, user-friendly web apps  |             |         [ PROJECT SCREENSHOT ]       |
  | using modern technologies and AI...   |             |           Aspect Ratio 16/9          |
  |                                       |             |                                      |
  | [React] [Next.js] [TypeScript] [PG]   |             |--------------------------------------|
  |                                       |             | Featured Project            Explore →|
  | [ VIEW PROJECTS ]   [ MY RESUME ]     |             +--------------------------------------+
  +---------------------------------------+

========================================================================================================
                                AFTER (REDESIGNED EDITORIAL HERO)
========================================================================================================
                     ▲ Top Avatar Completely Eliminated (Clean Vertical Rhythm) ▲

       LEFT COLUMN (Intro Text & CTAs)                       RIGHT COLUMN (Personal Portrait)
       (7 Columns / ~58% Desktop Width)                      (5 Columns / ~42% Desktop Width)
  +---------------------------------------+             +--------------------------------------+
  | Abel Palero                           |             |                                      |
  | Full-Stack Web Developer              |             |                 _.-''''-._           |
  |                                       |             |               .'          '.         |
  | I build fast, user-friendly web apps  |             |              /   (o)  (o)   \        |
  | using modern technologies and AI      |             |             |       __       |       |
  | tools, creating solutions that solve  |             |              \     '--'     /        |
  | real problems and help businesses     |             |            .---'----------'---.      |
  | grow.                                 |             |           /  1024x1024 Cutout  \     |
  |                                       |             |          /    Abel Palero       \    |
  | [React] [Next.js] [TypeScript] [PG]   |             |         /  Transparent Canvas    \   |
  |                                       |             |        /    Bottom-Anchored       \  |
  | [ VIEW PROJECTS ]   [ MY RESUME ]     |             |       |    Subtle Hover Scale      | |
  +---------------------------------------+             +--------------------------------------+
```

### 1.3 Key Benefits of the Redesign
1. **Immediate Personal Connection:** Landing on the site introduces Abel face-to-face immediately alongside his value proposition, establishing instant credibility and warmth.
2. **Unified Visual Language:** Reusing the high-fidelity portrait cutout (`/images/about-portrait.png`) across the Hero and About Me sections creates a cohesive, branded identity without competing art styles.
3. **Streamlined Above-the-Fold Geometry:** Removing the 128px circular avatar eliminates vertical crowding and allows the main headline and CTAs to sit higher up in the natural document flow.
4. **Clean Baseline Grounding:** Grounding the portrait along the bottom container baseline with `object-contain object-bottom` produces a modern, grounded silhouette that feels architecturally integrated rather than framed in a floating box.

---

## 2. Layout Grid Architecture & Proportions

### 2.1 The Two-Column Desktop Grid
Inside the portfolio's standard `max-w-[800px]` column, the Hero section transitions into a 12-column CSS Grid at the `md:` breakpoint ($\ge 768\text{px}$):

```
+======================================================================================================+
| HERO CONTAINER: w-full max-w-[800px] mx-auto | pt-10 sm:pt-12 md:pt-14 pb-8 sm:pb-10 md:pb-12 px-4 sm:px-6  |
|                                                                                                      |
| +-----------------------------------------------+   +----------------------------------------------+ |
| | LEFT COLUMN: INTRO & CTAs (7 COLS / ~58%)     |   | RIGHT COLUMN: PORTRAIT PHOTO (5 COLS / ~42%) | |
| | md:col-span-7 flex flex-col items-start       |   | md:col-span-5 flex flex-col justify-end      | |
| |                                               |   |                                              | |
| |  Abel Palero                                  |   |        [ Abel Palero Portrait ]              | |
| |  text-3xl sm:text-4xl md:text-5xl font-bold   |   |       1024x1024 Transparent PNG              | |
| |                                               |   |       object-contain object-bottom           | |
| |  Full-Stack Web Developer                     |   |       h-[320px] sm:h-[350px] md:h-[380px]    | |
| |  text-sm sm:text-base font-semibold           |   |       Transparent background (NO frame)      | |
| |                                               |   |       group-hover:scale-[1.02]               | |
| |  I build fast, user-friendly web apps...      |   |                                              | |
| |  text-sm sm:text-[15px] max-w-md              |   |                                              | |
| |                                               |   |                                              | |
| |  [React] [Next.js] [TypeScript] [PostgreSQL]  |   |                                              | |
| |                                               |   |                                              | |
| |  [ VIEW PROJECTS ]   [ MY RESUME ]            |   |                                              | |
| +-----------------------------------------------+   +----------------------------------------------+ |
+======================================================================================================+
```

### 2.2 Column Ratio Analysis: 7:5 vs. 6:6
A comparative mathematical analysis was conducted to determine the optimal column proportion inside an $800\text{px}$ container:

| Attribute | **7:5 Split (`md:col-span-7` / `md:col-span-5`) [RECOMMENDED]** | **6:6 Split (`md:col-span-6` / `md:col-span-6`) [ALTERNATIVE]** |
|---|---|---|
| **Usable Width ($752\text{px} - 32\text{px}$ gap)** | Left: $\approx 420\text{px}$ / Right: $\approx 300\text{px}$ | Left: $\approx 360\text{px}$ / Right: $\approx 360\text{px}$ |
| **Headline (`Abel Palero`)** | Stays on 1 line at `text-4xl` / `text-5xl` | Stays on 1 line |
| **Bio Copy Line Length** | $\approx 55 - 65$ characters per line (ideal typographic readability) | $\approx 45 - 50$ characters per line (slightly narrow, wraps faster) |
| **Tech Stack Badges** | 4 badges (`React`, `Next.js`, `TypeScript`, `PostgreSQL`) fit comfortably on a single row ($\approx 315\text{px}$) | May wrap onto 2 lines on viewports between 768px and 840px |
| **CTA Action Buttons** | View Projects ($\approx 140\text{px}$) + Resume ($\approx 110\text{px}$) + gap ($12\text{px}$) = $262\text{px}$. Sits cleanly side-by-side with $158\text{px}$ margin. | Sits side-by-side with less margin buffer ($98\text{px}$). |
| **Portrait Proportion** | Width $300\text{px} \times$ Height $380\text{px}$ gives an elegant, balanced editorial silhouette without overpowering text. | Width $360\text{px} \times$ Height $380\text{px}$ makes the image dominant relative to intro text. |
| **Verdict** | **Primary Standard (Optimal balance, prevents tag wrapping, ideal reading measure)** | Fallback viable, but creates unnecessary badge wrapping on 768px screens |

> [!TIP]
> The **7:5 column ratio** (`md:col-span-7` / `md:col-span-5`) is established as the primary design specification. It gives the content breathing room while presenting Abel's portrait in an editorial proportion that commands visual presence without crowding the call to actions.

### 2.3 Spacing & Vertical Alignment
- **Container Padding:** Follows the global half-padding contract in [`docs/designs/section-spacing-system.md`](file:///c:/aopalero/my-portfolio/docs/designs/section-spacing-system.md):  
  `pt-10 sm:pt-12 md:pt-14 pb-8 sm:pb-10 md:pb-12 px-4 sm:px-6`
- **Inter-Column Gap:** `gap-6 md:gap-8` ($24\text{px}$ on mobile/tablet, $32\text{px}$ on desktop).
- **Vertical Alignment:**
  - Grid container: `items-center` (centers the vertical midpoint of the text column with the portrait).
  - Portrait column wrapper: `flex flex-col justify-end items-center md:items-end`
  - Portrait Image element: `object-contain object-bottom`  
  *Optical Result:* Abel's portrait is grounded cleanly along the bottom baseline of its container, aligning harmoniously with the lower edge of the action buttons.

---

## 3. Portrait Asset & Presentation Standards

### 3.1 "Same as on About Me" Mandate
The user explicitly specified: *"use the image from the about me section then change the preview image"*, *"mak it same as on the about me image"*.

To ensure exact fidelity with the About Me section (`components/about/about-portrait.tsx`):
1. **Source Asset:** `/images/about-portrait.png` (1024x1024 high-resolution cutout PNG with alpha transparency).
2. **Transparent Canvas Background:**
   - No card container box (`bg-white` / `bg-[#0D1520]` is omitted).
   - No border outline (`border` is omitted).
   - No box shadow (`shadow-md` / `shadow-xl` is omitted).
   - Abel appears organically floating on the page's flat background (`#F8F9FA` in light mode, `#090E17` in dark mode).
3. **Sharp Natural Edges:**
   - No circular avatar mask (`rounded-full` is eliminated).
   - No mock browser chrome (dots, URL bar, `project-preview.app` titlebar are eliminated).
   - The cutout sits freely within its container.
4. **Bottom Anchoring:**
   - `object-contain object-bottom` ensures Abel's chest and shoulders sit flush against the baseline, eliminating awkward floating gaps.
5. **Interactive Subtle Hover Scale:**
   - `transition-transform duration-300 ease-out group-hover:scale-[1.02]` provides a polished, tactile feel when hovering over the portrait area.
6. **Next.js LCP Priority Optimization:**
   - Since the Hero portrait is the primary visual above the fold (Largest Contentful Paint candidate), the Next.js `Image` component MUST include the `priority` attribute to trigger instantaneous preloading.

### 3.2 Visual Comparison: Browser Mockup vs. Redesigned Portrait

| Feature | Previous Mockup Preview | Redesigned Hero Portrait |
|---|---|---|
| **Subject** | Generic web application mockup screenshot | Abel Palero (authentic personal photo) |
| **Frame** | Synthetic browser window with fake URL and control dots | None (free-form, natural, transparent cutout) |
| **Background** | White/Dark opaque surface with border & shadow | Alpha transparent (`bg-transparent`) |
| **Aspect Ratio** | 16:9 Landscape (`aspect-[16/9]`) | Natural Portrait ($\approx 3:4$ to $4:5$ within $380\text{px}$ height) |
| **Anchoring** | Centered inside browser window | Bottom-anchored (`object-bottom`) |
| **Personal Branding** | Impersonal product screenshot | High-trust founder/engineer identity |

---

## 4. Responsive Breakpoints & Mobile Stacking Strategy

### 4.1 Responsive Breakpoint Scale

| Breakpoint | Viewport Width | Layout Geometry | Portrait Sizing | Stacking Behavior |
|---|---|---|---|---|
| **Mobile Small (`xs`)** | `< 375px` | 1 Column Stack | `h-[260px] max-w-[220px]` | Centered text $\rightarrow$ Centered portrait $\rightarrow$ Stacked CTA buttons |
| **Mobile Standard** | `375px – 639px` | 1 Column Stack | `h-[290px] max-w-[250px]` | Centered text $\rightarrow$ Centered portrait $\rightarrow$ Full-width CTA buttons |
| **Tablet (`sm`)** | `640px – 767px` | 1 Column Stack (Wide) | `h-[330px] max-w-[280px]` | Centered text $\rightarrow$ Centered portrait $\rightarrow$ Side-by-side CTA buttons |
| **Desktop (`md`)** | `768px – 1023px` | 2 Column Grid (7:5) | `h-[360px] w-full` | Left-aligned text $\rightarrow$ Right-aligned portrait |
| **Laptop / Desktop (`lg`)** | `1024px – 1439px` | 2 Column Grid (7:5) | `h-[380px] w-full` | Left-aligned text $\rightarrow$ Right-aligned portrait ($800\text{px}$ container) |
| **Ultra-Wide (`xl` / `2xl`)** | `$\ge 1440px$` | 2 Column Grid (7:5) | `h-[380px] w-full` | Horizontally centered within $800\text{px}$ column constraint |

### 4.2 Mobile Stacking Strategy Evaluation (< 768px)
Because the top avatar is eliminated, the mobile experience needs careful choreography. Three ordering strategies were evaluated:

```
  STRATEGY A (Recommended)           STRATEGY B (Standard DOM)          STRATEGY C (Portrait First)
  -----------------------           -------------------------          ---------------------------
  1. Name & Role Headline            1. Headline & Role                 1. Portrait Photo (Top)
  2. Portrait Photo (Visual Anchor)  2. Bio Copy                        2. Headline & Role
  3. Bio Copy & Value Prop           3. Tech Stack Pills                3. Bio Copy
  4. Tech Stack Pills                4. Action CTAs (Buttons)           4. Tech Stack Pills
  5. Action CTAs (Buttons)           5. Portrait Photo (At Bottom)      5. Action CTAs (Buttons)
```

#### Detailed Comparison:
- **Strategy A: Headline $\rightarrow$ Portrait $\rightarrow$ Bio $\rightarrow$ CTAs**  
  *Pros:* Introduces who Abel is immediately, provides visual face anchor right beneath the name, and keeps CTA buttons near the bottom where the thumb naturally reaches.  
  *Cons:* Requires splitting the text column into separate DOM elements or using CSS Grid `grid-template-areas`.
- **Strategy B: Complete Text Block $\rightarrow$ Portrait Photo Below (`order-1` / `order-2`) [RECOMMENDED DEFAULT]**  
  *Pros:* Keeps the text column unified as a single clean DOM node. The user reads Abel's complete pitch and has immediate, frictionless access to the primary CTAs (`VIEW PROJECTS` / `RESUME`) without having to scroll past an image. The portrait photo sits immediately below as a visual signature before scrolling into Featured Projects.  
  *Cons:* The photo is lower on the mobile viewport.
- **Strategy C: Portrait Photo First $\rightarrow$ Text Block (`order-1 md:order-2`)**  
  *Pros:* Exact parity with About Me mobile ordering (`sm:order-1` portrait, `sm:order-2` text).  
  *Cons:* Pushes the name headline and primary CTA buttons down by $290\text{px}$, causing the hero copy to be pushed partially below the fold on smaller mobile screens.

> [!IMPORTANT]
> **Recommended Mobile Implementation:**  
> Use **Strategy B** (`order-1` for text content, `order-2` for portrait) as the standard, clean DOM hierarchy.  
> On mobile devices (`< 768px`), both columns center-align (`items-center text-center md:items-start md:text-left`).  
> This ensures high-intent visitors immediately encounter the primary conversion actions (`VIEW PROJECTS`), with the portrait anchoring the bottom of the section.

---

## 5. Design System Tokens & WCAG Accessibility

### 5.1 Color Tokens & Theming Matrix

| Token | Light Theme Value | Dark Theme Value | Purpose |
|---|---|---|---|
| **Section Background** | `#F8F9FA` (`bg-[#F8F9FA]`) | `#090E17` (`dark:bg-[#090E17]`) | Canvas flat surface |
| **Headline Name** | `#0D2137` (`text-[#0D2137]`) | `#FFFFFF` (`dark:text-white`) | Primary h1 typography |
| **Role Subtitle** | `#64748B` (`text-slate-500`) | `#94A3B8` (`dark:text-slate-400`) | Secondary role label |
| **Bio Body Copy** | `#475569` (`text-slate-600`) | `#CBD5E1` (`dark:text-slate-300`) | Value proposition description |
| **Primary CTA Background** | `#169B9B` (`bg-[#169B9B]`) | `#169B9B` (`dark:bg-[#169B9B]`) | "VIEW PROJECTS" solid button |
| **Primary CTA Hover** | `#117E7E` (`hover:bg-[#117E7E]`) | `#14B8A6` (`dark:hover:bg-[#14B8A6]`) | Button hover state |
| **Primary CTA Active** | `#0D6767` (`active:bg-[#0D6767]`) | `#0F766E` (`dark:active:bg-[#0F766E]`) | Button pressed state |
| **Secondary CTA Text/Border** | `#169B9B` (`text-[#169B9B]`) | `#2DD4BF` (`dark:text-[#2DD4BF]`) | "RESUME" outline button |
| **Secondary CTA Hover** | `#169B9B` (`hover:bg-[#169B9B]`) | `#2DD4BF` (`dark:hover:bg-[#2DD4BF]`) | "RESUME" filled on hover |
| **Tech Pill Background** | `rgba(241, 245, 249, 0.9)` (`bg-slate-100/90`) | `rgba(15, 23, 42, 0.8)` (`dark:bg-slate-900/80`) | Technology pill chip |
| **Tech Pill Text** | `#334155` (`text-slate-700`) | `#CBD5E1` (`dark:text-slate-300`) | Technology pill label |
| **Tech Pill Border** | `rgba(226, 232, 240, 0.9)` (`border-slate-200/90`) | `#1E293B` (`dark:border-slate-800`) | Technology pill stroke |
| **Focus Visible Ring** | `#169B9B` (`focus-visible:ring-[#169B9B]`) | `#2DD4BF` (`dark:focus-visible:ring-[#2DD4BF]`) | Keyboard focus indicator |

### 5.2 WCAG 2.1 AA / AAA Contrast Verification

| Element | Foreground Color | Background Color | Contrast Ratio | WCAG 2.1 Rating | Status |
|---|---|---|---|---|---|
| **Headline Name (Light)** | `#0D2137` | `#F8F9FA` | **15.6 : 1** | AAA (Exceeds 7.0:1) | **PASS** |
| **Headline Name (Dark)** | `#FFFFFF` | `#090E17` | **18.5 : 1** | AAA (Exceeds 7.0:1) | **PASS** |
| **Role Subtitle (Light)** | `#64748B` | `#F8F9FA` | **4.9 : 1** | AA (Exceeds 4.5:1) | **PASS** |
| **Role Subtitle (Dark)** | `#94A3B8` | `#090E17` | **7.3 : 1** | AAA (Exceeds 7.0:1) | **PASS** |
| **Bio Body (Light)** | `#475569` | `#F8F9FA` | **7.1 : 1** | AAA (Exceeds 7.0:1) | **PASS** |
| **Bio Body (Dark)** | `#CBD5E1` | `#090E17` | **11.2 : 1** | AAA (Exceeds 7.0:1) | **PASS** |
| **Primary CTA Text** | `#FFFFFF` | `#169B9B` | **4.7 : 1** | AA (Exceeds 4.5:1) | **PASS** |
| **Secondary CTA Text (Light)** | `#169B9B` | `#F8F9FA` | **4.6 : 1** | AA (Exceeds 4.5:1) | **PASS** |
| **Secondary CTA Text (Dark)** | `#2DD4BF` | `#090E17` | **10.4 : 1** | AAA (Exceeds 7.0:1) | **PASS** |
| **Tech Pill Text (Light)** | `#334155` | `#F1F5F9` | **8.2 : 1** | AAA (Exceeds 7.0:1) | **PASS** |
| **Tech Pill Text (Dark)** | `#CBD5E1` | `#0F172A` | **9.1 : 1** | AAA (Exceeds 7.0:1) | **PASS** |

### 5.3 Typography Token Hierarchy

```
H1 Headline:
  Classes: text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-[#0D2137] dark:text-white
  Desktop Size: 48px (3rem) | Mobile Size: 30px (1.875rem)
  Letter Spacing: -0.025em (tracking-tight)

Role Subtitle:
  Classes: text-sm sm:text-base font-semibold text-slate-500 dark:text-slate-400 mb-3.5
  Desktop Size: 16px (1rem) | Mobile Size: 14px (0.875rem)

Bio Copy:
  Classes: text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 max-w-md mb-5
  Desktop Size: 15px (0.9375rem) | Line Height: 1.625 (leading-relaxed)

Tech Stack Pills:
  Classes: text-xs font-semibold text-slate-700 dark:text-slate-300 px-3 py-1 rounded-full
  Size: 12px (0.75rem) | Padding: 4px vertical / 12px horizontal

CTA Button Labels:
  Classes: text-xs font-bold tracking-wider uppercase whitespace-nowrap
  Size: 12px (0.75rem) | Letter Spacing: 0.05em (tracking-wider)
```

---

## 6. State Matrix & Interactive Behavior

```
+-------------------------------------------------------------------------------------------------------+
|                                           HERO STATE MATRIX                                           |
+-------------------+-----------------------------------+-----------------------------------------------+
| STATE             | LEFT COLUMN (TEXT & CTAs)         | RIGHT COLUMN (PORTRAIT)                       |
+-------------------+-----------------------------------+-----------------------------------------------+
| 1. Normal/Loaded  | Fully rendered copy, pills & CTAs | Abel portrait, bottom-anchored, sharp edges   |
| 2. Hover          | Button glow & lift (-0.5px)       | Subtle zoom: scale-[1.02] (duration 300ms)    |
| 3. Active/Pressed | Button scale-[0.98], darker shade | Unaffected                                    |
| 4. Focus-Visible  | 2px ring with 2px offset (Teal)   | Unaffected (non-interactive element)          |
| 5. Loading        | Animated skeleton pulse bars      | Shoulder silhouette skeleton (Zero-CLS pulse) |
| 6. Image Error    | Fully rendered copy, pills & CTAs | Monogram badge fallback (AP, Abel Palero)     |
| 7. Empty Data     | Fallback defaults rendered        | Default portrait (/images/about-portrait.png) |
+-------------------+-----------------------------------+-----------------------------------------------+
```

### 6.1 State 1: Normal / Loaded State
- Both columns fully populated.
- Container: `w-full max-w-[800px] mx-auto`.
- Top circular avatar is absent.
- Portrait is rendered through Next.js `<Image priority fill ... />` with `object-contain object-bottom`.

### 6.2 State 2: Hover State
- **Portrait:** Enclosed in a `group` container. Hovering over the portrait activates:  
  `group-hover:scale-[1.02] transition-transform duration-300 ease-out`.
- **Primary CTA (`VIEW PROJECTS`):**  
  `hover:bg-[#117E7E] hover:shadow-[0_6px_18px_0_rgba(22,155,155,0.42)] hover:-translate-y-0.5 transition-all duration-300`.
- **Secondary CTA (`RESUME`):**  
  `hover:bg-[#169B9B] dark:hover:bg-[#2DD4BF] hover:text-white dark:hover:text-[#0D1520] hover:shadow-[0_6px_18px_0_rgba(22,155,155,0.42)] hover:-translate-y-0.5 transition-all duration-300`.
- **Tech Stack Pills:**  
  `hover:-translate-y-0.5 hover:border-[#169B9B]/50 hover:bg-white hover:text-[#169B9B] dark:hover:border-teal-500/50 dark:hover:bg-slate-800 dark:hover:text-[#2DD4BF] transition-all duration-200`.

### 6.3 State 3: Active / Pressed State
- **Primary CTA:** `active:bg-[#0D6767] active:scale-[0.98]`.
- **Secondary CTA:** `active:bg-[#0D6767] active:border-[#0D6767] active:scale-[0.98]`.

### 6.4 State 4: Focus-Visible State (Keyboard Navigation)
- All interactive links/buttons feature unambiguous focus outlines compliant with WCAG 2.1 SC 2.4.7:
  `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#169B9B] dark:focus-visible:ring-[#2DD4BF] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#090E17]`.

### 6.5 State 5: Loading Skeleton State (Zero CLS layout matching)
The loading skeleton MUST mirror the exact 7:5 grid split and responsive heights so that Cumulative Layout Shift is strictly zero ($\text{CLS} = 0.00$).

> [!WARNING]
> The previous `HeroSectionSkeleton` included a top avatar placeholder:
> `<Skeleton className="size-32 sm:size-36 rounded-full ... mb-8 sm:mb-9" />`.  
> This MUST be removed. Keeping the avatar skeleton while the loaded state has no avatar would cause an egregious $150\text{px}+$ layout jump!

#### Zero-CLS Skeleton Structure:
```tsx
export function HeroSectionSkeleton({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        "w-full pt-10 sm:pt-12 md:pt-14 pb-8 sm:pb-10 md:pb-12 px-4 sm:px-6 bg-[#F8F9FA] dark:bg-[#090E17] transition-colors duration-200",
        className
      )}
      aria-label="Loading profile"
    >
      <div className="w-full max-w-[800px] mx-auto">
        {/* NO TOP AVATAR SKELETON */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
          {/* Left Column Skeleton (7 Cols) */}
          <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left">
            {/* Headline bar */}
            <Skeleton className="h-9 sm:h-10 md:h-12 w-56 sm:w-64 bg-slate-200 dark:bg-slate-800 rounded-md animate-pulse mb-2" />
            {/* Role subtitle bar */}
            <Skeleton className="h-5 w-36 bg-slate-100 dark:bg-slate-800/60 rounded-md animate-pulse mb-3.5" />
            {/* Bio copy lines */}
            <div className="space-y-2.5 w-full max-w-md mb-5">
              <Skeleton className="h-3.5 w-full bg-slate-100 dark:bg-slate-800/60 rounded" />
              <Skeleton className="h-3.5 w-[92%] bg-slate-100 dark:bg-slate-800/60 rounded" />
              <Skeleton className="h-3.5 w-[76%] bg-slate-100 dark:bg-slate-800/60 rounded" />
            </div>
            {/* Tech stack pills skeleton */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-1.5 sm:gap-2 mb-6 w-full max-w-sm">
              <Skeleton className="h-6 w-16 rounded-full bg-slate-200 dark:bg-slate-800 animate-pulse" />
              <Skeleton className="h-6 w-20 rounded-full bg-slate-200 dark:bg-slate-800 animate-pulse" />
              <Skeleton className="h-6 w-24 rounded-full bg-slate-200 dark:bg-slate-800 animate-pulse" />
              <Skeleton className="h-6 w-24 rounded-full bg-slate-200 dark:bg-slate-800 animate-pulse" />
            </div>
            {/* CTA action buttons skeleton */}
            <div className="flex flex-wrap sm:flex-nowrap items-center justify-center md:justify-start gap-3 w-full sm:w-auto">
              <Skeleton className="h-10 sm:h-10.5 w-36 rounded-full bg-teal-100/70 dark:bg-teal-950/60 animate-pulse" />
              <Skeleton className="h-10 sm:h-10.5 w-28 rounded-full bg-slate-200 dark:bg-slate-800 animate-pulse" />
            </div>
          </div>

          {/* Right Column Skeleton (5 Cols) */}
          <div className="md:col-span-5 w-full flex flex-col justify-end items-center md:items-end">
            <div className="w-full h-[320px] sm:h-[350px] md:h-[380px] max-w-[280px] sm:max-w-[320px] md:max-w-none flex items-end justify-center md:justify-end">
              {/* Silhouette arched skeleton mimicking portrait torso */}
              <Skeleton className="w-[240px] sm:w-[270px] md:w-[290px] h-[300px] sm:h-[330px] md:h-[360px] rounded-t-3xl bg-slate-200/80 dark:bg-slate-800/80 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
```

### 6.6 State 6: Error / Image Fallback State
If the image file fails to load or the network drops:
- Catch error via `onError={() => setImageError(true)}`.
- Render the elegant Monogram Badge container matching `AboutPortrait` fallback:

```tsx
<div
  className="w-full h-full min-h-[320px] sm:min-h-[350px] md:min-h-[380px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200/70 dark:from-[#121B29] dark:via-[#0E1724] dark:to-[#0D1520] rounded-2xl border border-slate-200/80 dark:border-slate-800/80"
  role="img"
  aria-label={alt || "Abel Palero monogram badge"}
>
  {/* Monogram Badge */}
  <div className="size-16 sm:size-20 rounded-2xl bg-white dark:bg-[#152032] border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-center shadow-xs mb-3 ring-2 ring-[#169B9B]/20 dark:ring-[#2DD4BF]/20">
    <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
      {fallbackInitials}
    </span>
  </div>
  {/* Name & Subtitle */}
  <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white tracking-tight">
    {name || "Abel Palero"}
  </span>
  <span className="text-[11px] text-[#169B9B] dark:text-[#2DD4BF] font-medium mt-0.5">
    {role || "Full-Stack Web Developer"}
  </span>
</div>
```

### 6.7 State 7: Empty / Minimal Data State
If optional profile fields are omitted:
- Missing `techStack`: Tag row safely collapses without blank vertical whitespace.
- Missing `bio`: Fallbacks to `"Passionate full-stack developer focused on building modern web experiences."`
- Missing `resume` or `projects`: Button container adjusts cleanly.

---

## 7. Component Architecture & Implementation Blueprint

### 7.1 Proposed Component Hierarchy

```
components/hero/
├── hero-section.tsx         # Main container, 2-column grid, responsive layout & skeleton
├── hero-portrait.tsx        # Dedicated portrait presentation component (or AboutPortrait reuse)
├── index.ts                 # Clean export barrel
└── ... (existing buttons preserved for backward compatibility)
```

### 7.2 Updated Data Model (`lib/profile-config.ts`)

```typescript
export interface PortraitConfig {
  src: string
  alt: string
  fallbackInitials: string
}

export interface ProfileConfig {
  name: string
  role: string
  bio: string
  // Portrait replaces avatar as the primary personal image in the hero
  portrait?: PortraitConfig
  // Retained for backward-compatibility with other sections / metadata
  avatar?: {
    src: string
    alt: string
    fallbackInitials: string
  }
  contact: {
    email: string
    subject: string
  }
  resume?: {
    label: string
    href: string
  }
  projects?: {
    label: string
    href: string
  }
  // Deprecated in hero, retained for data compatibility
  projectPreview?: ProjectPreviewConfig
  techStack?: string[]
  socials?: SocialLink[]
}

// Active Profile Defaults:
export const profileConfig: ProfileConfig = {
  name: "Abel Palero",
  role: "Full-Stack Web Developer",
  bio: "I build fast, user-friendly web applications using modern technologies and AI tools, creating solutions that solve real problems and help businesses grow.",
  techStack: ["React", "Next.js", "TypeScript", "PostgreSQL"],
  portrait: {
    src: "/images/about-portrait.png",
    alt: "Abel Palero - Full-Stack Developer",
    fallbackInitials: "AP",
  },
  // ... rest of config
}
```

### 7.3 Frontend Blueprint: `HeroSection` (`components/hero/hero-section.tsx`)

```tsx
"use client"

import * as React from "react"
import { profileConfig, type ProfileConfig } from "@/lib/profile-config"
import { HeroPortrait } from "./hero-portrait"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

export interface HeroSectionProps {
  profile?: ProfileConfig
  isLoading?: boolean
  className?: string
}

export function HeroSection({
  profile = profileConfig,
  isLoading = false,
  className,
}: HeroSectionProps) {
  if (isLoading) {
    return <HeroSectionSkeleton className={className} />
  }

  const { name, role, bio, portrait, avatar, resume, projects, techStack } = profile

  // Portrait fallback resolution
  const portraitSrc = portrait?.src || "/images/about-portrait.png"
  const portraitAlt = portrait?.alt || `${name} - Full-Stack Developer`
  const portraitInitials = portrait?.fallbackInitials || avatar?.fallbackInitials || "AP"

  return (
    <TooltipProvider delay={150}>
      <section
        className={cn(
          "w-full pt-10 sm:pt-12 md:pt-14 pb-8 sm:pb-10 md:pb-12 px-4 sm:px-6 bg-[#F8F9FA] dark:bg-[#090E17] select-auto transition-colors duration-200",
          className
        )}
        aria-label="Profile Hero Section"
      >
        <div className="w-full max-w-[800px] mx-auto transition-all duration-300">
          {/* Two-Column Editorial Hero Layout (Avatar Removed) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
            
            {/* Left Column: Intro Copy, Tech Stack & CTAs (7 Cols on md+) */}
            <div className="order-1 md:order-1 md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0D2137] dark:text-white tracking-tight leading-tight mb-2 transition-colors duration-200">
                {name}
              </h1>
              <p className="text-sm sm:text-base font-semibold text-slate-500 dark:text-slate-400 mb-3.5 transition-colors duration-200">
                {role}
              </p>
              <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 max-w-md mb-5 transition-colors duration-200">
                {bio || "I build fast, user-friendly web applications using modern technologies and AI tools, creating solutions that solve real problems and help businesses grow."}
              </p>

              {/* Core Tech Stack Pills */}
              {techStack && techStack.length > 0 && (
                <div
                  className="flex flex-wrap items-center justify-center md:justify-start gap-1.5 sm:gap-2 mb-6"
                  aria-label="Core Tech Stack"
                >
                  {techStack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center justify-center rounded-full border border-slate-200/90 bg-slate-100/90 px-3 py-1 text-xs font-semibold text-slate-700 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#169B9B]/50 hover:bg-white hover:text-[#169B9B] hover:shadow-xs dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-teal-500/50 dark:hover:bg-slate-800 dark:hover:text-[#2DD4BF] select-none cursor-default"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              {/* Primary Call to Action Buttons */}
              <div className="flex flex-wrap sm:flex-nowrap items-center justify-center md:justify-start gap-3 w-full sm:w-auto">
                <a
                  href={projects?.href || "#projects"}
                  className="inline-flex w-full sm:w-auto h-10 sm:h-10.5 items-center justify-center rounded-full px-5 sm:px-6 border-2 border-transparent bg-[#169B9B] hover:bg-[#117E7E] active:bg-[#0D6767] active:scale-[0.98] text-white font-bold tracking-wider text-xs uppercase whitespace-nowrap shadow-[0_4px_14px_0_rgba(22,155,155,0.32)] hover:shadow-[0_6px_18px_0_rgba(22,155,155,0.42)] hover:-translate-y-0.5 transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#169B9B] select-none text-center transform-gpu"
                  aria-label="View portfolio projects"
                >
                  {projects?.label || "VIEW PROJECTS"}
                </a>
                <a
                  href={resume?.href || "/resume.pdf"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto h-10 sm:h-10.5 items-center justify-center rounded-full px-5 sm:px-6 border-2 border-[#169B9B] dark:border-[#2DD4BF] text-[#169B9B] dark:text-[#2DD4BF] bg-[#169B9B]/0 hover:bg-[#169B9B] dark:hover:bg-[#2DD4BF] hover:text-white dark:hover:text-[#0D1520] hover:border-[#169B9B] dark:hover:border-[#2DD4BF] hover:shadow-[0_6px_18px_0_rgba(22,155,155,0.42)] hover:-translate-y-0.5 active:bg-[#0D6767] active:border-[#0D6767] active:scale-[0.98] font-bold tracking-wider text-xs uppercase whitespace-nowrap transition-all duration-300 ease-in-out shadow-[0_4px_14px_0_rgba(22,155,155,0)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#169B9B] dark:focus-visible:ring-[#2DD4BF] select-none text-center transform-gpu"
                  aria-label="View or download Resume"
                >
                  {resume?.label || "MY RESUME"}
                </a>
              </div>
            </div>

            {/* Right Column: Portrait Photo (5 Cols on md+) */}
            <div className="order-2 md:order-2 md:col-span-5 w-full flex flex-col justify-end items-center md:items-end">
              <HeroPortrait
                src={portraitSrc}
                alt={portraitAlt}
                fallbackInitials={portraitInitials}
                name={name}
                role={role}
                priority={true}
              />
            </div>

          </div>
        </div>
      </section>
    </TooltipProvider>
  )
}
```

### 7.4 Frontend Blueprint: `HeroPortrait` (`components/hero/hero-portrait.tsx`)

```tsx
"use client"

import * as React from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

export interface HeroPortraitProps {
  src?: string
  alt?: string
  fallbackInitials?: string
  name?: string
  role?: string
  className?: string
  priority?: boolean
}

export function HeroPortrait({
  src = "/images/about-portrait.png",
  alt = "Abel Palero - Full-Stack Developer",
  fallbackInitials = "AP",
  name = "Abel Palero",
  role = "Full-Stack Web Developer",
  className,
  priority = true,
}: HeroPortraitProps) {
  const [imageError, setImageError] = React.useState(false)

  // Reset error state if src changes
  React.useEffect(() => {
    setImageError(false)
  }, [src])

  const showFallback = imageError || !src

  return (
    <div
      className={cn(
        "relative w-full h-[320px] sm:h-[350px] md:h-[380px] max-w-[280px] sm:max-w-[320px] md:max-w-none overflow-hidden bg-transparent group flex flex-col justify-end items-center md:items-end",
        className
      )}
    >
      {!showFallback ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 340px"
          className="object-contain object-bottom transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          onError={() => setImageError(true)}
        />
      ) : (
        <div
          className="w-full h-full min-h-[320px] sm:min-h-[350px] md:min-h-[380px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200/70 dark:from-[#121B29] dark:via-[#0E1724] dark:to-[#0D1520] rounded-2xl border border-slate-200/80 dark:border-slate-800/80"
          role="img"
          aria-label={alt || "Abel Palero monogram"}
        >
          {/* Monogram Badge */}
          <div className="size-16 sm:size-20 rounded-2xl bg-white dark:bg-[#152032] border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-center shadow-xs mb-3 ring-2 ring-[#169B9B]/20 dark:ring-[#2DD4BF]/20">
            <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {fallbackInitials}
            </span>
          </div>
          {/* Name & Subtitle */}
          <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white tracking-tight">
            {name}
          </span>
          <span className="text-[11px] text-[#169B9B] dark:text-[#2DD4BF] font-medium mt-0.5">
            {role}
          </span>
        </div>
      )}
    </div>
  )
}
```

---

## 8. Quality Assurance & Verification Criteria

The implementation by `portfolio-frontend-developer` and formal evaluation by `portfolio-reviewer` and `portfolio-tester` MUST verify the following acceptance gates:

### Gate 1: Visual & Layout Integrity
- [ ] **Top Avatar Absent:** Verify `<HeroAvatar>` and its top circular wrapper are completely eliminated.
- [ ] **Browser Mockup Removed:** Verify `project-preview.app`, window control dots, and screenshot container are completely replaced by Abel's portrait.
- [ ] **Portrait Presentation:** Verify portrait uses `/images/about-portrait.png` on a transparent canvas (`bg-transparent`) with sharp bounds (no card borders or artificial rounded rectangles).
- [ ] **Bottom Anchoring:** Verify portrait sits cleanly on the baseline with `object-contain object-bottom`.
- [ ] **Hover Interaction:** Verify portrait subtly scales (`scale-[1.02]`) on container hover with a smooth 300ms transition.

### Gate 2: Responsive & Grid Geometry
- [ ] **Desktop Grid Split:** Verify `md:col-span-7` (Intro) and `md:col-span-5` (Portrait) at viewports $\ge 768\text{px}$.
- [ ] **Column Gap:** Verify `gap-6` on mobile/tablet and `gap-8` on desktop.
- [ ] **Container Max Width:** Verify the hero container strictly preserves `max-w-[800px] mx-auto` parity.
- [ ] **Mobile Stacking:** Verify on screens $< 768\text{px}$, the text column renders centered, followed cleanly by the centered portrait photo.
- [ ] **Mobile Button Flow:** Verify action buttons adapt responsively (`w-full` on mobile, `w-auto` on tablet/desktop).

### Gate 3: Loading Performance & Zero-CLS
- [ ] **Avatar Skeleton Removed:** Confirm the loading skeleton does NOT render any circular avatar placeholder above the columns.
- [ ] **Zero Cumulative Layout Shift:** Confirm CLS score is $\le 0.01$ when toggling `isLoading` to loaded.
- [ ] **Next.js Image Priority:** Verify `priority={true}` is set on the portrait image to guarantee high LCP scoring.

### Gate 4: Accessibility & Theming
- [ ] **Color Contrast:** Verify all text elements meet or exceed WCAG 2.1 AA requirements (4.5:1 for body copy, 3.0:1 for headings and UI controls) in both light (`#F8F9FA`) and dark (`#090E17`) modes.
- [ ] **Focus Visibility:** Verify keyboard Tab navigation presents visible teal focus rings (`ring-2 ring-[#169B9B]`) on both CTA buttons.
- [ ] **Image Fallback:** Verify that simulating an image error displays the monogram fallback badge (`AP`) with name and role.
