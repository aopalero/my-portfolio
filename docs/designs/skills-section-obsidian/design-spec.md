# Design Specification: Skills Section — Editorial Obsidian Redesign & Projects Color Sync

- **Feature Slug:** `skills-section-obsidian`
- **Author:** UI/UX Designer Agent (`portfolio-ui-ux-designer`)
- **Status:** Ready for Frontend Implementation
- **Anti-Slop Audit:** `PASSED`
- **Target Files (Implementation Scope):**
  - `app/globals.css` (Token sync: `--projects-bg-obsidian` + new `--skills-*` tokens)
  - `components/projects/featured-projects-section.tsx` (`focus-visible:ring-offset-[#020104]` sync)
  - `components/skills/skills-section.tsx` (Editorial obsidian layout + category filters)
  - `components/skills/skill-tile.tsx` (New square obsidian icon tile component)
  - `components/skills/skills-skeleton.tsx` (Dark obsidian skeleton matching 6-column tile wall)
  - `components/skills/index.ts` (Export `SkillTile` + preserve existing exports)

---

## 1. Visual Objective & Editorial Continuity

This specification establishes two coordinated refinements to unify the vertical scroll narrative across the Hero (`#020104`), Featured Projects (`01`), and Skills & Tools (`02`) sections:

1. **Featured Projects Color Sync (`#020104`):** Eliminate the subtle seam between Hero (`#020104`) and Featured Projects (`#0A0A0C`) by synchronizing `--projects-bg-obsidian` and all focus-ring offsets to `#020104`.
2. **Skills Section Editorial Wall ("TOOLS I USE" Reference Pattern):** Transform `SkillsSection` from a light-mode 2-column card list into a full-bleed obsidian editorial wall featuring:
   - Flush-left header stack (`02` oval pill, condensed uppercase `Anton` display title, lavender editorial subtitle).
   - Organic top-right `#D8F832` lime brushstroke SVG accent (decorative, `aria-hidden="true"`).
   - Compact `#D8F832`-accented editorial category filter bar (`ALL`, `FRONTEND`, `BACKEND`, `DATA & CLOUD`, `AI & TOOLS`) defaulting to `ALL`.
   - 6-column responsive square dark icon tile grid (`SkillTile`) displaying all 17 approved skills from `lib/skills-config.ts` with uppercase labels anchored cleanly below each tile.

---

## 2. Design Tokens & Color Contrast Verification

### 2.1 CSS Custom Properties (`app/globals.css`)

Update `:root` in `app/globals.css`:

```css
/* Updated Featured Projects token — exact match with --hero-bg-obsidian */
--projects-bg-obsidian: #020104;

/* New Skills Section Editorial Obsidian tokens */
--skills-bg-obsidian: #020104;
--skills-tile-bg: #141418;
--skills-tile-bg-hover: #1A1A20;
--skills-tile-border: rgba(255, 255, 255, 0.08);
--skills-tile-border-hover: rgba(255, 255, 255, 0.25);
--skills-subtitle-lavender: #A78BFA;
--skills-accent-lime: #D8F832;
```

### 2.2 Featured Projects Focus Offset Sync

In `components/projects/featured-projects-section.tsx`:
- Update legend filter button focus offset from `focus-visible:ring-offset-[#0A0A0C]` to `focus-visible:ring-offset-[#020104]`.

### 2.3 WCAG AA/AAA Contrast Matrix

| Element | Foreground | Background | Ratio | Compliance |
| :--- | :--- | :--- | :---: | :--- |
| Section Headline (`SKILLS & TOOLS`) | `#FFFFFF` | `#020104` | `20.8:1` | WCAG AAA |
| Editorial Subtitle | `#A78BFA` | `#020104` | `7.65:1` | WCAG AAA (`>= 7:1`) |
| Section Number Pill (`02`) | `rgba(255,255,255,0.75)` | `#020104` | `11.4:1` | WCAG AAA |
| Skill Tile Label (Uppercase) | `rgba(255,255,255,0.90)` | `#020104` | `16.5:1` | WCAG AAA |
| Active Filter Pill Text | `#020104` | `#D8F832` | `17.2:1` | WCAG AAA |
| Inactive Filter Pill Text | `rgba(255,255,255,0.75)` | `#141418` | `10.5:1` | WCAG AAA |
| Focus Ring (`#D8F832`) | `#D8F832` | `#020104` | `17.2:1` | WCAG AAA (Non-text `>= 3:1`) |

### 2.4 Skill Icon Badge Palette (Obsidian-Calibrated, Zero Glow)

Maps each `SkillBadgeColor` from `lib/skills-config.ts` to crisp, flat dark-surface icon badges inside the `#141418` square tile:

| `badgeColor` | Badge Container Classes | Icon Stroke/Fill Class |
| :--- | :--- | :--- |
| `mint` | `bg-emerald-500/15 border border-emerald-400/20` | `text-emerald-300` |
| `sky` | `bg-sky-500/15 border border-sky-400/20` | `text-sky-300` |
| `coral` | `bg-rose-500/15 border border-rose-400/20` | `text-rose-300` |
| `lavender` | `bg-purple-500/15 border border-purple-400/20` | `text-purple-300` |
| `amber` | `bg-amber-500/15 border border-amber-400/20` | `text-amber-300` |
| `teal` | `bg-cyan-500/15 border border-cyan-400/20` | `text-cyan-300` |
| `cyan` | `bg-cyan-500/15 border border-cyan-400/20` | `text-cyan-300` |
| `violet` | `bg-indigo-500/15 border border-indigo-400/20` | `text-indigo-300` |
| `rose` | `bg-pink-500/15 border border-pink-400/20` | `text-pink-300` |

---

## 3. Architecture & Component Hierarchy

```text
<section id="skills" aria-labelledby="skills-heading">   (bg-[var(--skills-bg-obsidian)] border-t border-white/[0.08] relative overflow-x-clip)
└── <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-14 xl:px-20">
    ├── Zone A: Header Row (relative)
    │   ├── Flush-Left Header Stack (flex flex-col items-start text-left)
    │   │   ├── Oval Pill: "02" (font-mono text-xs tabular-nums)
    │   │   ├── <h2 id="skills-heading">SKILLS & TOOLS</h2> (font-display Anton)
    │   │   └── <p>Technologies & tools I build with.</p> (text-[#A78BFA] italic)
    │   └── Top-Right Lime Brushstroke SVG (hidden sm:block, aria-hidden="true", #D8F832)
    │
    ├── Zone B: Editorial Category Filter Bar (role="group" aria-label="Filter skills by category")
    │   ├── Filter Pill: ALL (17) [default aria-pressed="true"]
    │   ├── Filter Pill: FRONTEND (6)
    │   ├── Filter Pill: BACKEND (3)
    │   ├── Filter Pill: DATA & CLOUD (5)
    │   ├── Filter Pill: AI & TOOLS (3)
    │   └── <p className="sr-only" aria-live="polite" aria-atomic="true">...</p>
    │
    └── Zone C: Square Icon Tile Grid (role="list" aria-label="Technical skills")
        └── SkillTile × N (17 items when ALL active)
            ├── Square Obsidian Tile (aspect-square rounded-2xl bg-[#141418] border border-white/[0.08])
            │   └── Centered Icon Badge (size-12 sm:size-14 rounded-xl)
            │       └── SkillIconRenderer (size-6 sm:size-7)
            └── Centered Uppercase Skill Name (mt-3 text-xs sm:text-[13px] font-semibold uppercase)
```

---

## 4. Detailed Zone Specifications

### 4.1 Section Canvas & Editorial Axis

- **Element:** `<section id="skills" aria-labelledby="skills-heading">`
- **Classes:** `scroll-mt-20 relative w-full overflow-x-clip bg-[var(--skills-bg-obsidian)] border-t border-white/[0.08] py-16 sm:py-20 lg:py-24 xl:py-28`
- **Inner Container:** `mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-14 xl:px-20`
- **Alignment:** Identical container width and horizontal padding scale as `HeroSection` and `FeaturedProjectsSection`.

### 4.2 Zone A: Flush-Left Header Stack & Top-Right Lime Brush Accent

- **Wrapper:** `relative flex flex-col items-start text-left mb-8 sm:mb-10 lg:mb-12`
- **Section Number Pill (`sectionNumber = "02"`):**
  - `inline-flex items-center justify-center rounded-full border border-white/30 px-3.5 py-1 font-mono text-xs tabular-nums tracking-[0.12em] text-white/75 mb-4`
- **Display Headline (`title = "SKILLS & TOOLS"`):**
  - `font-display text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.95] tracking-[-0.01em] uppercase text-white max-w-full sm:max-w-[72%]`
  - Respects `title` prop override when explicitly provided.
- **Lavender Editorial Subtitle (`description = "Technologies & tools I build with."`):**
  - `mt-3.5 sm:mt-4 font-sans italic text-sm sm:text-base lg:text-lg leading-relaxed tracking-[0.01em] text-[#A78BFA] max-w-2xl`
  - Respects `description` prop override; omits element if `description === ""`.
- **Top-Right Lime Brush Accent (Decorative Inline SVG):**
  - Hidden on narrow mobile (`<640px`) so it never collides with wrapped header text; visible from `sm` (`640px+`) upward.
  - Wrapper classes: `hidden sm:block pointer-events-none select-none absolute top-2 lg:top-4 right-0 w-40 md:w-52 lg:w-64 xl:w-72 text-[#D8F832]`
  - Lightweight organic brushstroke SVG (`aria-hidden="true"`, `focusable="false"`):
    ```tsx
    <svg
      viewBox="0 0 280 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className="w-full h-auto"
    >
      <path
        d="M12 34.5C58 24.2 128 15.8 198 14.5C226 14 252 15.2 269 17.8C272.4 18.3 274 21.8 271.2 23.6C255 33.8 214 31.2 178 33.4C121 36.8 66 43.4 20 46.2C11.4 46.7 6.2 35.8 12 34.5Z"
        fill="currentColor"
      />
      <path
        d="M44 19.5C94 12.4 162 7.6 226 8.2C236 8.3 245 9.4 251 10.8C253.5 11.4 253.2 14.4 250.6 14.8C194 16.2 118 20.5 47 25.4C41.8 25.8 39.8 20.1 44 19.5Z"
        fill="currentColor"
        fillOpacity="0.88"
      />
    </svg>
    ```
  - Zero blur filters, zero drop shadows, zero CSS animations.

### 4.3 Zone B: Editorial Category Filter Bar

- **Container:** `mb-8 sm:mb-10 lg:mb-12`
- **Button Group:** `role="group" aria-label="Filter skills by category"` with `flex flex-wrap items-center gap-2 sm:gap-2.5`
- **Filter Definitions (mapped to `SkillItem.category` in `lib/skills-config.ts`):**

| Filter ID | Label | `category` Value | Skill Count (`tabular-nums`) |
| :--- | :--- | :--- | :---: |
| `all` | `ALL` | `null` (default active) | `17` |
| `frontend` | `FRONTEND` | `"frontend"` | `6` |
| `backend` | `BACKEND` | `"backend"` | `3` |
| `database` | `DATA & CLOUD` | `"database"` | `5` |
| `ai-tools` | `AI & TOOLS` | `"ai-tools"` | `3` |

- **Button Classes (Shared):**
  - `inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.1em] cursor-pointer select-none motion-safe:transition-colors motion-safe:duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8F832] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020104]`
- **Active Pill (`aria-pressed="true"`):**
  - `border-[#D8F832] bg-[#D8F832] text-[#020104] font-semibold`
  - Count span: `tabular-nums text-[11px] text-[#020104]/75`
- **Inactive Pill (`aria-pressed="false"`):**
  - `border-white/15 bg-[#141418] text-white/75 hover:border-white/30 hover:bg-[#1A1A20] hover:text-white active:bg-[#202028]`
  - Count span: `tabular-nums text-[11px] text-white/45`
- **Toggle Behavior:** Clicking `ALL` resets to `null`; clicking an already-active category pill toggles back to `ALL` (`null`).
- **Screen Reader Announcement:**
  - `<p className="sr-only" aria-live="polite" aria-atomic="true">` announcing e.g. `"Showing all 17 skills"` or `"Showing 6 skills in Frontend"`.

### 4.4 Zone C: Square Icon Tile Grid (`SkillTile`)

- **Grid Container (`role="list" aria-label="Technical skills"`):**
  - `grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-7 sm:gap-x-5 sm:gap-y-8 lg:gap-x-6 lg:gap-y-9`
- **Tile Item Wrapper (`<div role="listitem" className="group flex flex-col items-center">`):**
  - **Square Tile Box (`tabIndex={0}` for keyboard inspectability):**
    - `w-full aspect-square rounded-2xl bg-[var(--skills-tile-bg)] border border-white/[0.08] flex items-center justify-center motion-safe:transition-colors motion-safe:duration-150 group-hover:border-white/25 group-hover:bg-[var(--skills-tile-bg-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8F832] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020104]`
    - **Centered Icon Badge:**
      - `size-12 sm:size-14 rounded-xl flex items-center justify-center` + `badgeColorStyles[colorKey]` (Section 2.4).
      - **Icon (`SkillIconRenderer`):** `size-6 sm:size-7` (`aria-hidden="true"`). Reuse the existing `NextjsIcon`, `ReactIcon`, `DockerIcon`, and `lucide-react` icon map so all 17 skills render crisp vector marks.
  - **Skill Name Label (Directly Beneath Square Tile):**
    - `mt-3 text-center font-sans text-xs sm:text-[13px] font-semibold uppercase tracking-[0.06em] leading-snug text-white/90 group-hover:text-white motion-safe:transition-colors motion-safe:duration-150`
- **Complete 17-Skill Inventory Mapping (`lib/skills-config.ts`):**
  - Row 1 (6): `NEXT.JS`, `REACT.JS`, `TYPESCRIPT`, `TAILWIND CSS`, `SHADCN UI`, `UI/UX DESIGN`
  - Row 2 (6): `PHP`, `LARAVEL`, `ZOD`, `POSTGRESQL`, `MYSQL`, `SUPABASE`
  - Row 3 (5): `DATABASE DESIGN`, `AI INTEGRATION`, `ANTIGRAVITY`, `GIT & GITHUB`, `VERCEL`

---

## 5. 5-Tier Responsive Layout Matrix

| Breakpoint Tier | Viewport Width | Container Padding | Header & Brush Accent | Filter Bar | Tile Grid Columns & Gaps |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Mobile** | `< 640px` | `px-5` | Full-width header stack; lime brush hidden (`hidden sm:block`) to prevent text collision | Wrapping pill row (`gap-2`) | `grid-cols-2`, `gap-x-4 gap-y-7`, icon badge `size-12` |
| **Tablet** | `640px – 767px` (`sm`) | `px-5` | Header `max-w-[72%]`; lime brush visible top-right (`w-40`) | Single/wrapping pill row (`gap-2.5`) | `grid-cols-3`, `gap-x-5 gap-y-8`, icon badge `size-14` |
| **Laptop** | `768px – 1023px` (`md`) | `px-10` | Header `max-w-[72%]`; lime brush `w-52` | Single horizontal pill row | `grid-cols-4`, `gap-x-5 gap-y-8`, icon badge `size-14` |
| **Desktop** | `1024px – 1279px` (`lg`) | `px-14` | Header `max-w-[72%]`; lime brush `w-64` | Single horizontal pill row | `grid-cols-6`, `gap-x-6 gap-y-9`, icon badge `size-14` |
| **Large** | `>= 1280px` (`xl`) | `px-20` (`max-w-[1440px]`) | Header `max-w-[72%]`; lime brush `w-72` | Single horizontal pill row | `grid-cols-6`, `gap-x-6 gap-y-9`, icon badge `size-14` |

---

## 6. Component State Specifications (All 7 Required States)

### 6.1 Normal (Default)
- Full `#020104` canvas with top hairline divider (`border-t border-white/[0.08]`).
- `ALL` filter pill active (`#D8F832` fill, `#020104` ink); all 17 skills rendered in the 6-column square tile grid.
- Tiles sit at rest on `#141418` with `border-white/[0.08]` and centered icon badge; uppercase label at `text-white/90`.

### 6.2 Hover
- **Skill Tile:** Smooth 150ms color transition to `bg-[#1A1A20]` and `border-white/25`; label brightens from `text-white/90` to `text-white`. No scale-jump or neon shadow glow.
- **Inactive Filter Pill:** Transitions to `border-white/30 bg-[#1A1A20] text-white`.
- **Active Filter Pill:** Maintains crisp `#D8F832` surface with subtle `hover:bg-[#E4FF5C]`.

### 6.3 Active (Pressed)
- **Filter Pill:** Crisp tactile state `active:bg-[#202028]` (inactive) or `active:bg-[#C7E628]` (active).
- **Skill Tile:** Static display tile (`cursor-default`), maintains stable geometry with no layout shift.

### 6.4 Focus-Visible (Keyboard Navigation)
- All interactive controls (filter pills, retry button, keyboard-focusable tiles) display an unmistakable high-contrast ring:
  - `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8F832] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020104]`
- Logical Tab order: Category filter pills (`ALL` -> `AI & TOOLS`) -> Skill tiles in reading order.

### 6.5 Loading / Skeleton (`SkillsSkeleton`)
- Rendered when `isLoading={true}` on `SkillsSection` (`aria-busy="true"`).
- Matches exact obsidian canvas (`bg-[var(--skills-bg-obsidian)] border-t border-white/[0.08] py-16 sm:py-20 lg:py-24 xl:py-28`) and `max-w-[1440px]` container so zero CLS occurs upon hydration.
- **Header Skeleton:** Oval pill (`h-6 w-12 rounded-full bg-white/[0.06]`), display headline bar (`h-12 sm:h-14 lg:h-16 w-64 sm:w-80 rounded-lg bg-white/[0.08]`), subtitle bar (`mt-4 h-5 w-60 sm:w-72 rounded bg-white/[0.06]`).
- **Filter Bar Skeleton:** 5 pill placeholders (`h-8 w-16..28 rounded-full bg-white/[0.06]`).
- **Tile Grid Skeleton:** 12 square tile skeletons (`grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-7 sm:gap-x-5 sm:gap-y-8 lg:gap-x-6 lg:gap-y-9`):
  - Square card: `w-full aspect-square rounded-2xl bg-[#141418] border border-white/[0.08] flex items-center justify-center` containing `size-12 sm:size-14 rounded-xl bg-white/[0.08] motion-safe:animate-pulse`.
  - Label bar below: `mt-3 h-3.5 w-20 rounded bg-white/[0.07] motion-safe:animate-pulse`.
- Includes `role="status" aria-label="Loading technical skills"` and `<span className="sr-only">Loading technical skills...</span>`.

### 6.6 Empty State
- Triggered when `skills` dataset is empty (`length === 0`) or a selected category filter yields 0 items.
- Container: `max-w-md mx-auto rounded-2xl border border-dashed border-white/15 bg-[#141418] py-14 px-6 text-center`
- Icon: `FolderCode` (`size-6 text-white/60`) inside `size-12 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center mx-auto mb-4`.
- Primary copy: `text-sm font-semibold text-white` — `"No skills found in this category"` (if filtered) or `"No technical skills currently cataloged"` (if dataset empty).
- Secondary copy: `text-xs text-white/65 mt-1.5 leading-relaxed` — `"Try selecting another category or reset to view the full stack."`
- Recovery CTA (when filtered): Button `"VIEW ALL SKILLS"` styled with `mt-5 inline-flex items-center rounded-full border border-[#D8F832] bg-[#D8F832] px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#020104]`.

### 6.7 Error State
- Triggered when optional `error?: string | null` prop is truthy.
- Container: `max-w-md mx-auto rounded-2xl border border-rose-500/30 bg-[#141418] py-12 px-6 text-center` with `role="alert"`.
- Icon: `AlertCircle` (`size-6 text-rose-300`) inside `size-12 rounded-xl bg-rose-500/15 border border-rose-400/20 flex items-center justify-center mx-auto mb-4`.
- Primary copy: `text-sm font-semibold text-white` — `"Unable to load technical skills"`.
- Error detail: `text-xs text-white/70 mt-1.5 leading-relaxed` — renders `error` message.
- Optional Retry button (if `onRetry` provided): `mt-5 inline-flex items-center rounded-full border border-white/25 bg-white/[0.06] px-4 py-1.5 font-mono text-xs uppercase tracking-[0.1em] text-white hover:border-white/40 hover:bg-white/[0.12] focus-visible:ring-2 focus-visible:ring-[#D8F832] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020104]`.

---

## 7. Props & Backward Compatibility Contract

`SkillsSection` retains full compatibility with existing callers (`app/page.tsx`, tests) while adding editorial defaults:

```ts
export interface SkillsSectionProps {
  config?: SkillsConfig
  skills?: SkillItem[]
  isLoading?: boolean
  error?: string | null
  onRetry?: () => void
  className?: string
  title?: string        // Default: "SKILLS & TOOLS"
  description?: string  // Default: "Technologies & tools I build with."
  sectionNumber?: string // Default: "02"
  pauseOnHover?: boolean // Kept for backward compatibility (no-op)
}
```

- **Data resolution order:** `skills ?? config?.skills ?? defaultSkillsList` (ensures custom `skills` prop, custom `config.skills`, or default 17-item `skillCapsuleList` all work cleanly).
- Keep `SkillCapsule`, `SkillCard`, `SkillPill` exports in `components/skills/index.ts` alongside the new `SkillTile` export so no downstream imports break.

---

## 8. Anti-Slop Design Audit

| Guardrail | Verification | Status |
| :--- | :--- | :---: |
| Zero generic AI gradients / neon glows | Solid `#020104` canvas, solid `#141418` tiles, flat vector SVG brush (`#D8F832`), zero `drop-shadow` glow | PASS |
| Zero `backdrop-blur` / glassmorphism | Zero `backdrop-blur-*` utilities anywhere in section, tiles, filters, or skeleton | PASS |
| Zero emojis | Pure Lucide + custom brand SVGs; zero emoji characters in labels or copy | PASS |
| Zero filler marketing copy | Concise editorial subtitle (`"Technologies & tools I build with."`) and factual skill names | PASS |
| Zero nested card clutter | Single flat square tile containing only the centered icon mark; text label sits cleanly outside below | PASS |
| Mandatory `tabular-nums` for metrics | Applied to `02` section number pill and all category filter counts | PASS |
| Reduced motion compliance | All hover/pulse transitions gated with `motion-safe:` | PASS |
| 5-Tier Breakpoint Standard | Explicit Mobile, Tablet, Laptop, Desktop, Large specifications | PASS |
| All 7 Component States | Normal, Hover, Active, Focus-Visible, Loading/Skeleton, Empty, Error fully defined | PASS |

**Anti-Slop Audit: PASSED**
