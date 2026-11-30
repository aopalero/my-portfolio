# UI/UX Design Specification: Hero Section Reference Layout, Color & Portrait Integration

**Author:** UI/UX Designer Agent (`portfolio-ui-ux-designer`)  
**Status:** Approved for Implementation (Design-First Gate: PASSED)  
**Date:** 2026-11-30  
**Revision:** 2.1 (Inward Portrait Composition & Radial Spotlight Alignment)  
**Target Feature:** Hero Section Layout, Color Palette & Portrait Integration  
**Primary Portrait Asset:** `/images/hero-profile.png` (transparent PNG cutout, lavender jacket)

---

## 1. Executive Summary & Design Invariants

This design specification defines the refined editorial hero layout, color harmony, typography, and inward portrait composition for the portfolio hero section while strictly enforcing minimalism and user-approved constraints:

1. **Zero Content Mutation:** All core portfolio copy (Eyebrow, Headline, Tagline, Attribution Metadata) remains 100% intact.
2. **4-Zone Editorial Architecture:**
   - **Zone A (Top Utility Row):** Eyebrow-only (`LET'S BUILD` / `SOMETHING GREAT` aligned top-left). The top-right lime asterisk/flower SVG is **REMOVED** to eliminate decorative clutter.
   - **Zone B (Display Core):** Flush-left axis with a clean 2-line stacked uppercase display headline (`FULL-STACK` / `DEVELOPER`) followed by an uppercase monospace tagline (`CLEAN ARCHITECTURE. SCALABLE CODE. REAL IMPACT.`). The cursive `"Portfolio"` script text and purple brushstroke pill are **REMOVED**.
   - **Zone C (Attribution Metadata):** Bottom-left monospace contact details (`ABEL PALERO`, `aopalero@gmail.com`) formatted with `tabular-nums`.
   - **Zone D (Portrait):** Bottom-anchored transparent PNG cutout (`/images/hero-profile.png`, lavender jacket), center-bottom aligned (`object-contain object-bottom`, `items-center`) within its responsive Zone D container across all viewports. On `< md` (`< 768px`), Zone D sits centered at the bottom. On `md+` (`>= 768px`), Zone D shifts inward from the right edge (`md:right-[4%]`, `lg:right-[7%]`, `xl:right-[9%]`) so the portrait center lands at ~71%–74% across the hero container, leaving ~9%–13% luminous royal violet breathing room on the far right and eliminating the empty dark void between headline and portrait.
3. **Color Harmony & Atmospheric Lighting:**
   - Deep obsidian field on the left (`#020104` to `#080410`) guarantees maximum typographic contrast and readability.
   - Diagonal gradient (`.hero-editorial-surface`) feathers into rich royal violet and plum (`#3B206E` to `#543499`) on the right.
   - Desktop radial spotlight focal point in `app/globals.css` is shifted inward from `at 85% 35%` to `at 78% 35%` (`rgba(125, 78, 225, 0.45)` on `md+`, `rgba(112, 66, 201, 0.40)` on `< md`) so the royal violet halo frames the inward-shifted portrait evenly and harmonizes naturally with the lavender jacket in `/images/hero-profile.png`.
   - Chartreuse lime accent (`#D8F832`, `--hero-accent-primary`) is reserved strictly for interactive contact link hover/focus states and the portrait error monogram fallback.

---

## 2. Color, Surface & Typography Token Architecture

### Active Color & Surface Tokens

| Token / Class | Value | Purpose / Usage in Hero |
| :--- | :--- | :--- |
| `.hero-editorial-surface` | Multi-stop linear + radial gradient (`at 78% 35%` on `md+`) | Primary hero background surface (vertical gradient `< 768px`, `105deg` diagonal gradient + inward-aligned `at 78% 35%` radial spotlight `>= 768px` in `app/globals.css`) |
| `--hero-bg-obsidian` | `#020104` | Baseline dark obsidian field (0%–40% on left) |
| `--hero-bg-shadow-indigo` | `#080410` | First subtle step into indigo shadow (50%) |
| `--hero-bg-deep-indigo` | `#120A24` | Deep violet-indigo transitional tone (62%) & monogram fallback fill |
| `--hero-bg-dusk-plum` | `#20133E` | Mid plum-violet body tone (74%) |
| `--hero-bg-royal-mid` | `#3B206E` | Rich royal violet field tone (86%) |
| `--hero-bg-royal-violet` | `#543499` | Saturated luminous royal violet terminus (100%) |
| `--hero-ink-primary` | `#FFFFFF` | Primary display headline, eyebrow, and attribution text |
| `--hero-ink-muted` | `#DDD6F3` | Secondary tagline and supporting metadata |
| `--hero-accent-primary` | `#D8F832` | Contact link hover/focus-visible highlight & monogram fallback accent |

### Active Typography Tokens

| Token | Font Family | Usage in Hero |
| :--- | :--- | :--- |
| `--font-display` | `Anton` (`var(--font-anton)`) | 2-line stacked uppercase headline (`FULL-STACK` / `DEVELOPER`) |
| `--font-mono` | `JetBrains Mono` (`var(--font-jetbrains-mono)`) | Zone A eyebrow, Zone B tagline, Zone C attribution metadata (`tabular-nums`) |

### Removed / Deprecated Tokens & Fonts

- `--hero-accent-purple` (`#7042C9`): **REMOVED** (previously used for the purple brushstroke pill behind `"Portfolio"`).
- `--font-script` / `--font-brittany-signature` / `Ms_Madi` Google Font: **REMOVED** (prune from `app/layout.tsx` and `app/globals.css` if unused elsewhere in the application).

---

## 3. 5-Tier Responsive Layout Matrix

| Breakpoint Tier | Screen Range | Layout Strategy & Zone D Portrait Geometry |
| :--- | :--- | :--- |
| **Mobile** | `< 640px` | Stacked vertical flow inside `min-h-[100svh]`. Solid obsidian top field (`180deg` vertical gradient into royal violet at bottom). Zone A renders top-left eyebrow only. Zone B renders clean 2-line display headline (`clamp(3rem, 13vw, 4.25rem)`) + uppercase monospace tagline (`text-xs tracking-[0.16em]`). Zone C renders attribution metadata above portrait. **Zone D:** `mt-6 w-full max-w-[340px] mx-auto h-[360px]`, `items-center`, `object-contain object-bottom`. |
| **Tablet** | `640px – 767px` (`sm:`) | Stacked editorial flow transitioning toward wider breathing room. Zone A eyebrow-only top-left. Zone B headline scales to `clamp(3.75rem, 9.5vw, 5.25rem)` with full-width left alignment and crisp tagline spacing (`text-xs sm:text-sm`). **Zone D:** `sm:max-w-[400px] sm:h-[420px]`, centered at the bottom (`items-center`, `object-contain object-bottom`) before switching to absolute inward positioning at `md` (`768px`). |
| **Laptop** | `768px – 1023px` (`md:`) | Asymmetric horizontal editorial layout (`105deg` diagonal gradient + radial spotlight shifted to `at 78% 35%`). Left content column constrained to `max-w-[56%]` for clean separation from portrait. Zone B 2-line headline scales to `clamp(4.25rem, 8.2vw, 6.25rem)`. **Zone D:** `md:mt-0 md:mx-0 md:absolute md:bottom-0 md:z-10 md:w-[42%] md:max-w-[460px] md:h-[90%] md:right-[4%]`, center-bottom aligned (`items-center`, `object-contain object-bottom`) with zero text overlap. |
| **Desktop** | `1024px – 1279px` (`lg:`) | Full editorial scale. Left content column constrained to `max-w-[58%]`. Zone B headline scales to `clamp(5rem, 8.5vw, 7.5rem)` with balanced vertical rhythm between Zone A, Zone B, and Zone C. **Zone D:** `lg:w-[42%] lg:max-w-[540px] lg:h-[94%] lg:right-[7%]`, center-bottom aligned (`items-center`, `object-contain object-bottom`), placing the portrait center at ~71%–74% across the hero container and framed evenly by the `at 78% 35%` violet halo. |
| **Large** | `>= 1280px` (`xl:`) | Outer container constrained to `max-w-[1440px] mx-auto`. Zone B headline scales to `clamp(5.75rem, 9vw, 8.75rem)` with generous negative space. **Zone D:** `xl:w-[40%] xl:max-w-[580px] xl:h-[95%] xl:right-[9%]`, center-bottom aligned (`items-center`, `object-contain object-bottom`), preserving ~9%–13% luminous royal violet breathing room on the far right and eliminating the empty dark void between headline and portrait. |

---

## 4. Component Hierarchy & Wireframe

```text
HeroSection (section.hero-editorial-surface — relative min-h-[100svh] overflow-hidden)
└── Container (relative z-10 max-w-[1440px] mx-auto min-h-[100svh] flex flex-col justify-between)
    ├── Zone A: Top Utility Row (Eyebrow-Only)
    │   └── Left: Monospace Eyebrow
    │       ├── Line 1: "LET'S BUILD" (font-mono text-xs uppercase tracking-[0.2em] text-[var(--hero-ink-muted)])
    │       └── Line 2: "SOMETHING GREAT" (font-mono text-xs uppercase tracking-[0.2em] text-[var(--hero-ink-primary)])
    │
    ├── Zone B: Editorial Display Core (Flush-Left Axis, md:max-w-[56%] lg:max-w-[58%])
    │   ├── Display Headline (h1 — font-display uppercase leading-[0.92] tracking-[-0.02em] text-[var(--hero-ink-primary)])
    │   │   ├── Line 1: "FULL-STACK"
    │   │   └── Line 2: "DEVELOPER"
    │   └── Tagline (p — font-mono uppercase tracking-[0.18em] text-[var(--hero-ink-muted)])
    │       └── "CLEAN ARCHITECTURE. SCALABLE CODE. REAL IMPACT."
    │
    ├── Zone C: Bottom-Left Attribution Metadata (font-mono tabular-nums)
    │   ├── Name: "ABEL PALERO" (text-[var(--hero-ink-primary)] uppercase tracking-[0.14em])
    │   └── Email Link: "aopalero@gmail.com" (a[href^="mailto:"] text-[var(--hero-ink-muted)] hover:text-[var(--hero-accent-primary)])
    │
    └── Zone D: Portrait Cutout (HeroPortrait)
        ├── Wrapper: flex items-center justify-center
        │   ├── Mobile (<640px): mt-6 w-full max-w-[340px] mx-auto h-[360px]
        │   ├── Tablet (640-767px): sm:max-w-[400px] sm:h-[420px]
        │   ├── Laptop (768-1023px): md:mt-0 md:mx-0 md:absolute md:bottom-0 md:z-10 md:w-[42%] md:max-w-[460px] md:h-[90%] md:right-[4%]
        │   ├── Desktop (1024-1279px): lg:w-[42%] lg:max-w-[540px] lg:h-[94%] lg:right-[7%]
        │   └── Large (>=1280px): xl:w-[40%] xl:max-w-[580px] xl:h-[95%] xl:right-[9%]
        └── Next/Image: src="/images/hero-profile.png"
            └── Alignment (all tiers): object-contain object-bottom (no md:object-right-bottom, no md:items-end)
```

---

## 5. Component State Specifications (7 Mandatory States)

| State | Visual & Interaction Specification |
| :--- | :--- |
| **1. Normal (Default)** | Full obsidian-to-royal-violet `.hero-editorial-surface` with desktop radial spotlight centered at `at 78% 35%`. High-contrast `#FFFFFF` display headline, `#DDD6F3` tagline and email link, and crisp center-bottom aligned `/images/hero-profile.png` cutout positioned inward on `md+` (`right-[4%]` / `lg:right-[7%]` / `xl:right-[9%]`). Zero decorative badges, pills, or star icons. |
| **2. Hover** | Interactive email link (`aopalero@gmail.com`) transitions smoothly (`150ms ease`) from `--hero-ink-muted` (`#DDD6F3`) to `--hero-accent-primary` (`#D8F832`) with a `1px` underline offset (`underline-offset-4`). Non-interactive display text and portrait remain static. |
| **3. Active (Pressed)** | Email link retains `--hero-accent-primary` (`#D8F832`) at `85%` opacity (`active:opacity-85`) for tactile confirmation with zero layout shift. |
| **4. Focus-Visible** | Keyboard focus on the email link renders a high-contrast `2px solid #D8F832` (`focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hero-accent-primary)]`) ring meeting WCAG 2.1 AA contrast against obsidian `#020104`. |
| **5. Loading / Skeleton** | Mirrors the refined 4-zone geometry with zero layout shift (CLS = 0):<br>• **Zone A:** Two compact horizontal skeleton bars (`w-24 h-3`, `w-36 h-3`) top-left only (no top-right star skeleton).<br>• **Zone B:** Two bold display headline bars (`w-64 sm:w-80 h-14 sm:h-20`, `w-56 sm:w-72 h-14 sm:h-20`) + single monospace tagline bar (`w-72 sm:w-96 h-4`) (no script or brushstroke pill skeleton).<br>• **Zone C:** Two compact metadata bars (`w-28 h-3.5`, `w-40 h-3.5`) bottom-left.<br>• **Zone D:** Soft neutral-violet silhouette placeholder (`bg-white/5`) inside a `justify-center` container matching the exact inward-shifted Zone D responsive classes (`mt-6 w-full max-w-[340px] mx-auto h-[360px] sm:max-w-[400px] sm:h-[420px] md:mt-0 md:mx-0 md:absolute md:bottom-0 md:z-10 md:w-[42%] md:max-w-[460px] md:h-[90%] md:right-[4%] lg:w-[42%] lg:max-w-[540px] lg:h-[94%] lg:right-[7%] xl:w-[40%] xl:max-w-[580px] xl:h-[95%] xl:right-[9%]`). Subtle `animate-pulse` disabled under `prefers-reduced-motion: reduce`. |
| **6. Empty** | If optional profile fields (e.g., tagline or email) are omitted in configuration, their corresponding text nodes are not rendered while preserving the `justify-between` vertical rhythm across Zones A, B, and C. |
| **7. Error (Portrait Load Failure)** | If `/images/hero-profile.png` fails to load (`onError`), `HeroPortrait` renders a clean architectural monogram fallback (`AP`) in `--hero-accent-primary` (`#D8F832`) inside a flat `--hero-bg-deep-indigo` (`#120A24`) frame with a `1px solid rgba(216, 248, 50, 0.35)` border, centered (`items-center justify-center`) within the inward-shifted Zone D footprint without broken-image icons or glassmorphic blur. |

---

## 6. Anti-Slop Audit Checklist

- [x] **Zero unrequested iridescent/pastel mesh gradients:** Grounded strictly in the obsidian-to-royal-violet `.hero-editorial-surface` palette harmonizing with the lavender jacket portrait (radial spotlight shifted cleanly to `at 78% 35%`).
- [x] **Zero glassmorphism / backdrop blur:** All surfaces, metadata, and fallback states are crisp and flat with high-contrast legibility.
- [x] **Zero decorative clutter & zero emoji icons:** Top-right lime asterisk/flower SVG, cursive `"Portfolio"` script, and purple brushstroke pill are completely removed. Zero emojis used anywhere.
- [x] **Zero marketing filler copy:** Preserved user's exact technical headline, eyebrow, tagline, and attribution metadata verbatim.
- [x] **Zero card-in-card nesting:** Flat, open editorial layout with clear typographic hierarchy and negative space.
- [x] **Tabular Numerals (`tabular-nums`):** Applied to attribution metadata and any numeric items.
- [x] **All 5 Responsive Breakpoint Tiers & 7 Component States Defined:** Mobile, Tablet, Laptop, Desktop, Large + Normal, Hover, Active, Focus-Visible, Loading/Skeleton, Empty, Error.

**Anti-Slop Audit: PASSED**
