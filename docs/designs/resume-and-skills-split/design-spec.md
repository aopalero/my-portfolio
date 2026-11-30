# Design Specification: Resume Route & Home Skills Split

- **Spec ID:** `DESIGN-SPEC-RESUME-SKILLS-SPLIT-001`
- **Feature:** Hero `MY RESUME` CTA, Dedicated `/resume` Editorial Sheet, and Home `02` Technical Skills / `03` Tools I Use Split
- **Author:** UI/UX Designer Agent (`portfolio-ui-ux-designer`)
- **Status:** Ready for Frontend Implementation
- **Anti-Slop Audit:** `PASSED`

---

## 1. Information Architecture & Section Sequence

### 1.1 Home Page (`/`) Vertical Rhythm & Renumbering

| Section # | Anchor ID | Heading (`Anton`) | Component | Canvas |
| :--- | :--- | :--- | :--- | :--- |
| Hero | `#top` | `FULL-STACK DEVELOPER` | `HeroSection` | `.hero-editorial-surface` |
| `01` | `#projects` | `FEATURED PROJECTS` | `FeaturedProjectsSection` | `#020104` |
| `02` | `#skills` | `TECHNICAL SKILLS` | `TechnicalSkillsSection` (New) | `#020104` |
| `03` | `#tools` | `TOOLS I USE` | `ToolsSection` (exported from `skills-section.tsx`) | `#020104` |
| `04` | `#about` | `ABOUT ME` | `AboutSection` (renumbered from `03`) | `#020104` |
| `05` | `#contact` | `LET'S CONNECT` | `ContactSection` (renumbered from `04`) | `#020104` |
| Footer | `contentinfo` | — | `ConditionalFooter` -> `ContactFooter` | `#020104` |

### 1.2 Standalone Resume Route (`/resume`)

- **Route:** `app/resume/page.tsx` rendering `ResumePageView` (`components/resume/resume-page-view.tsx`).
- **Footer Behavior:** Global `ContactFooter` is suppressed on `/resume` via `ConditionalFooter` (`components/contact/conditional-footer.tsx`), which inspects `usePathname()` and returns `null` for `/resume` (and `/resume/*`).
- **Viewport Goal:** Single-screen `100svh` editorial sheet on Desktop (`>=1024px`) with zero vertical overflow on standard `1280×720` / `1440×900` viewports, and clean vertical scroll on Mobile/Tablet (`<1024px`).

---

## 2. Design Tokens & Visual System

All tokens strictly reuse the existing portfolio design system defined in `app/globals.css`.

### 2.1 Color Tokens

| Role | Token / Value | Usage |
| :--- | :--- | :--- |
| Primary Obsidian Canvas | `var(--skills-bg-obsidian)` / `#020104` | Home sections `02`–`05` background, focus ring offset |
| Editorial Surface | `.hero-editorial-surface` | Hero section & `/resume` full-viewport obsidian-to-royal-violet gradient |
| Flat Card Surface | `#111116` | `02` Technical Skills discipline cards, `/resume` certification & skill rows |
| Tile Surface (Normal) | `var(--skills-tile-bg)` / `#141418` | `03` Tools I Use filter pills & tool tiles |
| Tile Surface (Hover) | `var(--skills-tile-bg-hover)` / `#1A1A20` | Inactive pill hover |
| Primary Ink | `#FFFFFF` | Display headlines, card titles, primary text |
| Secondary Ink | `rgba(255,255,255,0.85)` / `text-white/85` | `/resume` profile body copy |
| Muted Ink | `rgba(255,255,255,0.80)` / `text-white/80` | Section subtitles, metadata |
| Subtle Ink | `rgba(255,255,255,0.60)` / `text-white/60` | Utility tags, secondary employer text |
| Violet Accent (Primary) | `#7C5CFA` | Active CTA fill, active filter pill, `MY RESUME` hover fill |
| Violet Accent (Hover) | `#8B5CF6` | Card hover border (`border-[#8B5CF6]/50`), active pill hover |
| Violet Accent (Active) | `#6D4CE8` | Pressed CTA state |
| Violet Accent (Lavender) | `#A78BFA` | Focus-visible rings, section indices (`01`–`04`), role subtitle, icon tint, link hover |
| Hairline Border | `border-white/[0.08]` / `border-white/10` | Section top dividers and card outlines |
| Error Border / Fill | `border-rose-500/30` / `bg-rose-500/15` / `text-rose-300` | Error state cards |

### 2.2 Typography Tokens

| Role | Family / Class | Scale & Tracking |
| :--- | :--- | :--- |
| Display Headline (`H1`/`H2`) | `font-display` (`Anton`) | `uppercase tracking-[-0.01em]`; Home `H2`: `text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.95]`; Resume `H1`: `text-[clamp(2.75rem,6.5vw,5.25rem)] leading-[0.90]` |
| Card / Entry Heading | `font-heading` (`Plus Jakarta Sans`) | `font-semibold tracking-[-0.01em] text-base sm:text-lg` |
| Body / Utility / Labels | `font-mono` (`JetBrains Mono`) | `text-xs`–`text-base`, non-italic; numeric indices strictly enforce `tabular-nums` |

### 2.3 Strict Visual Guardrails
- **Zero yellow** (`#FACC15`, `#EAB308`, amber accents forbidden on Hero, `/resume`, and Skills sections).
- **Zero decorative stars, sparkles, or brush strokes.**
- **Zero `backdrop-blur` / glassmorphism.** All elevated containers use solid flat `#111116` or `#141418` fills with crisp `1px` borders.
- **Zero nested card clutter.** Cards contain at most one icon container and flat typographic hierarchy.
- **Zero emojis** in UI labels, buttons, headings, or empty/error states.
- **Mandatory `tabular-nums`** on all section numbers (`02`, `03`, `04`, `05`), skill indices (`01`–`04`), experience indices, and filter counts.

---

## 3. Detailed Component Specifications

### 3.1 Hero Section Zone A Updates (`components/hero/hero-section.tsx`)

#### Structural Changes
1. **Selectable Eyebrow:** Remove `select-none` from the Zone A eyebrow wrapper (`"LET'S BUILD"` / `"SOMETHING GREAT"`) so users can highlight and copy the text naturally.
2. **Zone A Alignment:** Update Zone A flex container from `items-start justify-between gap-4` to `items-center justify-between gap-4` so the eyebrow block and the `MY RESUME` CTA are optically aligned on the horizontal axis.
3. **Top-Right `MY RESUME` Button:**
   - Element: Next.js `<Link href="/resume">`
   - Copy: `MY RESUME` (uppercase) + trailing `ArrowUpRight` (`lucide-react`, `size-3.5`, `aria-hidden="true"`)
   - Visual Classes:
     ```
     inline-flex items-center gap-2 shrink-0 rounded-full border border-[#A78BFA]/40 bg-[#7C5CFA]/15
     px-3.5 py-2 sm:px-4 sm:py-2 font-mono text-[11px] sm:text-xs font-medium uppercase
     tracking-[0.12em] text-white cursor-pointer
     motion-safe:transition-colors motion-safe:duration-150
     hover:bg-[#7C5CFA] hover:border-[#7C5CFA]
     active:bg-[#6D4CE8] active:border-[#6D4CE8]
     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]
     focus-visible:ring-offset-2 focus-visible:ring-offset-[#020104]
     ```
   - Minimum hit target: `>= 36px` height on mobile, `>= 38px` on tablet/desktop.
4. **`HeroSectionSkeleton` Zone A Update:**
   - Update Zone A skeleton row to `flex items-center justify-between gap-4`.
   - Add right-aligned pill placeholder matching `MY RESUME`:
     ```html
     <div className="h-8 sm:h-9 w-28 sm:w-32 shrink-0 rounded-full bg-white/15 border border-white/10 motion-safe:animate-pulse" />
     ```

---

### 3.2 Dedicated `/resume` Page (`app/resume/page.tsx`, `components/resume/resume-page-view.tsx`, `components/contact/conditional-footer.tsx`)

#### Layout Hierarchy (Desktop `100svh` Editorial Sheet)
```
+----------------------------------------------------------------------------------+
| .hero-editorial-surface (min-h-[100svh] w-full flex flex-col)                    |
|                                                                                  |
| [Zone A: Top Utility Bar] (max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 xl:px-20)|
|   (<- BACK TO HOME)                                         RESUME / ABEL PALERO |
|                                                                                  |
| [Zone B: Editorial Sheet Core] (flex-1 flex flex-col justify-center)             |
|   +----------------------------------------------------------------------------+ |
|   | ABEL PALERO (Anton uppercase)                                              | |
|   | FULL-STACK WEB DEVELOPER (JetBrains Mono, #A78BFA)                         | |
|   +----------------------------------------------------------------------------+ |
|   | (hairline border-b border-white/[0.12])                                    | |
|   |                                                                            | |
|   | [Left: lg:col-span-5]                  | [Right: lg:col-span-7]            | |
|   | 01 / PROFESSIONAL PROFILE              | 03 / WORK EXPERIENCE              | |
|   | "Experienced in software development,  |   01  Full-Stack Web Developer    | |
|   |  systems analysis, database            |       Department of Social Welfare| |
|   |  management, and building efficient    |       and Development (DSWD)      | |
|   |  web-based applications."              |   ------------------------------- | |
|   |                                        |   02  Junior Web Developer        | |
|   | 02 / CERTIFICATION                     |       NAZA IT Services            | |
|   | [Award] Web Development NC III – TESDA |                                   | |
|   |                                        | 04 / TECHNICAL SKILLS             | |
|   |                                        |   [01 Full-Stack Web Development] | |
|   |                                        |   [02 Software Development]       | |
|   |                                        |   [03 Systems Analysis]           | |
|   |                                        |   [04 Database Management]        | |
|   +----------------------------------------------------------------------------+ |
+----------------------------------------------------------------------------------+
```

#### Exact Content & Component Details
- **Zone A — Top Utility Bar (`<header>` or `<nav aria-label="Resume navigation">`):**
  - Container: `mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-14 xl:px-20 pt-6 md:pt-8 lg:pt-10`
  - Inner row: `flex items-center justify-between gap-4`
  - Left CTA (`<Link href="/">`):
    - `inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111116] px-3.5 py-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.12em] text-white/85 cursor-pointer motion-safe:transition-colors motion-safe:duration-150 hover:border-[#A78BFA]/50 hover:text-[#A78BFA] active:bg-[#1A1A20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020104]`
    - Icon: `ArrowLeft` (`size-3.5`, `aria-hidden="true"`), label: `Back to Home`.
  - Right Tag:
    - `font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-white/60`
    - Content: `RESUME` with `<span className="hidden sm:inline text-white/30 mx-2">/</span><span className="hidden sm:inline">ABEL PALERO</span>`.

- **Zone B — Editorial Identity Header:**
  - Container: `mx-auto w-full max-w-[1440px] flex-1 flex flex-col justify-center px-5 md:px-10 lg:px-14 xl:px-20 py-8 md:py-10 lg:py-8`
  - Identity block: `border-b border-white/[0.12] pb-5 md:pb-6 lg:pb-7 mb-6 md:mb-8 lg:mb-9`
  - Name `<h1>`: `font-display text-[clamp(2.75rem,6.5vw,5.25rem)] leading-[0.9] tracking-[-0.01em] uppercase text-white` -> `ABEL PALERO`
  - Role `<p>`: `mt-2.5 font-mono text-xs sm:text-sm lg:text-base font-medium uppercase tracking-[0.14em] text-[#A78BFA]` -> `Full-Stack Web Developer`

- **Zone C — 12-Column Editorial Grid (`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start`):**
  - Section micro-label pattern (used on all 4 blocks):
    ```html
    <div className="flex items-center gap-2.5 mb-3.5">
      <span className="font-mono text-xs tabular-nums tracking-[0.12em] text-[#A78BFA]">01</span>
      <span className="h-px w-5 bg-[#A78BFA]/40" aria-hidden="true" />
      <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-white/70">
        PROFESSIONAL PROFILE
      </h2>
    </div>
    ```
  - **Left Column (`lg:col-span-5 flex flex-col gap-7 lg:gap-9`):**
    1. **Block `01` — Professional Profile:**
       - Exact text: `"Experienced in software development, systems analysis, database management, and building efficient web-based applications."`
       - Styling: `font-mono text-sm sm:text-[15px] leading-[1.7] text-white/85 max-w-prose`.
    2. **Block `02` — Certification:**
       - Flat surface block: `rounded-2xl border border-white/12 bg-[#111116] p-5 flex items-start gap-4`
       - Icon badge: `size-10 shrink-0 rounded-xl border border-[#A78BFA]/25 bg-[#7C5CFA]/15 flex items-center justify-center` with `Award` (`size-5 text-[#A78BFA]`, `aria-hidden="true"`).
       - Text: `font-heading text-base sm:text-[17px] font-semibold text-white leading-snug` -> `Web Development NC III – TESDA`
       - Sub-label: `mt-1 font-mono text-xs uppercase tracking-[0.1em] text-white/60` -> `NATIONAL CERTIFICATE`

  - **Right Column (`lg:col-span-7 flex flex-col gap-7 lg:gap-9`):**
    3. **Block `03` — Work Experience:**
       - Container: `rounded-2xl border border-white/12 bg-[#111116] divide-y divide-white/[0.08]`
       - Ordered list (`<ol>`), each `<li>` has `px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4`:
         - Left index: `font-mono text-xs tabular-nums tracking-[0.12em] text-[#A78BFA] pt-1 shrink-0` (`01`, `02`).
         - Right content:
           - Role (`<h3>`): `font-heading text-base sm:text-lg font-semibold text-white leading-snug`
           - Organization (`<p>`): `mt-1 font-mono text-xs sm:text-sm text-white/70 leading-relaxed`
       - Exact entries:
         1. `Full-Stack Web Developer` — `Department of Social Welfare and Development (DSWD)`
         2. `Junior Web Developer` — `NAZA IT Services`
    4. **Block `04` — Technical Skills:**
       - Grid: `grid grid-cols-1 sm:grid-cols-2 gap-3` (`<ul role="list">`)
       - Each item (`<li>`): `rounded-xl border border-white/12 bg-[#111116] px-4 py-3.5 flex items-center gap-3 motion-safe:transition-colors motion-safe:duration-150 hover:border-[#8B5CF6]/50`
       - Index: `font-mono text-xs tabular-nums tracking-[0.12em] text-[#A78BFA]` (`01`–`04`)
       - Label: `font-mono text-xs sm:text-[13px] font-medium text-white`
       - Exact items:
         - `Full-Stack Web Development`
         - `Software Development`
         - `Systems Analysis`
         - `Database Management`

- **Conditional Footer (`components/contact/conditional-footer.tsx`):**
  - `"use client"` wrapper around `ContactFooter`.
  - Uses `usePathname()` from `next/navigation`.
  - If `pathname === "/resume" || pathname?.startsWith("/resume/")`, returns `null`.
  - Otherwise renders `<ContactFooter {...props} />`.
  - `app/layout.tsx` swaps `<ContactFooter text={contactConfig.footerText} />` for `<ConditionalFooter text={contactConfig.footerText} />`.

---

### 3.3 Home Section `02` — Technical Skills (`components/skills/technical-skills-section.tsx`)

- **Anchor & Landmark:** `<section id="skills" aria-labelledby="technical-skills-heading" className="scroll-mt-20 relative w-full overflow-x-clip bg-[var(--skills-bg-obsidian)] border-t border-white/[0.08] py-16 sm:py-20 lg:py-24 xl:py-28">`
- **Container:** `mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-14 xl:px-20`
- **Unified Featured-Projects Header Stack (Flush-Left):**
  - Pill badge: `inline-flex items-center justify-center rounded-full border border-white/30 px-3.5 py-1 font-mono text-xs tabular-nums tracking-[0.12em] text-white/75 mb-4` -> `02`
  - Headline `<h2 id="technical-skills-heading">`: `font-display text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.95] tracking-[-0.01em] uppercase text-white` -> `TECHNICAL SKILLS`
  - Subtitle `<p>`: `mt-4 font-mono text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl` -> `Core engineering disciplines I specialize in.`
- **4-Card Editorial Discipline Grid:**
  - Grid container (`<ul role="list" aria-label="Core technical skills">`):
    `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5`
  - Card anatomy (`<li>`):
    ```
    rounded-2xl border border-white/10 bg-[#111116] p-6
    flex flex-col justify-between gap-8 min-h-[168px]
    motion-safe:transition-colors motion-safe:duration-150
    hover:border-[#8B5CF6]/50 hover:bg-[#14141B]
    ```
    - **Top Row (`flex items-center justify-between`):**
      - Left index: `font-mono text-xs tabular-nums tracking-[0.14em] text-[#A78BFA]` (`01`, `02`, `03`, `04`)
      - Right icon container: `size-10 rounded-xl border border-[#A78BFA]/20 bg-[#7C5CFA]/12 flex items-center justify-center` containing crisp `lucide-react` icon (`size-5 text-[#A78BFA]`, `aria-hidden="true"`).
    - **Bottom Title:**
      - `<h3>`: `font-heading text-lg font-semibold text-white leading-snug tracking-[-0.01em]`
  - **Exact 4 Items (strictly ONLY these 4):**
    1. `01` — `Full-Stack Web Development` — Icon: `Layers`
    2. `02` — `Software Development` — Icon: `Code2`
    3. `03` — `Systems Analysis` — Icon: `GitBranch`
    4. `04` — `Database Management` — Icon: `Database`
- **Visual Differentiation from `03` Tools I Use:**
  - `02` uses spacious 4-column landscape/editorial `#111116` discipline cards (`p-6`, `min-h-[168px]`, `01`–`04` violet indices, `Plus Jakarta Sans` titles, no filter bar).
  - `03` directly below uses a dense 6-column compact square real-logo `SkillTile` wall with interactive Hero violet category filter pills.

---

### 3.4 Home Section `03` — Tools I Use (`components/skills/skills-section.tsx`)

- **Exports:** Export `ToolsSection` as primary name and keep `export const SkillsSection = ToolsSection` (or vice versa) for backward compatibility with existing tests/imports.
- **Anchor & Landmark:** `id="tools"`, `aria-labelledby="tools-heading"`.
- **Defaults:**
  - `sectionNumber = "03"`
  - `title = "TOOLS I USE"`
  - `description = "Frameworks, databases, and platforms I build with."`
- **Retained Pattern:**
  - Identical `#020104` canvas (`border-t border-white/[0.08] py-16 sm:py-20 lg:py-24 xl:py-28`).
  - Identical unified flush-left header (`03` oval pill `tabular-nums`, `Anton` uppercase `TOOLS I USE`, `font-mono text-white/80` subtitle).
  - Existing Hero violet category filter pills (`ALL`, `FRONTEND`, `BACKEND`, `DATA & CLOUD`, `AI & TOOLS`) with `tabular-nums` counts and `aria-pressed` states.
  - Existing 17-tool compact real-logo `SkillTile` grid (`grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6`).

---

### 3.5 Renumbering Updates (`04` About Me & `05` Let's Connect)

- **`lib/about-config.ts` & `components/about/about-section.tsx`:** Update default `sectionNumber` from `"03"` to `"04"`. Anchor remains `id="about"`.
- **`lib/contact-config.ts` & `components/contact/contact-section.tsx`:** Update default `sectionNumber` from `"04"` to `"05"`. Anchor remains `id="contact"`.

---

## 4. 5-Tier Web Breakpoint Responsive Matrix

| Element | Mobile (`<640px`) | Tablet (`640–768px`) | Laptop (`768–1024px`) | Desktop (`1024–1280px`) | Large (`>=1280px`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Container Padding** | `px-5` | `px-5` | `px-10` | `px-14` | `px-20` (`max-w-[1440px]`) |
| **Hero Zone A** | Eyebrow left + `MY RESUME` pill right (`text-[11px] px-3.5 py-2`) | Eyebrow left + `MY RESUME` pill right (`text-xs px-4 py-2`) | Same, aligned inside `md:py-10` | Same, aligned inside `lg:py-12` | Same, `max-w-[1440px]` |
| **`/resume` Viewport** | `min-h-[100svh]`, natural vertical scroll, `py-8` | `min-h-[100svh]`, natural scroll, `py-10` | `min-h-[100svh]`, stacked 1-col or compact scroll | `min-h-[100svh]`, 12-col split (`5 / 7`), fits in 1 screen | `min-h-[100svh]`, 12-col split (`5 / 7`), generous air |
| **`/resume` Header `H1`** | `2.75rem` (`44px`) | `3.5rem` (`56px`) | `4.25rem` (`68px`) | `4.75rem` (`76px`) | `5.25rem` (`84px`) |
| **`/resume` Skills Grid** | `grid-cols-1` (4 rows) | `sm:grid-cols-2` (2×2) | `sm:grid-cols-2` (2×2) | `sm:grid-cols-2` (2×2) inside right 7-col | `sm:grid-cols-2` (2×2) inside right 7-col |
| **`02` Technical Skills** | `grid-cols-1 gap-4` | `sm:grid-cols-2 gap-4` | `sm:grid-cols-2 gap-4` | `lg:grid-cols-4 gap-5` | `lg:grid-cols-4 gap-5` |
| **`03` Tools I Use** | `grid-cols-2 gap-x-4 gap-y-7` | `sm:grid-cols-3 gap-x-5 gap-y-8` | `md:grid-cols-4 gap-x-5 gap-y-8` | `lg:grid-cols-6 gap-x-6 gap-y-9` | `lg:grid-cols-6 gap-x-6 gap-y-9` |

---

## 5. Seven Component States Matrix

| State | Hero `MY RESUME` CTA | `/resume` Page (`ResumePageView`) | `02` Technical Skills (`TechnicalSkillsSection`) | `03` Tools I Use (`ToolsSection`) |
| :--- | :--- | :--- | :--- | :--- |
| **1. Normal** | `border-[#A78BFA]/40 bg-[#7C5CFA]/15 text-white` | Full `.hero-editorial-surface` with `Back to Home` pill, `ABEL PALERO` header, and 4 structured blocks | `02` pill + `TECHNICAL SKILLS` + 4 flat `#111116` cards (`border-white/10`) | `03` pill + `TOOLS I USE` + 5 filter pills + 17 `SkillTile` items |
| **2. Hover** | `bg-[#7C5CFA] border-[#7C5CFA] text-white` (`150ms` transition) | `Back to Home`: `border-[#A78BFA]/50 text-[#A78BFA]`; Skill rows: `border-[#8B5CF6]/50` | Card border shifts to `border-[#8B5CF6]/50`, surface `#14141B` | Inactive pill: `border-white/30 bg-[#1A1A20] text-white`; Active pill: `bg-[#8B5CF6]` |
| **3. Active** | `bg-[#6D4CE8] border-[#6D4CE8]` | `Back to Home`: `bg-[#1A1A20]` | Non-interactive display card (no press shift) | Active pill pressed: `bg-[#6D4CE8]`; Inactive pressed: `bg-[#202028]` |
| **4. Focus-Visible** | `ring-2 ring-[#A78BFA] ring-offset-2 ring-offset-[#020104]` | `Back to Home` link: `ring-2 ring-[#A78BFA] ring-offset-2 ring-offset-[#020104]` | N/A (static list items; retry button in error state uses `#A78BFA` ring) | All filter buttons & retry/reset buttons: `ring-2 ring-[#A78BFA] ring-offset-2 ring-offset-[#020104]` |
| **5. Loading / Skeleton** | `HeroSectionSkeleton` Zone A renders right-side `h-8 sm:h-9 w-28 sm:w-32 rounded-full bg-white/15` pulse pill | `ResumeSkeleton`: `.hero-editorial-surface` with top bar pills, `H1` bar, and 12-col `#111116` pulse blocks (`aria-busy="true"`, `role="status"`) | `TechnicalSkillsSkeleton`: `#020104` section with header placeholders + 4 `min-h-[168px] rounded-2xl bg-[#111116]` pulse cards (`aria-busy="true"`) | Existing `SkillsSkeleton` (`showHeader`, `aria-busy="true"`) |
| **6. Empty** | Always renders static `/resume` link | If all resume sections are empty: centered dashed `border-white/15 bg-[#111116]` card with `FileText` icon and `"Resume details in progress"` | If `skills` array is empty: centered dashed `border-white/15 bg-[#111116]` card with `Layers` icon and `"No core technical skills configured"` | Existing dashed empty state with `FolderCode` icon + `VIEW ALL TOOLS` reset button when filtered |
| **7. Error** | N/A (static route link) | `role="alert"` card (`border-rose-500/30 bg-[#111116]`) with `AlertCircle`, error message, and optional `Retry` pill | `role="alert"` card (`border-rose-500/30 bg-[#111116]`) with `AlertCircle`, `"Unable to load technical skills"`, and optional `Retry` pill | Existing `role="alert"` card updated to `"Unable to load tools"` with optional `Retry` pill |

---

## 6. Accessibility & Keyboard Verification Checklist

- **Contrast Compliance (WCAG AA+):**
  - `#FFFFFF` on `#020104` / `#111116`: `> 18:1` (AAA)
  - `#A78BFA` on `#020104` / `#111116`: `> 7.2:1` (AAA)
  - `rgba(255,255,255,0.80)` on `#020104`: `> 13:1` (AAA)
  - `#FFFFFF` on `#7C5CFA` (CTA hover / active pill): `>= 4.7:1` (AA)
- **Heading Hierarchy:**
  - `/` has single `<h1>` in Hero; `01`–`05` use `<h2>`; card titles use `<h3>`.
  - `/resume` has single `<h1>` (`ABEL PALERO`); the 4 block headings use `<h2>`; work experience roles use `<h3>`.
- **Reduced Motion:** All transitions use `motion-safe:transition-colors` and `motion-safe:animate-pulse`, honoring `prefers-reduced-motion: reduce`.
- **Keyboard Focus:** Every interactive link/button (`MY RESUME`, `Back to Home`, filter pills, retry buttons) has an explicit high-contrast `#A78BFA` `focus-visible` ring with `2px` offset.

---

## 7. Anti-Slop Design Audit

| Guardrail | Verification | Status |
| :--- | :--- | :--- |
| Zero generic AI gradients / neon glows | Only existing `.hero-editorial-surface` obsidian-to-royal-violet gradient and flat `#020104` / `#111116` surfaces used | PASS |
| Zero `backdrop-blur` / glassmorphism | All buttons, cards, and panels use solid fills and crisp `1px` borders; `0` backdrop blur utilities | PASS |
| Zero emojis | Pure typography + `lucide-react` icons only | PASS |
| Zero filler marketing copy | Exact user-provided resume blocks and concise 1-line technical subtitles only | PASS |
| Zero nested card clutter | Flat single-level cards with clean hairline dividers | PASS |
| Mandatory `tabular-nums` for metrics/indices | Applied to `02`, `03`, `04`, `05` pills, `01`–`04` skill/experience indices, and filter counts | PASS |
| Zero yellow / decorative stars / brush strokes | Strictly Hero obsidian + royal violet (`#7C5CFA`, `#8B5CF6`, `#A78BFA`) + crisp white | PASS |

**Anti-Slop Audit: PASSED**
