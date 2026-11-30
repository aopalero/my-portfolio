# UI/UX Design Specification: Hero Section Tech Stack Integration

**Author:** `portfolio-ui-ux-designer`  
**Status:** Approved for Implementation  
**Date:** 2026-11-11  

---

## 1. Overview & Objective
Integrate a modern, interactive **Tech Stack Showcase** into the left column of the Hero section, placed directly below the personal biography description and immediately above the Call to Action (CTA) buttons (`[ VIEW PROJECTS ]` and `[ MY RESUME ]`).

---

## 2. Visual Hierarchy & Spacing

```
+--------------------------------------------------------------+
| Abel Palero                                                  |
| Full-Stack Developer                                         |
|                                                              |
| I build fast, user-friendly web apps using Next.js and AI... |
|                                                              |
| [• Next.js] [• React] [• TypeScript] [• Tailwind] [• Node.js]|
|                                                              |
| [ VIEW PROJECTS ]   [ MY RESUME ]                            |
+--------------------------------------------------------------+
```

### Vertical Rhythm
1. **Name Heading:** `mb-1.5`
2. **Role Subtitle:** `mb-3.5`
3. **Bio Paragraph:** `mb-4` (tightened from `mb-6` to maintain optical balance)
4. **Tech Stack Pills Container:** `mb-6 flex flex-wrap items-center justify-center md:justify-start gap-1.5 sm:gap-2`
5. **CTA Buttons Row:** `gap-3 w-full sm:w-auto`

---

## 3. Component Specification: Tech Stack Pill

Each pill represents a key skill/technology:
- **Shape & Padding:** `inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold select-none`
- **Light Theme Tokens:**
  - Background: `bg-slate-100/90 hover:bg-white`
  - Border: `border border-slate-200/80 hover:border-[#169B9B]/40`
  - Text: `text-slate-700 hover:text-[#169B9B]`
  - Indicator Dot: `size-1.5 rounded-full bg-[#169B9B]`
  - Shadow: `shadow-2xs hover:shadow-xs`
- **Dark Theme Tokens:**
  - Background: `dark:bg-slate-900/80 dark:hover:bg-slate-800`
  - Border: `dark:border-slate-800 dark:hover:border-teal-500/40`
  - Text: `dark:text-slate-300 dark:hover:text-[#2DD4BF]`
  - Indicator Dot: `dark:bg-[#2DD4BF]`
- **Motion & Interaction:**
  - `transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-default`

---

## 4. Default Stack Technologies
1. **Next.js**
2. **React**
3. **TypeScript**
4. **Tailwind CSS**
5. **Node.js**
6. **Python**

