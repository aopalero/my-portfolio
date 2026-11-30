# UI/UX Design Specification: Header Section

**Author:** `portfolio-ui-ux-designer`  
**Status:** Approved for Implementation  
**Date:** 2026-11-11  

---

## 1. Overview & Objective
Design and specify a clean, high-contrast, fully responsive **Header Section** for `my-portfolio`. The header anchors the site navigation, displays the full name branding, provides direct navigation links to portfolio sections, and includes an accessible theme toggle.

### Key Functional & Visual Requirements
1. **Left Branding:**
   - Full Name: **Abel Palero**
   - Clickable, routes to `#top` / `#hero`.
   - Typography: `text-lg sm:text-xl font-extrabold text-[#0D2137] dark:text-white tracking-tight`
   - Clean typographic presentation (accent circle dot removed).
2. **Center/Nav Menu:**
   - Navigation links:
     1. **Projects** (`#projects`)
     2. **Skills** (`#skills`)
     3. **About** (`#about`)
     4. **Contact** (`#contact`)
   - Typography & Readability:
     - Standard: `text-sm font-semibold text-slate-700 dark:text-slate-200` (high contrast, WCAG AAA compliant).
     - Hover: `text-[#169B9B] dark:text-[#2DD4BF]` with subtle background pill (`hover:bg-slate-100/80 dark:hover:bg-slate-800/60`).
3. **Right Action Area:**
   - **Theme Toggle:**
     - Toggles between Light and Dark mode using `next-themes`.
     - Controls theme classes on `<html>` and updates both Header and Hero section seamlessly.
     - Icon button with Sun/Moon transition (`lucide-react`).
     - Clear focus ring and tooltip or aria-label for accessibility.
   - **Mobile Menu Button (on `< 768px`):**
     - Hamburger toggle button with smooth opening sheet/overlay for mobile navigation.
4. **Header Container & Chrome:**
   - Position: `sticky top-0 z-50`
   - Background: Glassmorphic translucent canvas `bg-[#F8F9FA]/85 dark:bg-[#0D1520]/85 backdrop-blur-md`
   - Border: Subtle bottom border `border-b border-slate-200/80 dark:border-slate-800/80`
   - Outer Padding: `px-4 sm:px-6` (matches Hero Section outer padding).
   - Inner Max Width: `max-w-[800px] mx-auto` (matches Hero Section `<main max-w-[800px]>` for 1:1 pixel-level horizontal alignment).
   - Viewport Integration: Header (`3.5rem` / 56px) + Hero Section (`calc(100dvh - 3.5rem)`) fill exactly `100vh` on desktop without vertical scrolling.

---

## 2. Layout Structure & Breakpoint Architecture

```
+-----------------------------------------------------------------------------------------+
| [STICKY HEADER - max-w-[800px]]                                                         |
|                                                                                         |
|  (Left Branding)                (Center Navigation)             (Right Controls)        |
|  Abel Palero             Projects   Skills   About   Contact     [Sun/Moon]  [☰ (Mobile)]|
+-----------------------------------------------------------------------------------------+
```

### Desktop (`>= 768px`)
- Name on left.
- Horizontal nav pills in center or offset.
- Theme toggle on right.
- Mobile menu button hidden (`hidden md:flex`).

### Mobile (`< 768px`)
- Name on left.
- Theme toggle and Hamburger menu button on right.
- Slide-down or animated mobile navigation tray providing large, touch-friendly tap targets (`min-h-[44px]`).

---

## 3. Design Tokens & Color Harmony

| Token | Light Theme | Dark Theme |
|---|---|---|
| **Header Canvas** | `#F8F9FA` with 85% opacity (`backdrop-blur-md`) | `#0D1520` / `#090E17` with 85% opacity |
| **Border Bottom** | `border-slate-200/80` | `border-slate-800/80` |
| **Brand Text** | `#0D2137` (Font Extrabold) | `#FFFFFF` |
| **Brand Accent Dot** | `#169B9B` (Teal) | `#2DD4BF` (Teal 400) |
| **Nav Text (Normal)** | `#334155` (Slate-700, 7:1 contrast) | `#E2E8F0` (Slate-200, 9:1 contrast) |
| **Nav Text (Hover)** | `#169B9B` (Teal) | `#2DD4BF` |
| **Toggle Button** | `bg-white/80 border-slate-200 text-slate-700` | `bg-slate-800/80 border-slate-700 text-slate-200` |

---

## 4. Accessibility & Legibility Directives
- **WCAG 2.1 AA/AAA Contrast:** All body/nav text exceeds 4.5:1 (light: 7.2:1 against canvas, dark: 9.8:1 against canvas).
- **Interactive Targets:** Navigation links minimum 36px desktop, 44px mobile.
- **Focus Rings:** `focus-visible:ring-2 focus-visible:ring-[#169B9B] focus-visible:outline-none`.
- **Theme Persistence:** `next-themes` with `attribute="class"` and `defaultTheme="system"` + `enableSystem`.

