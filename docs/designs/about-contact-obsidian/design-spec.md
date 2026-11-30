# Design Specification: About Me (03), Let's Connect (04) & Footer — Editorial Obsidian Redesign

- **Feature Slug:** `about-contact-obsidian`
- **Author:** UI/UX Designer Agent (`portfolio-ui-ux-designer`)
- **Status:** Ready for Frontend Implementation
- **Anti-Slop Audit:** `PASSED`
- **Target Files (Implementation Scope):**
  - `app/globals.css` (New `--about-*` and `--contact-*` obsidian editorial tokens)
  - `lib/about-config.ts` (Update portrait `src` to `/images/hero-profile.png`, add optional `subtitle` / `sectionNumber` support while preserving all legacy fields)
  - `lib/contact-config.ts` (Add optional `sectionNumber` / `focusStatement` / `responseNote` support while preserving all legacy fields)
  - `components/about/about-section.tsx` (Section `03` obsidian editorial split layout + states)
  - `components/about/about-card.tsx` (Refactored 12-column obsidian editorial split body for backward compatibility)
  - `components/about/narrative-pillar-card.tsx` (Open editorial list row with circular `#7C6AE6` lavender badge)
  - `components/about/about-portrait.tsx` (Tall `#111116` editorial portrait frame + dark `AP` monogram fallback)
  - `components/about/about-skeleton.tsx` (Dark obsidian 12-column skeleton matching Section `03`)
  - `components/contact/contact-section.tsx` (Section `04` obsidian editorial split layout + states)
  - `components/contact/contact-card.tsx` (Refactored 12-column editorial split + focal action panel)
  - `components/contact/availability-badge.tsx` (Obsidian-harmonized emerald live status pill)
  - `components/contact/direct-email-cta.tsx` (High-contrast `#D8F832` lime pill CTA with `#020104` ink)
  - `components/contact/copy-email-pill.tsx` (Dark `#141418` pill with `border-white/15` + `aria-live` copy confirmation)
  - `components/contact/social-connect-card.tsx` (Open editorial channel row with rounded-square `#7C6AE6` lavender badge)
  - `components/contact/contact-footer.tsx` (Seamless `#020104` footer aligned to `max-w-[1440px]` axis)
  - `components/contact/contact-skeleton.tsx` (Dark obsidian 12-column skeleton matching Section `04`)

---

## 1. Visual Objective & Editorial Continuity

This specification completes the unified `#020104` obsidian editorial scroll narrative across the lower half of the portfolio, seamlessly continuing the visual language established by the Hero, Featured Projects (`01`), and Skills & Tools (`02`):

1. **Section `03` — About Me:** Replaces the light-mode centered card layout with a high-contrast 12-column obsidian editorial split (`7/5`). The left column presents the `03` oval pill, condensed uppercase `Anton` display headline (`ABOUT ME`), `#D8F832` lime italic subheading (`"Nice to meet you!"`), both narrative paragraphs, and an open vertical list of all 3 engineering highlights with circular `#7C6AE6` lavender icon badges (zero nested cards). The right column anchors a tall `#111116` editorial portrait frame (`/images/hero-profile.png`) accented by subtle flat vector SVGs (`#D8F832` starburst and `#7C6AE6` organic squiggle).
2. **Section `04` — Let's Connect:** Replaces the single centered light card with a balanced 12-column obsidian editorial split (`7/5`). The left column features the `04` oval pill, condensed uppercase `Anton` headline (`LET'S CONNECT`), `#A78BFA` lavender italic subheading, concise collaboration prose, and a vertical list of direct clickable channels (Email, LinkedIn, GitHub) using rounded-square `#7C6AE6` lavender badges, paired with subtle `#D8F832` starburst and `#7C6AE6` brush accents. The right column houses a single dark focal action panel (`#111116`) preserving 100% of interactive conversion controls (`AvailabilityBadge`, editorial focus statement, `#D8F832` `DirectEmailCTA`, and `#141418` `CopyEmailPill`).
3. **Footer Harmonization (`ContactFooter` / `SiteFooter`):** Eliminates the abrupt light/dark footer seam by transitioning to a seamless `#020104` surface with `border-t border-white/[0.08]`, aligned strictly to the `max-w-[1440px]` editorial axis with `#D8F832` hover and focus-visible affordances.

---

## 2. Design Tokens & Color Contrast Verification

### 2.1 CSS Custom Properties (`app/globals.css`)

Add to `:root` in `app/globals.css` alongside existing `--hero-*`, `--projects-*`, and `--skills-*` tokens:

```css
/* About Section (03) Editorial Obsidian tokens */
--about-bg-obsidian: #020104;
--about-frame-bg: #111116;
--about-badge-lavender: #7C6AE6;
--about-accent-lime: #D8F832;

/* Contact Section (04) & Footer Editorial Obsidian tokens */
--contact-bg-obsidian: #020104;
--contact-panel-bg: #111116;
--contact-pill-bg: #141418;
--contact-pill-bg-hover: #1A1A20;
--contact-subtitle-lavender: #A78BFA;
--contact-badge-lavender: #7C6AE6;
--contact-accent-lime: #D8F832;
```

### 2.2 WCAG AA/AAA Contrast Matrix

| Element | Foreground | Background | Ratio | Compliance |
| :--- | :--- | :--- | :---: | :--- |
| Section Headlines (`ABOUT ME`, `LET'S CONNECT`) | `#FFFFFF` | `#020104` | `20.8:1` | WCAG AAA |
| About Lime Italic Subheading | `#D8F832` | `#020104` | `17.2:1` | WCAG AAA |
| Contact Lavender Italic Subheading | `#A78BFA` | `#020104` | `7.65:1` | WCAG AAA (`>= 7:1`) |
| Section Number Pills (`03`, `04`) | `rgba(255,255,255,0.75)` | `#020104` | `11.4:1` | WCAG AAA |
| Body Narrative Copy | `rgba(255,255,255,0.85)` | `#020104` | `14.8:1` | WCAG AAA |
| Highlight Descriptions & Channel Handles | `rgba(255,255,255,0.75)` | `#020104` | `11.4:1` | WCAG AAA |
| Lavender Icon Badge Glyph | `#020104` | `#7C6AE6` | `4.83:1` | WCAG AA (Icons `>= 3:1`, Text `>= 4.5:1`) |
| Primary Email CTA (`DirectEmailCTA`) | `#020104` | `#D8F832` | `17.2:1` | WCAG AAA |
| Copy Email Pill Text | `rgba(255,255,255,0.90)` | `#141418` | `15.4:1` | WCAG AAA |
| Availability Badge Text | `#6EE7B7` (`emerald-300`) | `#111116` (+10% emerald tint) | `11.2:1` | WCAG AAA |
| Footer Copyright & Back-to-Top Default | `rgba(255,255,255,0.60)` | `#020104` | `7.1:1` | WCAG AAA |
| Focus Ring (`#D8F832`) | `#D8F832` | `#020104` / `#111116` | `17.2:1` / `15.9:1` | WCAG AAA (Non-text `>= 3:1`) |

---

## 3. Section `03` — About Me Specification

### 3.1 Architecture & Component Hierarchy

```text
<section id="about" aria-labelledby="about-heading">   (bg-[var(--about-bg-obsidian)] border-t border-white/[0.08] relative overflow-x-clip)
└── <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-14 xl:px-20">
    └── <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        ├── Left Column: Narrative & Highlights (lg:col-span-7)
        │   ├── Oval Pill: "03" (font-mono text-xs tabular-nums)
        │   ├── <h2 id="about-heading">ABOUT ME</h2> (font-display Anton)
        │   ├── <p>Nice to meet you!</p> (text-[#D8F832] italic)
        │   ├── Narrative Paragraphs (aboutConfig.paragraphs[0..1], text-white/85 max-w-xl)
        │   └── Highlights List (role="list", space-y-5, open editorial list — zero nested cards)
        │       └── NarrativePillarCard × 3 (role="listitem")
        │           ├── Circular Lavender Badge (size-9 rounded-full bg-[#7C6AE6] text-[#020104])
        │           └── Copy Block (White title + text-white/75 description)
        │
        └── Right Column: Editorial Portrait Frame (lg:col-span-5)
            └── Relative Wrapper (relative w-full max-w-md mx-auto lg:max-w-none)
                ├── AboutPortrait (aspect-[4/5] bg-[#111116] border border-white/10 rounded-2xl overflow-hidden)
                │   ├── <Image src="/images/hero-profile.png" fill className="object-cover object-top" />
                │   └── Fallback: Dark Monogram "AP" on #111116 surface
                ├── Lower-Left Lime Starburst SVG (#D8F832, hidden sm:block, aria-hidden="true")
                └── Lower-Right Lavender Squiggle SVG (#7C6AE6, hidden sm:block, aria-hidden="true")
```

### 3.2 Detailed Zone Specifications (Section `03`)

- **Section Canvas:**
  - `<section id="about" aria-labelledby="about-heading" className={cn("scroll-mt-20 relative w-full overflow-x-clip bg-[var(--about-bg-obsidian)] border-t border-white/[0.08] py-16 sm:py-20 lg:py-24 xl:py-28", className)}>`
  - Inner container: `mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-14 xl:px-20`
- **Grid Container:**
  - `grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center`
- **Left Column (`lg:col-span-7 flex flex-col items-start text-left`):**
  1. **Section Number Pill (`sectionNumber = "03"`):**
     - `inline-flex items-center justify-center rounded-full border border-white/30 px-3.5 py-1 font-mono text-xs tabular-nums tracking-[0.12em] text-white/75 mb-4`
  2. **Display Headline (`title ?? config?.sectionTitle ?? "ABOUT ME"`):**
     - `<h2 id="about-heading" className="font-display text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.95] tracking-[-0.01em] uppercase text-white">`
  3. **Lime Italic Subheading (`subtitle ?? config?.subtitle ?? "Nice to meet you!"`):**
     - `<p className="mt-3.5 sm:mt-4 font-sans italic text-base sm:text-lg lg:text-xl leading-snug tracking-[0.01em] text-[#D8F832]">`
     - Omit element if explicitly passed `subtitle === ""`.
  4. **Narrative Paragraphs (`aboutConfig.paragraphs`):**
     - Wrapper: `mt-6 space-y-4 max-w-xl`
     - Each `<p>`: `text-sm sm:text-base lg:text-[17px] leading-relaxed font-normal text-white/85`
  5. **Highlights Open List (`NarrativePillarCard`):**
     - List container: `<div role="list" aria-label="Engineering highlights" className="mt-8 w-full max-w-xl space-y-5">`
     - Item (`NarrativePillarCard`, `<article role="listitem" className={cn("flex items-start gap-4", className)}>`):
       - **Circular Lavender Badge:** `<div className="size-9 rounded-full bg-[#7C6AE6] text-[#020104] flex items-center justify-center shrink-0 mt-0.5" aria-hidden="true"><IconComponent className="size-[18px] stroke-[2.25]" /></div>`
       - **Text Column (`min-w-0`):**
         - Title: `<h3 className="text-sm sm:text-[15px] font-heading font-semibold text-white tracking-tight leading-snug">`
         - Description: `<p className="mt-1 text-sm leading-relaxed text-white/75">`
       - **Zero nested card borders, zero card fills, zero drop shadows.**
- **Right Column (`lg:col-span-5`):**
  - Wrapper: `<div className="relative w-full max-w-md mx-auto lg:max-w-none">`
  - **Portrait Frame (`AboutPortrait`):**
    - Container: `relative w-full aspect-[4/5] min-h-[340px] sm:min-h-[420px] bg-[#111116] border border-white/10 rounded-2xl overflow-hidden`
    - `<Image src={src} alt={alt} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover object-top" onError={() => setFailedSrc(src)} priority={preload} />`
    - Default `src`: `"/images/hero-profile.png"` (update `lib/about-config.ts` and `AboutPortrait` default to match `public/images/hero-profile.png`).
  - **Decorative SVGs (flat vector, zero blur/glow, `hidden sm:block pointer-events-none select-none`):**
    - **Lower-Left `#D8F832` Starburst:**
      - Position: `hidden sm:block pointer-events-none select-none absolute -bottom-5 -left-5 size-12 lg:size-14 text-[#D8F832]`
      ```tsx
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" className="w-full h-full">
        <path d="M32 2L36.5 22.8L53.2 10.8L41.2 27.5L62 32L41.2 36.5L53.2 53.2L36.5 41.2L32 62L27.5 41.2L10.8 53.2L22.8 36.5L2 32L22.8 27.5L10.8 10.8L27.5 22.8L32 2Z" fill="currentColor" />
      </svg>
      ```
    - **Lower-Right `#7C6AE6` Organic Squiggle:**
      - Position: `hidden sm:block pointer-events-none select-none absolute -bottom-6 -right-4 w-20 lg:w-24 text-[#7C6AE6]`
      ```tsx
      <svg viewBox="0 0 112 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" className="w-full h-auto">
        <path d="M4 22C14 8 24 8 34 20C44 32 54 32 64 18C74 4 86 4 96 18C101 24 105 26 108 24" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      ```

---

## 4. Section `04` — Let's Connect & Footer Specification

### 4.1 Architecture & Component Hierarchy

```text
<section id="contact" aria-labelledby="contact-heading">   (bg-[var(--contact-bg-obsidian)] border-t border-white/[0.08] relative overflow-x-clip)
└── <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-14 xl:px-20">
    └── <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        ├── Left Column: Editorial Headline & Direct Channels (lg:col-span-7)
        │   ├── Oval Pill: "04" (font-mono text-xs tabular-nums)
        │   ├── <h2 id="contact-heading">LET'S CONNECT</h2> (font-display Anton)
        │   ├── <p>{cardHeading}</p> (text-[#A78BFA] italic)
        │   ├── <p>{cardDescription}</p> (text-white/85 max-w-xl)
        │   ├── Channel List (mt-8 space-y-2.5 max-w-md)
        │   │   ├── Direct Email Row (mailto: with rounded-square #7C6AE6 badge + email text + ArrowUpRight)
        │   │   ├── SocialConnectCard (LinkedIn — rounded-square #7C6AE6 badge + /in/aopalero + ArrowUpRight)
        │   │   └── SocialConnectCard (GitHub — rounded-square #7C6AE6 badge + /aopalero + ArrowUpRight)
        │   └── Decorative Accent Pair (hidden sm:flex items-center gap-4 mt-8, #D8F832 starburst + #7C6AE6 horizontal brush)
        │
        └── Right Column: Focal Action Panel (lg:col-span-5)
            └── <div className="bg-[#111116] border border-white/10 rounded-2xl p-6 sm:p-8">
                ├── AvailabilityBadge (obsidian-harmonized live emerald dot + status label)
                ├── Editorial Focus Statement ("FOCUS. PLAN. BUILD. SHIP." + concise response note)
                ├── Hairline Divider (border-t border-white/[0.08] my-6)
                └── Interactive Action Stack (flex flex-col gap-3)
                    ├── DirectEmailCTA (full-width #D8F832 lime pill, #020104 bold text)
                    └── CopyEmailPill (full-width #141418 dark pill, border-white/15, Copy / Copied!)

<footer role="contentinfo">   (bg-[#020104] border-t border-white/[0.08] py-8 sm:py-10)
└── <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-4 px-5 md:px-10 lg:px-14 xl:px-20 md:flex-row">
    ├── Copyright (font-mono text-xs tabular-nums text-white/60)
    └── Stack Credit & Back-to-Top Link (#top, hover:text-[#D8F832], focus-visible:ring-[#D8F832])
```

### 4.2 Detailed Zone Specifications (Section `04`)

- **Section Canvas:**
  - `<section id="contact" aria-labelledby="contact-heading" className={cn("scroll-mt-20 relative w-full overflow-x-clip bg-[var(--contact-bg-obsidian)] border-t border-white/[0.08] py-16 sm:py-20 lg:py-24 xl:py-28", className)}>`
  - Inner container: `mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-14 xl:px-20`
- **Grid Container:**
  - `grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center`
- **Left Column (`lg:col-span-7 flex flex-col items-start text-left`):**
  1. **Section Number Pill (`sectionNumber = "04"`):**
     - `inline-flex items-center justify-center rounded-full border border-white/30 px-3.5 py-1 font-mono text-xs tabular-nums tracking-[0.12em] text-white/75 mb-4`
  2. **Display Headline (`title ?? config?.sectionTitle ?? "LET'S CONNECT"`):**
     - Note: Update `contactConfig.sectionTitle` default to `"LET'S CONNECT"` (honoring any explicit `title` prop override).
     - `<h2 id="contact-heading" className="font-display text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.95] tracking-[-0.01em] uppercase text-white">`
  3. **Lavender Italic Subheading (`cardHeading`):**
     - `<p className="mt-3.5 sm:mt-4 font-sans italic text-base sm:text-lg lg:text-xl leading-snug tracking-[0.01em] text-[#A78BFA]">`
     - Default copy: `"Let's build something remarkable together."`
  4. **Concise Intro Paragraph (`cardDescription`):**
     - `<p className="mt-5 text-sm sm:text-base lg:text-[17px] leading-relaxed text-white/85 max-w-xl">`
  5. **Vertical Contact Channels List (`mt-8 w-full max-w-md space-y-2.5`):**
     - **Direct Email Channel Row (`<a>`):**
       - `href="mailto:abelochavillo.palero@gmail.com?subject=..."`
       - Classes: `group flex items-center justify-between gap-3 rounded-xl px-2.5 py-2.5 -mx-2.5 motion-safe:transition-colors motion-safe:duration-150 hover:bg-white/[0.04] active:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8F832] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020104]`
       - Left cluster (`flex items-center gap-3.5 min-w-0`):
         - Rounded-square lavender badge: `size-8 rounded-lg bg-[#7C6AE6] text-[#020104] flex items-center justify-center shrink-0` containing `<Mail className="size-4 stroke-[2.25]" aria-hidden="true" />`.
         - Text stack (`min-w-0`):
           - Label: `<span className="block text-sm font-heading font-semibold text-white group-hover:text-[#D8F832] motion-safe:transition-colors">Email</span>`
           - Value: `<span className="block font-mono text-xs text-white/75 truncate">{email}</span>`
       - Right icon: `<ArrowUpRight className="size-4 text-white/45 group-hover:text-[#D8F832] motion-safe:transition-colors shrink-0" aria-hidden="true" />`
     - **Social Channels (`SocialConnectCard` for LinkedIn & GitHub):**
       - Same open editorial row anatomy (`target="_blank" rel="noopener noreferrer"`, `aria-label={`${social.ariaLabel} (opens in new tab)`}`).
       - Rounded-square lavender badge: `size-8 rounded-lg bg-[#7C6AE6] text-[#020104] flex items-center justify-center shrink-0` with `size-4 stroke-[2.25]` Lucide icon.
       - White platform title (`text-sm font-heading font-semibold text-white group-hover:text-[#D8F832]`) + mono handle (`text-xs font-mono text-white/75 truncate`).
       - Right icon: `<ArrowUpRight className="size-4 text-white/45 group-hover:text-[#D8F832] shrink-0" aria-hidden="true" />`.
  6. **Decorative Accent Pair (`hidden sm:flex items-center gap-4 mt-8 pointer-events-none select-none`):**
     - `#D8F832` starburst (`size-8 text-[#D8F832]`) + `#7C6AE6` horizontal brush SVG (`w-36 lg:w-44 text-[#7C6AE6]`):
       ```tsx
       <svg viewBox="0 0 180 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" className="w-36 lg:w-44 h-auto text-[#7C6AE6]">
         <path d="M6 17.5C46 11.2 104 7.8 172 10.4C175.4 10.5 176.5 14.8 173.4 16.2C122 18.8 64 21.6 10 23.8C4.8 24 2.4 18.1 6 17.5Z" fill="currentColor" />
       </svg>
       ```
- **Right Column — Focal Action Panel (`lg:col-span-5`):**
  - Single dark container: `w-full bg-[var(--contact-panel-bg)] border border-white/10 rounded-2xl p-6 sm:p-8`
  - **`AvailabilityBadge`:**
    - `inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-400/25 select-none`
    - Live indicator: `size-2.5` dot (`bg-emerald-400` static + `animate-ping bg-emerald-400/75 motion-reduce:hidden`).
  - **Editorial Focus Statement:**
    - Headline (`mt-6`): `<p className="font-display text-2xl sm:text-3xl leading-[1.05] tracking-[0.01em] uppercase text-white">FOCUS. PLAN. BUILD. SHIP.</p>`
    - Concise response note (`mt-2.5`): `<p className="text-sm leading-relaxed text-white/70">Direct response within 24 hours for product engineering roles and select web builds.</p>`
  - **Hairline Divider:** `<div className="border-t border-white/[0.08] my-6" aria-hidden="true" />`
  - **Interactive Action Stack (`flex flex-col gap-3`):**
    - **`DirectEmailCTA`:**
      - Full-width lime pill: `inline-flex w-full h-12 items-center justify-center gap-2.5 px-6 rounded-full bg-[#D8F832] text-[#020104] font-bold tracking-[0.1em] text-xs uppercase whitespace-nowrap motion-safe:transition-colors motion-safe:duration-150 hover:bg-[#E4FF5C] active:bg-[#C7E628] cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8F832] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111116]`
    - **`CopyEmailPill`:**
      - Full-width dark pill: `group flex w-full h-12 items-center justify-between gap-3 px-4 rounded-full border border-white/15 bg-[#141418] hover:bg-[#1A1A20] hover:border-white/30 active:bg-[#202028] motion-safe:transition-colors motion-safe:duration-150 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8F832] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111116]`
      - Left: `@` in `text-[#A78BFA] font-semibold` + `{email}` in `font-mono text-xs sm:text-sm text-white/90 truncate`.
      - Right action chip:
        - Default: `bg-white/[0.06] text-white/80 border border-white/10 group-hover:text-white group-hover:border-white/25 rounded-full px-3 py-1 text-xs font-semibold` (`Copy`).
        - Copied: `bg-[#D8F832]/15 text-[#D8F832] border border-[#D8F832]/40 rounded-full px-3 py-1 text-xs font-semibold` (`Copied!`).
      - Live region preserved: `<span className="sr-only" aria-live="polite" aria-atomic="true">`.

### 4.3 Footer Harmonization (`ContactFooter` / `SiteFooter`)

- **Element:** `<footer role="contentinfo" className={cn("w-full border-t border-white/[0.08] bg-[#020104] py-8 sm:py-10", className)}>`
- **Inner Container:** `mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-4 px-5 md:px-10 lg:px-14 xl:px-20 md:flex-row`
- **Copyright:** `font-mono text-xs tabular-nums text-white/60 text-center md:text-left`
- **Right Cluster (`flex flex-wrap items-center justify-center gap-3 text-xs text-white/60`):**
  - Stack text (`Built with Next.js & TypeScript`) + separator `·` (`text-white/25`).
  - Back-to-top link (`href="#top"`): `inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-medium text-white/60 motion-safe:transition-colors hover:text-[#D8F832] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8F832] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020104]`.

---

## 5. 5-Tier Responsive Layout Matrix

| Breakpoint Tier | Viewport Width | Container Padding | Section `03` (About Me) | Section `04` (Let's Connect) | Footer (`SiteFooter`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Mobile** | `< 640px` | `px-5` | Single-column stack (`grid-cols-1 gap-10`); narrative + 3 highlights above portrait; decorative SVGs hidden (`hidden sm:block`) | Single-column stack (`grid-cols-1 gap-10`); channels above focal panel; decorative SVGs hidden (`hidden sm:block`) | Centered vertical stack (`flex-col gap-4`) |
| **Tablet** | `640px – 767px` (`sm`) | `px-5` | Single-column stack; portrait centered (`max-w-md mx-auto`); starburst & squiggle SVGs visible | Single-column stack; panel `p-8`; starburst & brush SVGs visible | Centered vertical stack (`flex-col gap-4`) |
| **Laptop** | `768px – 1023px` (`md`) | `px-10` | Single-column editorial stack with generous breathing room; portrait `max-w-md mx-auto` | Single-column editorial stack; focal panel full width of content rail | Horizontal split (`md:flex-row justify-between`) |
| **Desktop** | `1024px – 1279px` (`lg`) | `px-14` | 12-col split (`lg:col-span-7` text / `lg:col-span-5` portrait, `gap-14 items-center`) | 12-col split (`lg:col-span-7` channels / `lg:col-span-5` focal panel, `gap-14 items-center`) | Horizontal split (`px-14`) |
| **Large** | `>= 1280px` (`xl`) | `px-20` (`max-w-[1440px]`) | 12-col split locked to `1440px` axis; `py-28`; full editorial typography scale (`4.75rem`) | 12-col split locked to `1440px` axis; `py-28`; full editorial typography scale (`4.75rem`) | Horizontal split locked to `1440px` axis (`px-20`) |

---

## 6. Component State Specifications (All 7 Required States)

### 6.1 Normal (Default)
- Both sections rest on solid `#020104` separated by `border-t border-white/[0.08]`.
- Section `03` renders `ABOUT ME`, lime italic subheading, both paragraphs, 3 open lavender-badge highlights, and the `#111116` portrait frame.
- Section `04` renders `LET'S CONNECT`, lavender italic subheading, intro prose, 3 open lavender-badge channel rows (Email, LinkedIn, GitHub), and the `#111116` focal panel with `AvailabilityBadge`, `#D8F832` `DirectEmailCTA`, and `#141418` `CopyEmailPill`.

### 6.2 Hover
- **Contact Channel Rows (Email & `SocialConnectCard`):** Smooth 150ms background tint (`hover:bg-white/[0.04]`); title and `ArrowUpRight` shift to `#D8F832`.
- **`DirectEmailCTA`:** Brightens to `hover:bg-[#E4FF5C]`.
- **`CopyEmailPill`:** Transitions to `hover:bg-[#1A1A20] hover:border-white/30`; Copy chip border brightens to `border-white/25` and text to `text-white`.
- **Footer `#top` Link:** Text and `ArrowUp` shift to `hover:text-[#D8F832]`.
- **About Portrait & Highlights:** Static editorial presentation with zero jarring scale jumps or neon shadows.

### 6.3 Active (Pressed)
- **`DirectEmailCTA`:** Tactile darken to `active:bg-[#C7E628]`.
- **`CopyEmailPill`:** Tactile shift to `active:bg-[#202028]`; on copy success, chip transitions to `#D8F832/15` with `#D8F832` text (`Copied!`) for 2000ms.
- **Contact Channel Rows:** Subtle press surface `active:bg-white/[0.07]`.

### 6.4 Focus-Visible (Keyboard Navigation)
- Every interactive control (`DirectEmailCTA`, `CopyEmailPill`, Email channel link, `SocialConnectCard` links, Footer `#top` link, optional retry buttons) enforces:
  - `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8F832] focus-visible:ring-offset-2`
  - Ring offset matches host surface: `focus-visible:ring-offset-[#020104]` on main canvas / footer, and `focus-visible:ring-offset-[#111116]` inside the focal action panel.

### 6.5 Loading / Skeleton (`AboutSkeleton` & `ContactSkeleton`)
- Both skeletons match exact `#020104` canvas geometry (`grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center`) to guarantee zero CLS:
  - **`AboutSkeleton` (`role="status" aria-busy="true" aria-label="Loading About section"`):**
    - Left (`lg:col-span-7`): Oval pill (`h-6 w-12 rounded-full bg-white/[0.06]`), headline bar (`h-12 sm:h-16 w-56 sm:w-72 rounded-lg bg-white/[0.08]`), subtitle bar (`h-5 w-44 rounded bg-white/[0.06]`), two 3-line paragraph blocks (`bg-white/[0.06]`), and 3 highlight rows (`size-9 rounded-full bg-white/[0.08]` + 2 text bars).
    - Right (`lg:col-span-5`): Tall portrait frame placeholder (`aspect-[4/5] w-full max-w-md mx-auto lg:max-w-none rounded-2xl bg-[#111116] border border-white/10 motion-safe:animate-pulse`).
  - **`ContactSkeleton` (`role="status" aria-busy="true" aria-label="Loading contact section"`):**
    - Left (`lg:col-span-7`): Oval pill (`h-6 w-12 rounded-full bg-white/[0.06]`), headline bar (`h-12 sm:h-16 w-64 sm:w-80 rounded-lg bg-white/[0.08]`), subtitle & 2-line intro bars (`bg-white/[0.06]`), and 3 channel row placeholders (`size-8 rounded-lg bg-white/[0.08]` + 2 text bars).
    - Right (`lg:col-span-5`): Focal panel container (`rounded-2xl bg-[#111116] border border-white/10 p-6 sm:p-8`) containing availability pill bar (`h-7 w-64 rounded-full bg-white/[0.07]`), focus statement bar (`h-8 w-56 rounded bg-white/[0.08]`), divider (`bg-white/[0.08]`), and 2 full-width pill button bars (`h-12 w-full rounded-full bg-white/[0.07]`).
  - Both skeletons gate animation with `motion-safe:animate-pulse` and include `<span className="sr-only">...</span>`.

### 6.6 Empty State
- **About Empty State (when `paragraphs` are empty):**
  - Centered dark dashed container: `max-w-md mx-auto rounded-2xl border border-dashed border-white/15 bg-[#111116] py-14 px-6 text-center`
  - Icon: `<User className="size-6 text-white/60" aria-hidden="true" />` in `size-12 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center mx-auto mb-4`.
  - Copy: `"About story in progress"` (`text-sm font-semibold text-white`) + `"Personal background, engineering philosophy, and career goals will appear here once published."` (`text-xs text-white/65 mt-1.5 leading-relaxed`).
- **Contact Empty State (when `config?.email` is missing/empty):**
  - Same dark dashed container (`bg-[#111116] border-dashed border-white/15`).
  - Icon: `<Mail className="size-6 text-white/60" aria-hidden="true" />`.
  - Copy: `"Contact channels in progress"` (`text-sm font-semibold text-white`) + `"Direct email and professional networks will appear here once published."` (`text-xs text-white/65 mt-1.5 leading-relaxed`).

### 6.7 Error State
- **About Portrait Image Load Error (`AboutPortrait` fallback):**
  - Renders inside the `#111116` frame (`role="img" aria-label={alt || "Abel Palero monogram"}`):
    - Monogram box: `size-20 rounded-2xl bg-[#141418] border border-white/15 flex items-center justify-center mb-4` with `AP` in `font-display text-3xl tracking-wider text-white`.
    - Name: `"Abel Palero"` (`text-sm font-heading font-semibold text-white`).
    - Role: `"Full-Stack Developer"` (`text-xs font-mono text-[#D8F832] mt-1`).
- **Section-Level Error State (optional `error?: string | null` & `onRetry?: () => void` on `AboutSection` and `ContactSection`):**
  - Container: `max-w-md mx-auto rounded-2xl border border-rose-500/30 bg-[#111116] py-12 px-6 text-center` with `role="alert"`.
  - Icon: `<AlertCircle className="size-6 text-rose-300" aria-hidden="true" />` in `size-12 rounded-xl bg-rose-500/15 border border-rose-400/20 flex items-center justify-center mx-auto mb-4`.
  - Primary copy: `"Unable to load section content"` (`text-sm font-semibold text-white`) + error detail (`text-xs text-white/70 mt-1.5`).
  - Optional Retry button: `mt-5 inline-flex items-center rounded-full border border-white/25 bg-white/[0.06] px-4 py-1.5 font-mono text-xs uppercase tracking-[0.1em] text-white hover:border-white/40 hover:bg-white/[0.12] focus-visible:ring-2 focus-visible:ring-[#D8F832] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111116]`.

---

## 7. Props & Backward Compatibility Contract

Preserve all existing public exports in `components/about/index.ts` and `components/contact/index.ts` so `app/page.tsx`, `app/layout.tsx`, and existing unit/integration tests continue working without breaking changes:

- **`AboutSectionProps` (`lib/about-config.ts`):**
  - Existing: `config?: AboutConfig`, `isLoading?: boolean`, `className?: string`, `title?: string`.
  - Additive optional props: `subtitle?: string` (default `"Nice to meet you!"`), `sectionNumber?: string` (default `"03"`), `error?: string | null`, `onRetry?: () => void`.
- **`ContactSectionProps` (`lib/contact-config.ts`):**
  - Existing: `config?: ContactConfig`, `isLoading?: boolean`, `className?: string`, `title?: string`, `subtitle?: string`.
  - Additive optional props: `sectionNumber?: string` (default `"04"`), `error?: string | null`, `onRetry?: () => void`.
- **`ContactFooter` / `SiteFooter`:** Keep both named exports (`ContactFooter` and `SiteFooter`) with identical `ContactFooterProps` signature (`text?`, `stackText?`, `className?`).

---

## 8. Anti-Slop Design Audit

| Guardrail | Verification | Status |
| :--- | :--- | :---: |
| Zero generic AI gradients / neon glows | Solid `#020104` canvas, solid `#111116` frames/panels, solid `#141418` pill, flat vector SVG accents, zero `drop-shadow` or glow halos | PASS |
| Zero `backdrop-blur` / glassmorphism | Zero `backdrop-blur-*` utilities across About, Contact, Footer, or Skeletons | PASS |
| Zero emojis | Pure Lucide vector icons and flat inline SVGs; zero emoji characters in copy or badges | PASS |
| Zero filler marketing copy | Preserves authentic `aboutConfig` / `contactConfig` narrative and crisp editorial focus statement | PASS |
| Zero nested card clutter | Open editorial lists for About highlights and Contact channels; single flat focal panel on Contact right column | PASS |
| Mandatory `tabular-nums` for metrics | Applied to `03`, `04` section number pills and footer copyright year | PASS |
| Reduced motion compliance | All transitions, pulse skeletons, and availability ping animations gated with `motion-safe:` / `motion-reduce:hidden` | PASS |
| 5-Tier Breakpoint Standard | Explicit Mobile, Tablet, Laptop, Desktop, Large layout rules defined | PASS |
| All 7 Component States | Normal, Hover, Active, Focus-Visible, Loading/Skeleton, Empty, Error fully specified for both sections | PASS |

**Anti-Slop Audit: PASSED**
