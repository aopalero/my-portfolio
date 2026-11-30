# UI/UX Design Specification: Hero Section Layout Redesign

**Author:** `portfolio-ui-ux-designer`  
**Status:** Approved for Implementation  
**Date:** 2026-11-11  

---

## 1. Overview & Objective
Redesign the single-viewport (100vh) Hero Section from the initial compact card format to an expanded showcase layout (`max-w-5xl` / `~1024px-1100px`).

### Key Structural Transformations
1. **Container Width Extension:**
   - Previous: `max-w-[680px]` (too constrained for media showcase).
   - New: `max-w-[1080px]` (expanded to comfortably hold full profile content on the left and a high-fidelity project preview on the right).
2. **Social Links Removal:**
   - The 3 circular social media icon pills (LinkedIn, GitHub, Portfolio) are removed from the hero to streamline the visual focus towards the primary call to actions.
3. **Left Column Consolidation:**
   - Elements stacked vertically with clean typography hierarchy:
     1. Name: `Abel Palero` (`text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0D2137] tracking-tight`)
     2. Role: `Full-Stack Developer` (`text-base sm:text-lg text-slate-500 font-medium mt-1.5`)
     3. Bio / Description: (`text-sm sm:text-base text-slate-600 leading-relaxed mt-4 sm:mt-5 max-w-lg`)
     4. Action CTAs: `[ RESUME ]` (outline) & `[ VIEW PROJECTS ]` (teal solid) grouped horizontally (`gap-3.5 mt-6 sm:mt-8`).
4. **Right Column - Project Preview Showcase:**
   - Interactive preview frame featuring a polished browser / app window mockup.
   - Glassmorphic top bar with subtle window control dots (`bg-rose-400`, `bg-amber-400`, `bg-emerald-400`).
   - High-fidelity project screenshot / mockup canvas with hover elevation (`hover:-translate-y-1 hover:shadow-2xl transition-all duration-300`).
   - Configurable metadata badge (`Featured Project` or live badge).

---

## 2. Layout & Responsive Grid

```
+-----------------------------------------------------------------------------------+
|                                  [ AVATAR ]                                       |
|                                                                                   |
|  LEFT COLUMN (Content & CTAs)               RIGHT COLUMN (Project Preview)        |
|  ----------------------------------------   ------------------------------------  |
|  Abel Palero                                +----------------------------------+  |
|  Full-Stack Developer                       |  (o)(o)(o)   project-preview.app |  |
|                                             |----------------------------------|  |
|  I turn ideas into fast, user-friendly web  |                                  |  |
|  applications using Next.js and AI,         |       [ PROJECT PREVIEW ]        |  |
|  building solutions that solve real         |            SCREENSHOT            |  |
|  problems and help businesses grow.         |                                  |  |
|                                             +----------------------------------+  |
|  [ RESUME ]   [ VIEW PROJECTS ]                                                   |
+-----------------------------------------------------------------------------------+
```

- **Desktop (`>= 1024px`):** 2 equal columns (`grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12`), Left column `lg:col-span-6` or `7`, Right column `lg:col-span-6` or `5`.
- **Tablet / Mobile (`< 1024px`):** Single column stack (`grid-cols-1 gap-10`), Left column centered or left-aligned, Project preview stacked below.
- **Background:** Retained as `#F8F9FA` (flat canvas).

---

## 3. Design Tokens & Attributes
- **Primary Teal:** `#169B9B` (Hover: `#117E7E`, Active: `#0D6767`)
- **Dark Heading:** `#0D2137`
- **Muted Subtitle:** `#64748B` (Slate-500)
- **Body Copy:** `#475569` (Slate-600)
- **Canvas Background:** `#F8F9FA`
- **Window Mockup Frame:** `bg-white border border-slate-200/80 rounded-2xl shadow-xl shadow-slate-200/50`
