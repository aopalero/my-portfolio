# UI/UX Design Specification: Hero Background Color & Gradient Blend Update

**Author:** `[04] UI/UX Designer Agent` (`portfolio-ui-ux-designer`)  
**Status:** Ready for Implementation (Design-First Gate — Phase 4/7)  
**Date:** 2026-11-30  
**Target Feature:** Hero Editorial Surface Background & Token Harmony  
**Visual Reference:** Attached Reference Image (`obsidian` left field $\rightarrow$ `royal violet` right atmospheric glow)  
**Affected Implementation Files (for Frontend Developer):**
- [app/globals.css](file:///c:/aopalero/my-portfolio/app/globals.css#L88-L186) (Primary — hero tokens & `.hero-editorial-surface` gradient layers)
- [components/hero/hero-section.tsx](file:///c:/aopalero/my-portfolio/components/hero/hero-section.tsx#L86-L90) (Minor — tokenize focus ring offset; zero content/layout changes)
- [components/hero/hero-portrait.tsx](file:///c:/aopalero/my-portfolio/components/hero/hero-portrait.tsx#L45-L65) (Minor — verify/tokenize fallback card background; zero content/layout changes)

---

## 1. User Flows & Information Architecture

### 1.1 Scope & Strict Invariants
This update is a **surface color and atmospheric gradient refinement** scoped exclusively to the Hero section (`.hero-editorial-surface`).

- **Zero Content Mutation (BR-01):** All copy (eyebrow, `h1` display headline, tagline, contact metadata), portrait imagery (`/images/hero-portrait.png`), DOM structure, typography scale, spacing, and responsive geometry remain **100% unchanged**.
- **Theme Isolation (NFR-03 / BR-04):** Global light (`:root`) and dark (`.dark`) theme tokens and all downstream sections (`FeaturedProjectsSection`, `SkillsSection`, `AboutSection`, `ContactSection`) remain untouched.

### 1.2 Primary User Journeys

| Journey | Entry / Trigger | Visual & Interactive Experience | Exit / Next State |
| :--- | :--- | :--- | :--- |
| **J1 — First-Impression Landing (Desktop `>= 768px`)** | Visitor opens `/` on tablet, laptop, or desktop. | Eye anchors on crisp `#FFFFFF` typography over deep obsidian (`#030305`) on the left, then glides smoothly across dark indigo/plum mid-tones into an atmospheric royal-violet halo (`#4D3C89` / `#5A489B`) framing the right-anchored portrait. | Visitor scrolls into `FeaturedProjectsSection` across a controlled dark-indigo bottom seam. |
| **J2 — First-Impression Landing (Mobile `< 768px`)** | Visitor opens `/` on mobile viewport. | Top stacked text zones sit on solid obsidian (`#030305`) for maximum legibility, transitioning downward through indigo/plum into a soft royal-violet glow behind the bottom-anchored portrait. | Visitor scrolls vertically to projects. |
| **J3 — Contact Link Interaction** | Visitor hovers or tabs (`Tab`) onto a linked contact item in Zone C (`line.href`). | Link transitions smoothly (`200ms`) from `#FFFFFF` to luminous soft lavender (`--hero-accent-primary: #C4B5FD`) with a `2px` focus ring and obsidian ring offset (`--hero-bg-obsidian`). | Opens external/contact target (`noopener noreferrer`). |
| **J4 — Loading & Portrait Fallback** | `isLoading={true}` or portrait `onError`. | Skeleton renders on the identical `.hero-editorial-surface` gradient (zero flash). Fallback monogram card renders on `bg-[var(--hero-bg-obsidian)]/80` with `#C4B5FD` monogram initials and `#DDD6F3` role label. | Hydrated hero or clean monogram fallback. |

---

## 2. Component Hierarchy, Wireframe Layout & Reusable Primitives

### 2.1 Component Hierarchy (Unchanged Structure)
```text
HeroSection (section.hero-editorial-surface — full-bleed w-full)
└── Container (max-w-[1440px] mx-auto flex-1 flex-col justify-between)
    ├── Zone A: Top Utility Row (Monospace Eyebrow — #FFFFFF)
    ├── Zone B: Editorial Display Core (h1 Display + Monospace Tagline — #FFFFFF)
    ├── Zone C: Bottom-Left Attribution Metadata (Contact Lines — #FFFFFF / hover #C4B5FD)
    └── Zone D: HeroPortrait (Bottom-Anchored Cutout or Fallback Monogram Card)
```

### 2.2 Desktop Gradient & Color-Zone Wireframe (`>= 768px`)
```text
+======================================================================================+
| 0%          20%          38%     48%      60%       72%        86%              100% |
| #030305     #030305      #030305 #08070F  #141026   #241C42    #3A2D69       #4D3C89 |
| [SOLID OBSIDIAN TEXT FIELD]     [SMOOTH INDIGO/PLUM FEATHER]  [ROYAL VIOLET + HALO] |
|                                                                                      |
|  LET'S BUILD                                                       (Soft Radial Glow |
|  SOMETHING GREAT                                                    86% 28% peak     |
|                                                                     rgba(90,72,155)) |
|  FULL-STACK                                                                          |
|  DEVELOPER                                                           [  PORTRAIT  ]  |
|  CLEAN ARCHITECTURE. SCALABLE CODE. REAL IMPACT.                     [  CUTOUT    ]  |
|                                                                      [  ANCHORED  ]  |
|  0854-365-899                                                        [  AT BOTTOM ]  |
|  yourwebsite.com                                                     [  BASELINE  ]  |
+======================================================================================+
  ▲ Angle: 104deg keeps upper-right luminous royal violet while bottom-right stays
    grounded darker indigo-violet for a clean seam into FeaturedProjectsSection.
```

### 2.3 Mobile Vertical Gradient Wireframe (`< 768px`)
```text
+------------------------------------------+
| 0%   #030305  Zone A: Eyebrow            |
|               Zone B: Display Headline   |
|               & Tagline                  |
| 44%  #030305  Zone C: Contact Metadata   |
| 56%  #08070F  --- smooth vertical ---    |
| 68%  #141026  --- indigo feather  ---    |
| 80%  #241C42      [   PORTRAIT    ]      |
| 92%  #3A2D69      [  CUTOUT WITH  ]      |
| 100% #4D3C89      [  RADIAL HALO  ]      |
+------------------------------------------+
```

### 2.4 Reusable Primitives Preserved
- `.hero-editorial-surface` utility class in [app/globals.css](file:///c:/aopalero/my-portfolio/app/globals.css) remains the single source of truth for both `HeroSection` and `HeroSectionSkeleton`.
- All numeric contact strings retain `tabular-nums` (`line.isNumeric && "tabular-nums"`).
- No backdrop blur, no emoji icons, no nested card clutter, and no additional network assets (pure CSS gradients).

---

## 3. Visual Tokens & Accessibility Notes

### 3.1 Hero Color Token Specification (`:root` in `app/globals.css`)

| Token | Previous Value | New Value | Role / Usage |
| :--- | :--- | :--- | :--- |
| `--hero-bg-obsidian` | `#030305` | `#030305` | Base canvas & left/top high-contrast typography field |
| `--hero-bg-shadow-indigo` | *(new)* | `#08070F` | Subtle obsidian-to-indigo buffer stop (eliminates banding) |
| `--hero-bg-deep-indigo` | `#05161D` (`--hero-bg-abyss`) | `#141026` | Mid-dark indigo transition bridge |
| `--hero-bg-dusk-plum` | *(new)* | `#241C42` | Rich plum-indigo midtone across center-right |
| `--hero-bg-royal-mid` | `#0C4B5C` (`--hero-bg-cyan-mid`) | `#3A2D69` | Grounded royal-violet shoulder behind portrait |
| `--hero-bg-royal-violet` | `#32D3E8` (`--hero-bg-cyan-glow`) | `#4D3C89` | Luminous right-edge royal violet |
| `--hero-ink-primary` | `#FFFFFF` | `#FFFFFF` | Primary typography (eyebrow, `h1`, tagline, contact text) |
| `--hero-ink-muted` | `#D6EAF0` | `#DDD6F3` | Lavender-tinted off-white for fallback role metadata |
| `--hero-accent-primary` | `#32D3E8` | `#C4B5FD` | Interactive link hover, focus ring, and fallback monogram ink |

> [!NOTE]
> Deprecated cyan-only tokens (`--hero-bg-abyss`, `--hero-bg-cyan-mid`, `--hero-bg-cyan-glow`, `--hero-accent-cyan`) are removed; codebase verification confirmed zero external references outside `app/globals.css`.

### 3.2 Authoritative CSS Gradient Specification

```css
:root {
  /* ...existing global tokens untouched... */
  --hero-bg-obsidian: #030305;
  --hero-bg-shadow-indigo: #08070F;
  --hero-bg-deep-indigo: #141026;
  --hero-bg-dusk-plum: #241C42;
  --hero-bg-royal-mid: #3A2D69;
  --hero-bg-royal-violet: #4D3C89;
  --hero-ink-primary: #FFFFFF;
  --hero-ink-muted: #DDD6F3;
  --hero-accent-primary: #C4B5FD;
}

.hero-editorial-surface {
  background-color: var(--hero-bg-obsidian);
  background-image:
    radial-gradient(
      90% 52% at 50% 82%,
      rgba(90, 72, 155, 0.44) 0%,
      rgba(58, 45, 105, 0.26) 38%,
      rgba(20, 16, 38, 0.12) 64%,
      rgba(3, 3, 5, 0) 84%
    ),
    linear-gradient(
      180deg,
      var(--hero-bg-obsidian) 0%,
      var(--hero-bg-obsidian) 44%,
      var(--hero-bg-shadow-indigo) 56%,
      var(--hero-bg-deep-indigo) 68%,
      var(--hero-bg-dusk-plum) 80%,
      var(--hero-bg-royal-mid) 92%,
      var(--hero-bg-royal-violet) 100%
    );
  color: var(--hero-ink-primary);
}

@media (min-width: 768px) {
  .hero-editorial-surface {
    background-image:
      radial-gradient(
        58% 72% at 86% 28%,
        rgba(90, 72, 155, 0.48) 0%,
        rgba(58, 45, 105, 0.30) 36%,
        rgba(20, 16, 38, 0.14) 62%,
        rgba(3, 3, 5, 0) 82%
      ),
      linear-gradient(
        104deg,
        var(--hero-bg-obsidian) 0%,
        var(--hero-bg-obsidian) 38%,
        var(--hero-bg-shadow-indigo) 48%,
        var(--hero-bg-deep-indigo) 60%,
        var(--hero-bg-dusk-plum) 72%,
        var(--hero-bg-royal-mid) 86%,
        var(--hero-bg-royal-violet) 100%
      );
  }
}
```

### 3.3 Typography & Spacing (Locked — No Changes)
- **Display Font:** `var(--font-display)` (`Anton`), `clamp(3.5rem, 9.4vw, 8.75rem)`, `leading-[0.88]`, `tracking-[-0.01em]`.
- **Mono Utility Font:** `var(--font-mono)` (`JetBrains Mono`), `11px`–`13px`, `tracking-[0.14em]` (eyebrow & contact), `tracking-[0.04em]`–`[0.08em]` (tagline).
- **Container & Padding:** `max-w-[1440px]`, `px-5 pt-7 pb-0 md:px-10 md:py-10 lg:px-14 xl:px-20 lg:py-12`.

### 3.4 WCAG Contrast Verification Matrix

| Foreground Token | Background Stop | Contrast Ratio | WCAG Rating |
| :--- | :--- | :---: | :--- |
| `--hero-ink-primary` (`#FFFFFF`) | `--hero-bg-obsidian` (`#030305`) | **20.61 : 1** | **AAA** (`>= 7:1`) |
| `--hero-ink-primary` (`#FFFFFF`) | `--hero-bg-deep-indigo` (`#141026`) | **18.55 : 1** | **AAA** (`>= 7:1`) |
| `--hero-ink-primary` (`#FFFFFF`) | `--hero-bg-dusk-plum` (`#241C42`) | **15.91 : 1** | **AAA** (`>= 7:1`) |
| `--hero-ink-primary` (`#FFFFFF`) | `--hero-bg-royal-violet` (`#4D3C89`) | **9.04 : 1** | **AAA** (`>= 7:1`) |
| `--hero-ink-primary` (`#FFFFFF`) | Radial Glow Peak (`#5A489B`) | **7.41 : 1** | **AAA** (`>= 7:1`) |
| `--hero-ink-muted` (`#DDD6F3`) | `--hero-bg-obsidian` (`#030305`) | **14.71 : 1** | **AAA** (`>= 7:1`) |
| `--hero-ink-muted` (`#DDD6F3`) | Radial Glow Peak (`#5A489B`) | **5.29 : 1** | **AA** (`>= 4.5:1`) |
| `--hero-accent-primary` (`#C4B5FD`) | `--hero-bg-obsidian` (`#030305`) | **11.16 : 1** | **AAA** (`>= 7:1`) |
| `--hero-accent-primary` (`#C4B5FD`) | `--hero-bg-royal-violet` (`#4D3C89`) | **4.90 : 1** | **AA** (`>= 4.5:1`) |

---

## 4. Interactive States & Responsive Behavior

### 4.1 Component State Matrix

| State | Visual Specification | Implementation Notes |
| :--- | :--- | :--- |
| **Default** | Obsidian-to-royal-violet gradient; white typography; bottom-anchored portrait with neutral obsidian drop-shadow (`rgba(3,3,5,0.75)`). | Pure CSS gradients; `CLS = 0`. |
| **Hover (Contact Link)** | Text color shifts to `--hero-accent-primary` (`#C4B5FD`) over `200ms`. | Already wired via `hover:text-[var(--hero-accent-primary)]`. |
| **Focus-Visible (Keyboard)** | `2px` ring in `--hero-accent-primary` (`#C4B5FD`), `2px` offset in `var(--hero-bg-obsidian)` (`#030305`), `rounded-sm`. | Update `focus-visible:ring-offset-[#030305]` $\rightarrow$ `focus-visible:ring-offset-[var(--hero-bg-obsidian)]` in [hero-section.tsx](file:///c:/aopalero/my-portfolio/components/hero/hero-section.tsx#L89). |
| **Loading (`isLoading={true}`)** | `HeroSectionSkeleton` renders on `.hero-editorial-surface` with neutral translucent white skeleton bars (`bg-white/12`, `bg-white/15`, `bg-white/[0.08]`). | Zero color mismatch or hydration flash; respects `motion-safe:animate-pulse`. |
| **Empty (`contactLines.length === 0` / no `tagline`)** | Conditional blocks omit cleanly without collapsing vertical rhythm (`justify-between` keeps Zone A anchored top and Zone B centered). | Existing conditional rendering preserved. |
| **Error (Portrait `onError` / missing `src`)** | Monogram fallback card renders on `bg-[var(--hero-bg-obsidian)]/80`, `border-white/15`, monogram box with `ring-[var(--hero-accent-primary)]/35`, initials in `#C4B5FD`, name in `#FFFFFF`, role in `#DDD6F3`. | Update `bg-[#030305]/80` $\rightarrow$ `bg-[var(--hero-bg-obsidian)]/80` in [hero-portrait.tsx](file:///c:/aopalero/my-portfolio/components/hero/hero-portrait.tsx#L50). |
| **Reduced Motion** | `prefers-reduced-motion: reduce` disables pulse and hover scale transitions cleanly. | Existing rule in `app/globals.css` untouched. |

### 4.2 Responsive Breakpoint Behavior

| Breakpoint | Viewport Range | Gradient Direction & Focal Behavior |
| :--- | :--- | :--- |
| **Mobile** | `< 768px` (e.g., `375px`, `430px`) | Vertical `180deg` obsidian (`0%–44%`) $\rightarrow$ royal violet (`100%`) + bottom-centered radial glow (`90% 52% at 50% 82%`). Keeps all stacked text over `#030305`. |
| **Tablet** | `768px` – `1023px` | Switches to horizontal `104deg` blend + upper-right radial glow (`58% 72% at 86% 28%`). Text column (`md:max-w-[64%]`) sits cleanly over `#030305`–`#141026` (`>= 18.5:1` contrast). |
| **Laptop** | `1024px` – `1439px` | Identical `104deg` multi-stop horizontal blend; full-bleed surface frames the `1440px` inner container with luminous royal-violet atmosphere behind the right portrait. |
| **Desktop / Ultra-Wide** | `>= 1440px` (`1920px+`) | Percentage-based radial & linear stops scale proportionally across full-bleed `w-full` without vertical banding, seam clipping, or off-center glow drift. |

---

## 5. Frontend Developer Handoff Checklist

1. **Edit [app/globals.css](file:///c:/aopalero/my-portfolio/app/globals.css#L88-L186):**
   - Replace lines 88–95 (`--hero-*` tokens) with the 9 tokens in Section 3.1.
   - Replace lines 148–186 (`.hero-editorial-surface` mobile and `@media (min-width: 768px)` rules) with the exact CSS in Section 3.2.
   - Do **not** alter any non-hero tokens in `:root` or `.dark`.
2. **Edit [components/hero/hero-section.tsx](file:///c:/aopalero/my-portfolio/components/hero/hero-section.tsx#L89):**
   - Change `focus-visible:ring-offset-[#030305]` to `focus-visible:ring-offset-[var(--hero-bg-obsidian)]`.
   - Do **not** alter copy, headings, tagline, contact lines, or layout classes.
3. **Edit [components/hero/hero-portrait.tsx](file:///c:/aopalero/my-portfolio/components/hero/hero-portrait.tsx#L50):**
   - Change `bg-[#030305]/80` to `bg-[var(--hero-bg-obsidian)]/80`.
   - Keep `drop-shadow-[0_20px_44px_rgba(3,3,5,0.75)]` as-is (obsidian-neutral, harmonizes with the new palette).
4. **Verification:**
   - Run `npm run lint` and `npm run build` (must pass with zero errors/warnings).
   - Visually verify desktop (`1280px`, `1440px`, `1920px`), tablet (`768px`), and mobile (`375px`) in both light and dark themes, plus keyboard focus state and portrait fallback state.
