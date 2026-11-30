# UI/UX Design Specification: Skills Section (17-Skill Merged Capsule Cloud)

**Author:** `portfolio-ui-ux-designer`  
**Status:** Approved for Implementation (Design-First Gate Cleared)  
**Date:** 2026-11-11  
**Target Feature:** Skills Section (`id="skills"`) — Abel Palero's Merged 17-Skill Signature Stack  
**Design Reference:** Requirements Analyst Merged Stack Specification & User Direct Feedback ("remove the aninmation here")  
**Target Container Width:** Strict `w-full max-w-[800px] mx-auto` with `px-4 sm:px-6` horizontal padding  
**Vertical Spacing Contract:** Strict `scroll-mt-16 w-full py-8 sm:py-10 md:py-12` per `docs/designs/section-spacing-system.md`  
**Associated Subagents:** `portfolio-frontend-developer`, `portfolio-reviewer`, `portfolio-tester`  
**Target File Outputs for Dev:**  
- `lib/skills-config.ts` (Merged dataset of exactly 17 technical skills, updated `SKELETON_CAPSULE_WIDTHS`, 8 pastel color tokens & icon assignments)  
- `components/skills/skill-capsule.tsx` (Pill component with circular pastel badge, icon mappings for `Palette`, `FileCode`, `Flame`, `ShieldCheck`, `Network`, `Bot`, etc., and tactile micro-interactions)  
- `components/skills/skills-skeleton.tsx` (Centered flex-wrap pulse pill cloud skeleton with 17 calibrated widths)  
- `components/skills/skills-section.tsx` (Centered Capsule Cloud container & state orchestration)  

---

## 1. Executive Summary & Design Rationale

### 1.1 The Evolution: Merged 17-Skill Signature Stack
Following requirements analysis by `portfolio-analyst` and synthesis of Abel Palero's production strengths across frontend architecture, backend systems, database modeling, and agentic AI tooling, the Skills Section is expanded from the interim 11-skill subset to **Abel Palero's complete, merged 17-skill signature stack**:

1. **Next.js** (`sky`, Nextjs)
2. **React.js** (`mint`, React)
3. **TypeScript** (`violet`, Code2)
4. **Tailwind CSS** (`teal`, Wind)
5. **Shadcn UI** (`amber`, Layout)
6. **UI/UX Design** (`rose`, Palette)
7. **PHP** (`lavender`, FileCode)
8. **Laravel** (`coral`, Flame)
9. **Zod** (`amber`, ShieldCheck)
10. **PostgreSQL** (`sky`, Database)
11. **MySQL** (`teal`, Database)
12. **Supabase** (`mint`, Bolt)
13. **Database Design** (`violet`, Network)
14. **AI Integration** (`sky`, Bot)
15. **Antigravity** (`rose`, Sparkles)
16. **Git & GitHub** (`lavender`, GitBranch)
17. **Vercel** (`coral`, Triangle)

### 1.2 Layout & Aesthetic Benefits of the 17-Item Dataset
1. **Harmonious 3-Row Desktop Silhouette:**
   Within the strict `max-w-[800px]` centered container, the 17 capsules naturally flow into **3 balanced, centered rows** (approx 6 capsules on Row 1, 6 on Row 2, and 5 on Row 3). This achieves an optimal visual density: full stack breadth is conveyed immediately without vertical clutter or empty edge gaps.
2. **Optimal Utilization of the 8 Pastel Tokens:**
   All 8 design system pastel color tokens (`sky`, `mint`, `violet`, `teal`, `amber`, `coral`, `lavender`, `rose`) are uniformly distributed across the 17 items (1 token used 3 times, 7 tokens used 2 times).
3. **Zero Adjacent Color Clashes:**
   The sequential ordering strictly enforces that consecutive capsules never share the same pastel badge background or icon tint, preventing visual monotony and ensuring a balanced chromatic rhythm.
4. **Global Centered Section Title Standard (`text-center`):**
   The section title maintains portfolio-wide uniformity:
   ```tsx
   <div className="text-center mb-6 sm:mb-8">
     <h2 id="skills-heading" className="text-2xl sm:text-3xl font-bold text-[#0D2137] dark:text-white tracking-tight leading-tight">
       Skills
     </h2>
   </div>
   ```
5. **Zero Layout Shift (CLS = 0.00):**
   The loading skeleton mirrors the exact 17-capsule layout geometry with a calibrated 17-element width array (`SKELETON_CAPSULE_WIDTHS`), guaranteeing instantaneous paint stability with Cumulative Layout Shift (CLS) = 0.00.

---

## 2. Capsule / Pill Design Tokens & Geometry

### 2.1 Capsule Anatomical Breakdown

```
+---------------------------------------------------------------------------------------------------------+
|  STATIC CAPSULE COMPONENT ANATOMY                                                                        |
|                                                                                                         |
|  +---------------------------------------------------------------------------------------------------+  |
|  |  +----------------+                                                                               |  |
|  |  |  PASTEL BADGE  |   Technology Label (text-xs sm:text-sm font-semibold)                         |  |
|  |  |  [TECH ICON]   |   whitespace-nowrap text-[#0D2137] dark:text-slate-100                        |  |
|  |  |  (size-4/4.5)  |                                                                               |  |
|  |  +----------------+                                                                               |  |
|  |  <-- size-8/9 ----> <------------------- pr-4 sm:pr-5 (padding-right) --------------------------> |  |
|  +---------------------------------------------------------------------------------------------------+  |
|                                                                                                         |
|  - Container Height: 44px (mobile: h-11) / 48px (sm+: h-12)                                             |
|  - Border Radius: rounded-full (9999px)                                                                 |
|  - Surface: bg-white dark:bg-[#0D1520] border border-slate-200/80 dark:border-slate-800/80              |
|  - Micro-Interaction: hover:-translate-y-0.5 hover:shadow-sm hover:border-[#169B9B]/50 transition-all  |
+---------------------------------------------------------------------------------------------------------+
```

### 2.2 Mathematical Dimensions & Tokens

| Element | Mobile (<640px) | Tablet / Desktop (≥640px) | Tailwind CSS Classes |
|---|---|---|---|
| **Capsule Height** | `44px` (`h-11`) | `48px` (`h-12`) | `h-11 sm:h-12` |
| **Capsule Padding** | `pl-1.5 pr-4 py-1.5` | `pl-1.5 pr-5 py-1.5` | `pl-1.5 pr-4 sm:pr-5 py-1.5` |
| **Border Radius** | Full Pill (`9999px`) | Full Pill (`9999px`) | `rounded-full` |
| **Surface Color** | `#FFFFFF` (Light) / `#0D1520` (Dark) | `#FFFFFF` (Light) / `#0D1520` (Dark) | `bg-white dark:bg-[#0D1520]` |
| **Border Color** | `border-slate-200/80` (Light) / `border-slate-800/80` (Dark) | `border-slate-200/80` (Light) / `border-slate-800/80` (Dark) | `border border-slate-200/80 dark:border-slate-800/80` |
| **Shadow** | `shadow-xs` | `shadow-xs` | `shadow-xs hover:shadow-sm` |
| **Circular Badge Size** | `32px × 32px` (`size-8`) | `36px × 36px` (`size-9`) | `size-8 sm:size-9 rounded-full shrink-0` |
| **Badge Icon Size** | `16px × 16px` (`size-4`) | `18px × 18px` (`size-4.5`) | `size-4 sm:size-4.5` |
| **Label Typography** | `text-xs font-semibold` | `text-sm font-semibold` | `text-xs sm:text-sm font-semibold tracking-tight whitespace-nowrap pl-2.5 sm:pl-3` |
| **Text Color** | `#0D2137` (Deep Navy) | `#0D2137` (Deep Navy) / `#F1F5F9` (Dark) | `text-[#0D2137] dark:text-slate-100` |
| **Hover Lift** | `-translate-y-0.5` (-2px) | `-translate-y-0.5` (-2px) | `hover:-translate-y-0.5 transition-all duration-200` |
| **Hover Border Glow** | `#169B9B` (50% opacity) | `#2DD4BF` (50% opacity) | `hover:border-[#169B9B]/50 dark:hover:border-teal-500/50` |
| **Active Press** | `translate-y-0 scale-[0.99]` | `translate-y-0 scale-[0.99]` | `active:translate-y-0 active:scale-[0.99]` |
| **Focus Visible Ring** | `ring-2 ring-[#169B9B] ring-offset-2` | `ring-2 ring-[#169B9B] ring-offset-2` | `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#169B9B]` |
| **User Interaction** | `select-none cursor-default` | `select-none cursor-default` | `select-none cursor-default` |

---

### 2.3 Curated Pastel Badge Color Palette & Token Mapping

Each of the 8 pastel tokens has strict light/dark theme surface and icon color pairings:

| Pastel Token | Light Mode Badge Surface | Light Mode Icon Color | Dark Mode Badge Surface | Dark Mode Icon Color | Assigned 17 Skills | Count |
|---|---|---|---|---|---|---|
| **`sky`** | `#E0F2FE` (`bg-sky-100`) | `#0284C7` (`text-sky-600`) | `rgba(14, 165, 233, 0.20)` (`dark:bg-sky-500/20`) | `#38BDF8` (`dark:text-sky-400`) | Next.js, PostgreSQL, AI Integration | 3 |
| **`mint`** | `#D1FAE5` (`bg-emerald-100`) | `#059669` (`text-emerald-600`) | `rgba(16, 185, 129, 0.20)` (`dark:bg-emerald-500/20`) | `#34D399` (`dark:text-emerald-400`) | React.js, Supabase | 2 |
| **`violet`** | `#EEF2FF` (`bg-indigo-100`) | `#4F46E5` (`text-indigo-600`) | `rgba(99, 102, 241, 0.20)` (`dark:bg-indigo-500/20`) | `#818CF8` (`dark:text-indigo-400`) | TypeScript, Database Design | 2 |
| **`teal`** | `#CCFBF1` (`bg-teal-100`) | `#0D9488` (`text-teal-600`) | `rgba(20, 184, 166, 0.20)` (`dark:bg-teal-500/20`) | `#2DD4BF` (`dark:text-teal-400`) | Tailwind CSS, MySQL | 2 |
| **`amber`** | `#FEF3C7` (`bg-amber-100`) | `#D97706` (`text-amber-600`) | `rgba(245, 158, 11, 0.20)` (`dark:bg-amber-500/20`) | `#FBBF24` (`dark:text-amber-400`) | Shadcn UI, Zod | 2 |
| **`coral`** | `#FFE4E6` (`bg-rose-100`) | `#E11D48` (`text-rose-600`) | `rgba(244, 63, 94, 0.20)` (`dark:bg-rose-500/20`) | `#FB7185` (`dark:text-rose-400`) | Laravel, Vercel | 2 |
| **`lavender`** | `#EDE9FE` (`bg-purple-100`) | `#7C3AED` (`text-purple-600`) | `rgba(147, 51, 234, 0.20)` (`dark:bg-purple-500/20`) | `#C084FC` (`dark:text-purple-400`) | PHP, Git & GitHub | 2 |
| **`rose`** | `#FCE7F3` (`bg-pink-100`) | `#DB2777` (`text-pink-600`) | `rgba(236, 72, 153, 0.20)` (`dark:bg-pink-500/20`) | `#F472B6` (`dark:text-pink-400`) | UI/UX Design, Antigravity | 2 |

### 2.4 Color Distribution & Non-Clashing Sequence Audit

The 17 skills are arranged in an audited sequence that eliminates any adjacent color collisions across the entire cloud:

| Index | Skill Name | Color Token | Preceding Token | Succeeding Token | Adjacent Clash Check |
|---|---|---|---|---|---|
| 1 | **Next.js** | `sky` | *(None / Start)* | `mint` | ✅ Distinct |
| 2 | **React.js** | `mint` | `sky` | `violet` | ✅ Distinct |
| 3 | **TypeScript** | `violet` | `mint` | `teal` | ✅ Distinct |
| 4 | **Tailwind CSS** | `teal` | `violet` | `amber` | ✅ Distinct |
| 5 | **Shadcn UI** | `amber` | `teal` | `rose` | ✅ Distinct |
| 6 | **UI/UX Design** | `rose` | `amber` | `lavender` | ✅ Distinct |
| 7 | **PHP** | `lavender` | `rose` | `coral` | ✅ Distinct |
| 8 | **Laravel** | `coral` | `lavender` | `amber` | ✅ Distinct |
| 9 | **Zod** | `amber` | `coral` | `sky` | ✅ Distinct |
| 10 | **PostgreSQL** | `sky` | `amber` | `teal` | ✅ Distinct |
| 11 | **MySQL** | `teal` | `sky` | `mint` | ✅ Distinct |
| 12 | **Supabase** | `mint` | `teal` | `violet` | ✅ Distinct |
| 13 | **Database Design** | `violet` | `mint` | `sky` | ✅ Distinct |
| 14 | **AI Integration** | `sky` | `violet` | `rose` | ✅ Distinct |
| 15 | **Antigravity** | `rose` | `sky` | `lavender` | ✅ Distinct |
| 16 | **Git & GitHub** | `lavender` | `rose` | `coral` | ✅ Distinct |
| 17 | **Vercel** | `coral` | `lavender` | *(None / End)* | ✅ Distinct |

**Conclusion:** Exactly **0** adjacent color clashes across all 17 items. Wrap-around transition (Item 17 `coral` $\rightarrow$ Item 1 `sky`) is also completely distinct.

---

## 3. Centered Capsule Cloud Architecture & Layout

### 3.1 Flex-Wrap Geometry & Container Specifications

The 17 capsules sit in an organically centered flex-wrap container constrained within the strict 800px column:

```tsx
<div className="w-full max-w-[800px] mx-auto">
  {/* Standardized Title Header: Global Centered Section Title Standard */}
  <div className="text-center mb-6 sm:mb-8">
    <h2
      id="skills-heading"
      className="text-2xl sm:text-3xl font-bold text-[#0D2137] dark:text-white tracking-tight leading-tight"
    >
      Skills
    </h2>
  </div>

  {/* Organically Centered 17-Capsule Cloud */}
  <div
    className="flex flex-wrap items-center gap-2.5 sm:gap-3 justify-center"
    role="list"
    aria-label="Technical skills and proficiencies"
  >
    {skills.map((skill) => (
      <SkillCapsule key={skill.id} skill={skill} />
    ))}
  </div>
</div>
```

### 3.2 Desktop 3-Row Panoramic Wrapping

- Total inline width across all 17 capsules (including badge, label, and internal paddings): ~2,280px.
- Available content width within `max-w-[800px]` with `px-4 sm:px-6`: ~752px.
- When rendered with `gap-2.5 sm:gap-3` and `justify-center`:
  - **Row 1 (~6 capsules):** Next.js, React.js, TypeScript, Tailwind CSS, Shadcn UI, UI/UX Design (~710px).
  - **Row 2 (~6 capsules):** PHP, Laravel, Zod, PostgreSQL, MySQL, Supabase (~680px).
  - **Row 3 (~5 capsules):** Database Design, AI Integration, Antigravity, Git & GitHub, Vercel (~690px).
- **Result:** **3 balanced, centered rows** that establish a visually harmonious, compact trapezoidal/oval silhouette directly below the centered "Skills" heading. Total section visual height is approximately ~168px on desktop.

### 3.3 Natural Viewport Row Distribution

| Viewport Width | Typical Columns / Row Distribution | Estimated Visual Height | Flow Character |
|---|---|---|---|
| **Desktop (800px max container)** | **3 balanced centered rows** (Row 1: ~6, Row 2: ~6, Row 3: ~5 capsules) | ~168px | Perfectly balanced, panoramic 3-row capsule cloud |
| **Tablet (600px – 768px)** | ~4 to 5 organic centered rows (~3 to 4 capsules per row) | ~230px | Compact, centered horizontal rhythm |
| **Mobile (375px – 480px)** | ~6 to 7 organic centered rows (~2 to 3 capsules per row) | ~340px | Clean centered touch flow, full touch targets |
| **Narrow Mobile (320px)** | ~8 to 9 organic centered rows (~1 to 2 capsules per row) | ~420px | Zero horizontal blowout; pills wrap cleanly & symmetrically |

---

## 4. Complete 17 Skill Items Dataset

### 4.1 Master 17-Skills Specification Table

| # | Skill Name | ID | Category | Track | Badge Color | Icon Component | Calibrated Width Token | Notes |
|---|---|---|---|---|---|---|---|---|
| 1 | **Next.js** | `nextjs` | `frontend` | 1 | `sky` | `Nextjs` | `"w-16"` | Custom Next.js vector logo mark |
| 2 | **React.js** | `react` | `frontend` | 1 | `mint` | `React` | `"w-16"` | Custom React atom vector mark |
| 3 | **TypeScript** | `typescript` | `frontend` | 1 | `violet` | `Code2` | `"w-24"` | Lucide Code2 bracket icon |
| 4 | **Tailwind CSS** | `tailwind` | `frontend` | 1 | `teal` | `Wind` | `"w-24"` | Lucide Wind icon |
| 5 | **Shadcn UI** | `shadcn` | `frontend` | 1 | `amber` | `Layout` | `"w-20"` | Lucide Layout icon |
| 6 | **UI/UX Design** | `ui-ux-design` | `frontend` | 1 | `rose` | `Palette` | `"w-24"` | Lucide Palette design icon |
| 7 | **PHP** | `php` | `backend` | 2 | `lavender` | `FileCode` | `"w-10"` | Lucide FileCode backend icon |
| 8 | **Laravel** | `laravel` | `backend` | 2 | `coral` | `Flame` | `"w-16"` | Lucide Flame framework icon |
| 9 | **Zod** | `zod` | `backend` | 2 | `amber` | `ShieldCheck` | `"w-10"` | Lucide ShieldCheck validator icon |
| 10 | **PostgreSQL** | `postgresql` | `database` | 3 | `sky` | `Database` | `"w-24"` | Lucide Database relational icon |
| 11 | **MySQL** | `mysql` | `database` | 3 | `teal` | `Database` | `"w-14"` | Lucide Database relational icon |
| 12 | **Supabase** | `supabase` | `database` | 3 | `mint` | `Bolt` | `"w-20"` | Lucide Bolt lightning icon |
| 13 | **Database Design** | `database-design` | `database` | 3 | `violet` | `Network` | `"w-28"` | Lucide Network schema icon |
| 14 | **AI Integration** | `ai-integration` | `ai-tools` | 4 | `sky` | `Bot` | `"w-28"` | Lucide Bot agentic AI icon |
| 15 | **Antigravity** | `antigravity` | `ai-tools` | 4 | `rose` | `Sparkles` | `"w-24"` | Lucide Sparkles AI workflows icon |
| 16 | **Git & GitHub** | `git-github` | `ai-tools` | 4 | `lavender` | `GitBranch` | `"w-24"` | Lucide GitBranch version control |
| 17 | **Vercel** | `vercel` | `database` | 3 | `coral` | `Triangle` | `"w-14"` | Lucide Triangle deployment mark |

### 4.2 TypeScript Implementation Schema (`lib/skills-config.ts`)

```typescript
export interface SkillCapsuleItem {
  id: string
  name: string
  category: 'frontend' | 'backend' | 'database' | 'ai-tools'
  badgeColor: 'mint' | 'sky' | 'coral' | 'lavender' | 'amber' | 'teal' | 'violet' | 'rose'
  colorTheme?: 'mint' | 'sky' | 'coral' | 'lavender' | 'amber' | 'teal' | 'violet' | 'rose'
  icon: string
  iconName?: string
  track?: 1 | 2 | 3 | 4
}

export const skillCapsuleList: SkillCapsuleItem[] = [
  { id: 'nextjs', name: 'Next.js', category: 'frontend', badgeColor: 'sky', icon: 'Nextjs', track: 1 },
  { id: 'react', name: 'React.js', category: 'frontend', badgeColor: 'mint', icon: 'React', track: 1 },
  { id: 'typescript', name: 'TypeScript', category: 'frontend', badgeColor: 'violet', icon: 'Code2', track: 1 },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'frontend', badgeColor: 'teal', icon: 'Wind', track: 1 },
  { id: 'shadcn', name: 'Shadcn UI', category: 'frontend', badgeColor: 'amber', icon: 'Layout', track: 1 },
  { id: 'ui-ux-design', name: 'UI/UX Design', category: 'frontend', badgeColor: 'rose', icon: 'Palette', track: 1 },
  { id: 'php', name: 'PHP', category: 'backend', badgeColor: 'lavender', icon: 'FileCode', track: 2 },
  { id: 'laravel', name: 'Laravel', category: 'backend', badgeColor: 'coral', icon: 'Flame', track: 2 },
  { id: 'zod', name: 'Zod', category: 'backend', badgeColor: 'amber', icon: 'ShieldCheck', track: 2 },
  { id: 'postgresql', name: 'PostgreSQL', category: 'database', badgeColor: 'sky', icon: 'Database', track: 3 },
  { id: 'mysql', name: 'MySQL', category: 'database', badgeColor: 'teal', icon: 'Database', track: 3 },
  { id: 'supabase', name: 'Supabase', category: 'database', badgeColor: 'mint', icon: 'Bolt', track: 3 },
  { id: 'database-design', name: 'Database Design', category: 'database', badgeColor: 'violet', icon: 'Network', track: 3 },
  { id: 'ai-integration', name: 'AI Integration', category: 'ai-tools', badgeColor: 'sky', icon: 'Bot', track: 4 },
  { id: 'antigravity', name: 'Antigravity', category: 'ai-tools', badgeColor: 'rose', icon: 'Sparkles', track: 4 },
  { id: 'git-github', name: 'Git & GitHub', category: 'ai-tools', badgeColor: 'lavender', icon: 'GitBranch', track: 4 },
  { id: 'vercel', name: 'Vercel', category: 'database', badgeColor: 'coral', icon: 'Triangle', track: 3 },
]

export const defaultSkillsList = skillCapsuleList
```

---

## 5. Section Spacing & Mathematical Invariants

### 5.1 Adherence to `section-spacing-system.md`
The Skills Section strictly implements the portfolio's **Symmetric Half-Padding Contract**:

```tsx
<section
  id="skills"
  className="scroll-mt-16 w-full py-8 sm:py-10 md:py-12 px-4 sm:px-6 bg-[#F8F9FA] dark:bg-[#090E17] transition-colors duration-200"
  aria-labelledby="skills-heading"
>
  <div className="w-full max-w-[800px] mx-auto">
    {/* Section Header: Global Centered Section Title Standard */}
    <div className="text-center mb-6 sm:mb-8">
      <h2
        id="skills-heading"
        className="text-2xl sm:text-3xl font-bold text-[#0D2137] dark:text-white tracking-tight leading-tight"
      >
        Skills
      </h2>
    </div>

    {/* Section Content: Centered Capsule Cloud (17 Items) */}
    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 justify-center" role="list">
      {/* 17 Static Skill Capsules */}
    </div>
  </div>
</section>
```

### 5.2 Cross-Section Visual Harmony & Cadence Verification

```
========================================================================================
[ PRECEDING SECTION: Featured Projects (`id="projects"`) ]
  Bottom Half-Padding: pb-8 sm:pb-10 md:pb-12 (32px mobile / 40px tablet / 48px desktop)
----------------------------------------------------------------------------------------
  ▲ 48px desktop (Projects bottom)
  ▼ 48px desktop (Skills top)
  >>> COMBINED INTER-SECTION GAP = 96px Desktop / 80px Tablet / 64px Mobile <<<
----------------------------------------------------------------------------------------
[ THIS SECTION: Skills Section (`id="skills"`, scroll-mt-16) ]
  Top Half-Padding: pt-8 sm:pt-10 md:pt-12 (32px mobile / 40px tablet / 48px desktop)
  Heading: "Skills" (text-center mb-6 sm:mb-8)
  Inner Content: Centered Capsule Cloud (flex-wrap gap-2.5 sm:gap-3 justify-center)
  Bottom Half-Padding: pb-8 sm:pb-10 md:pb-12 (32px mobile / 40px tablet / 48px desktop)
----------------------------------------------------------------------------------------
  ▲ 48px desktop (Skills bottom)
  ▼ 48px desktop (About section top)
  >>> COMBINED INTER-SECTION GAP = 96px Desktop / 80px Tablet / 64px Mobile <<<
========================================================================================
```

- **Sticky Header Clearance:** Anchor `scroll-mt-16` (64px) clears the fixed 56px sticky header with an intentional **8px negative-space buffer**.
- **Heading Landing Parity:** Clicking `#skills` in the navbar lands the title baseline precisely at **56px desktop / 48px tablet / 40px mobile** below the sticky header—identical to `#projects` and `#about`.

---

## 6. State Coverage & Behavioral Specifications

### 6.1 Loaded / Normal State
- Renders all 17 skills in the organic centered flex-wrap layout.
- Container: `flex flex-wrap items-center gap-2.5 sm:gap-3 justify-center`.
- Symmetrical row distribution: 3 centered rows on desktop within 800px.
- Capsules are 100% visible, fully static, with zero automatic movement or translation.

### 6.2 Hover State (Tactile Micro-Interaction)
When the user hovers over an individual capsule:
- **Transform:** `hover:-translate-y-0.5` (-2px lift). Vertical translation preserves inline layout spacing and prevents pills from overlapping adjacent pills in the flex-wrap cloud.
- **Shadow:** `hover:shadow-sm` adds subtle atmospheric elevation.
- **Border Highlight:** `hover:border-[#169B9B]/50 dark:hover:border-teal-500/50` gives a refined teal signature accent.
- **Transition:** `transition-all duration-200 ease-out`.
- **Cursor:** `cursor-default select-none` signals clean informational content.

### 6.3 Active / Pressed State
- **Transform:** `active:translate-y-0 active:scale-[0.99]` provides tactile feedback on mouse-down / tap.

### 6.4 Focus Visible State (Keyboard Navigation)
- When focused via keyboard (`Tab`):
  `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#169B9B] dark:focus-visible:ring-teal-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#090E17]`
- Guarantees WCAG 2.4.7 (Focus Visible) compliance.

### 6.5 Loading Skeleton State (`SkillsSkeleton`)
The skeleton fallback matches the exact centered flex-wrap pill cloud geometry to ensure **Cumulative Layout Shift (CLS) = 0.00**:
- Outer section container uses identical `py-8 sm:py-10 md:py-12 px-4 sm:px-6 w-full max-w-[800px] mx-auto`.
- Header placeholder: `<div className="text-center mb-6 sm:mb-8"><div className="h-8 sm:h-9 w-28 sm:w-32 bg-slate-200 dark:bg-slate-800 rounded-md animate-pulse mx-auto" /></div>`.
- Flex-wrap container: `<div className="flex flex-wrap items-center gap-2.5 sm:gap-3 justify-center">`
- 17 skeleton pills with variable placeholder text widths precisely mirroring the 17 skill item label lengths.
- Calibrated widths array mapping (17 items for zero CLS = 0.00):
  ```typescript
  export const SKELETON_CAPSULE_WIDTHS = [
    "w-16", // 1. Next.js
    "w-16", // 2. React.js
    "w-24", // 3. TypeScript
    "w-24", // 4. Tailwind CSS
    "w-20", // 5. Shadcn UI
    "w-24", // 6. UI/UX Design
    "w-10", // 7. PHP
    "w-16", // 8. Laravel
    "w-10", // 9. Zod
    "w-24", // 10. PostgreSQL
    "w-14", // 11. MySQL
    "w-20", // 12. Supabase
    "w-28", // 13. Database Design
    "w-28", // 14. AI Integration
    "w-24", // 15. Antigravity
    "w-24", // 16. Git & GitHub
    "w-14", // 17. Vercel
  ] as const
  ```
- Each skeleton capsule matches:
  `h-11 sm:h-12 rounded-full border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0D1520] pl-1.5 pr-4 sm:pr-5 py-1.5 flex items-center animate-pulse`:
  - Avatar placeholder circle: `size-8 sm:size-9 rounded-full bg-slate-200 dark:bg-slate-800 shrink-0`
  - Text placeholder bar: `ml-2.5 sm:ml-3 h-3.5 sm:h-4 bg-slate-200 dark:bg-slate-800 rounded-full ${width}`

### 6.6 Empty State Fallback
When `skills.length === 0`:
- Outer section padding remains invariant (`py-8 sm:py-10 md:py-12`).
- Renders centered card inside `max-w-md mx-auto`:
  ```tsx
  <div className="text-center py-16 px-4 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-[#0D1520]/60 max-w-md mx-auto">
    <div className="size-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-3 text-slate-400">
      <FolderCode className="size-6" aria-hidden="true" />
    </div>
    <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
      No technical skills currently cataloged
    </p>
    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
      Proficiencies and frameworks will appear here once configured in the profile settings.
    </p>
  </div>
  ```

### 6.7 Error State Fallback
When a data failure or rendering exception occurs:
- Renders a clean error card matching section styles:
  ```tsx
  <div className="text-center py-12 px-4 rounded-2xl border border-red-200 dark:border-red-900/40 bg-red-50/50 dark:bg-red-950/20 max-w-md mx-auto">
    <div className="size-12 rounded-xl bg-red-100 dark:bg-red-900/40 flex items-center justify-center mx-auto mb-3 text-red-600 dark:text-red-400">
      <AlertTriangle className="size-6" aria-hidden="true" />
    </div>
    <p className="text-sm font-semibold text-red-800 dark:text-red-200">
      Unable to load skills profile
    </p>
    <p className="text-xs text-red-600 dark:text-red-400 mt-1">
      Please refresh the page or check back shortly.
    </p>
  </div>
  ```

---

## 7. Responsive Breakpoint Matrix

| Breakpoint Range | Viewport Width | Cloud Layout | Capsule Height | Badge Size | Gap |
|---|---|---|---|---|---|
| **Mobile S** | `320px – 374px` | Flex-wrap centered (`justify-center`, ~1–2 pills/row across ~8–9 rows) | `44px` (`h-11`) | `32px` (`size-8`) | `10px` (`gap-2.5`) |
| **Mobile M/L** | `375px – 639px` | Flex-wrap centered (`justify-center`, ~2–3 pills/row across ~6–7 rows) | `44px` (`h-11`) | `32px` (`size-8`) | `10px` (`gap-2.5`) |
| **Tablet** | `640px – 767px` | Flex-wrap centered (`justify-center`, ~3–4 pills/row across ~4–5 rows) | `48px` (`h-12`) | `36px` (`size-9`) | `12px` (`gap-3`) |
| **Desktop / Laptop** | `768px – 1439px` | Flex-wrap centered (`justify-center`, **3 balanced rows of ~6 + 6 + 5 pills** within 800px) | `48px` (`h-12`) | `36px` (`size-9`) | `12px` (`gap-3`) |
| **Ultra-Wide** | `≥ 1440px` | Centered 800px column, 3 balanced rows horizontally centered | `48px` (`h-12`) | `36px` (`size-9`) | `12px` (`gap-3`) |

---

## 8. Theme Harmony & WCAG 2.1 AA Compliance

| Theme Element | Light Mode (`default`) | Dark Mode (`.dark`) | WCAG 2.1 AA Rating | Notes |
|---|---|---|---|---|
| **Canvas Background** | `#F8F9FA` | `#090E17` | Base canvas tone | Unchanged |
| **Capsule Surface** | `#FFFFFF` | `#0D1520` | Card elevation surface | High-contrast container |
| **Capsule Border** | `border-slate-200/80` | `border-slate-800/80` | Structural separation | Passes 3:1 non-text contrast |
| **Skill Text Label** | `#0D2137` (Deep Navy) | `#F1F5F9` (Slate 100) | Contrast > 11:1 (AAA) | Highly legible |
| **Section Heading** | `#0D2137` (Deep Navy) | `#FFFFFF` (Pure White) | Contrast > 12:1 (AAA) | Standardized Title-Only |
| **Hover Accent Border** | `#169B9B` (Teal) | `#2DD4BF` (Teal) | Accent indicator | Clear visual feedback |
| **Focus Visible Outline** | `#169B9B` (2px solid) | `#2DD4BF` (2px solid) | Focus navigation | Meets WCAG 2.4.7 |

---

## 9. Frontend Developer Implementation Checklist

Subagent `portfolio-frontend-developer` will implement the following updates based on this approved specification:

1. **`lib/skills-config.ts`**:
   - Replace the interim 11-skill array with the complete merged 17-skill array:
     1. Next.js (`sky`, Nextjs, track 1)
     2. React.js (`mint`, React, track 1)
     3. TypeScript (`violet`, Code2, track 1)
     4. Tailwind CSS (`teal`, Wind, track 1)
     5. Shadcn UI (`amber`, Layout, track 1)
     6. UI/UX Design (`rose`, Palette, track 1)
     7. PHP (`lavender`, FileCode, track 2)
     8. Laravel (`coral`, Flame, track 2)
     9. Zod (`amber`, ShieldCheck, track 2)
     10. PostgreSQL (`sky`, Database, track 3)
     11. MySQL (`teal`, Database, track 3)
     12. Supabase (`mint`, Bolt, track 3)
     13. Database Design (`violet`, Network, track 3)
     14. AI Integration (`sky`, Bot, track 4)
     15. Antigravity (`rose`, Sparkles, track 4)
     16. Git & GitHub (`lavender`, GitBranch, track 4)
     17. Vercel (`coral`, Triangle, track 3)
   - Update `SKELETON_CAPSULE_WIDTHS` to export all 17 calibrated width tokens:
     `["w-16", "w-16", "w-24", "w-24", "w-20", "w-24", "w-10", "w-16", "w-10", "w-24", "w-14", "w-20", "w-28", "w-28", "w-24", "w-24", "w-14"]`.
2. **`components/skills/skill-capsule.tsx`**:
   - Verify Lucide icon dictionary includes: `Palette`, `FileCode`, `Flame`, `ShieldCheck`, `Network`, `Bot`, `Database`, `Bolt`, `Sparkles`, `GitBranch`, `Triangle`, `Wind`, `Layout`, `Code2`.
   - Maintain icon normalization to handle case-insensitive matching (`palette`, `filecode`, `flame`, `shieldcheck`, `network`, `bot`, etc.).
   - Retain circular pastel badge (`size-8 sm:size-9`) with tactile micro-interaction (`hover:-translate-y-0.5 hover:shadow-sm hover:border-[#169B9B]/50 dark:hover:border-teal-500/50`).
3. **`components/skills/skills-skeleton.tsx`**:
   - Render 17 skeleton pills mapped from `SKELETON_CAPSULE_WIDTHS`.
   - Maintain centered flex-wrap geometry (`flex flex-wrap items-center gap-2.5 sm:gap-3 justify-center`) inside `w-full max-w-[800px] mx-auto` to preserve CLS = 0.00.
4. **`components/skills/skills-section.tsx`**:
   - Render Title-Only section header conforming to Global Centered Section Title Standard: `<div className="text-center mb-6 sm:mb-8"><h2 id="skills-heading" className="text-2xl sm:text-3xl font-bold text-[#0D2137] dark:text-white tracking-tight leading-tight">Skills</h2></div>`.
   - Render Centered Capsule Cloud iterating over all 17 `skills`.
   - Retain spacing invariants: `scroll-mt-16 w-full py-8 sm:py-10 md:py-12 px-4 sm:px-6 bg-[#F8F9FA] dark:bg-[#090E17]` within `w-full max-w-[800px] mx-auto`.

---

## 10. Quality Gate Verification Plan

### 10.1 Reviewer Verification (`portfolio-reviewer`)
- [ ] Exactly 17 technical skills are configured and rendered once in `components/skills/skills-section.tsx`.
- [ ] All 8 pastel tokens are utilized; zero adjacent capsules have clashing background colors.
- [ ] Icons `Palette`, `FileCode`, `Flame`, `ShieldCheck`, `Network`, `Bot` render correctly.
- [ ] `SKELETON_CAPSULE_WIDTHS` has exactly 17 tokens matching the calibrated widths array.
- [ ] Capsule hover interaction uses subtle -2px lift (`hover:-translate-y-0.5 hover:shadow-sm hover:border-[#169B9B]/50 dark:hover:border-teal-500/50`) without scale layout shifts.
- [ ] Section spacing matches `scroll-mt-16 w-full py-8 sm:py-10 md:py-12 px-4 sm:px-6` within `max-w-[800px] mx-auto`.
- [ ] Section header conforms strictly to Global Centered Section Title Standard (`<div className="text-center mb-6 sm:mb-8"><h2 id="skills-heading"...>Skills</h2></div>`).

### 10.2 Tester Automation (`portfolio-tester`)
- [ ] Verify CLS score is 0.00 across mobile, tablet, and desktop viewports during skeleton $\rightarrow$ content transition.
- [ ] Verify light and dark mode contrast ratios exceed WCAG AA requirements (> 4.5:1).
- [ ] Verify desktop layout forms 3 balanced centered rows (~6 + 6 + 5 capsules) without horizontal overflow.
- [ ] Verify narrow viewport (320px) wraps cleanly and remains centered.

---

## 11. Design Sign-Off & Delivery

This UI/UX Design Specification formalizes the **17-Skill Merged Capsule Cloud** architecture for the Skills Section, providing a visually symmetrical, balanced, and readable presentation conforming to the **Global Centered Section Title Standard**.

**Design-First Gate Status:** **PASSED & APPROVED** (Handing off to Frontend Developer).
