# UI/UX Design Workflow & Anti-Slop System

This workflow governs visual layout, typography, interaction design, component hierarchies, and aesthetic consistency across `my-portfolio`.

---

## 1. Core Principles: Design-First & Anti-Slop

1. **Design-First Gate:** For all user-facing features, page additions, or visual overhauls, the UI/UX Designer Agent must establish the design specifications in `docs/designs/<feature-name>/` **before** the Frontend Developer writes application code.
2. **Anti-Slop Guardrails:** Generic AI visual clichés ("AI slop") compromise design credibility. The following rules are non-negotiable:
   - **Zero Generic AI Gradients & Neon Glows:** No purple/pink radiant meshes, neon borders, or saturated blur blobs. Use solid slate/zinc surfaces, dark high-contrast themes, or subtle single-axis atmospheric fades.
   - **Zero Glassmorphism / Heavy Backdrop Blur:** No frosted-glass panels (`backdrop-blur-xl`) with white borders. Use distinct background surface colors with clean border contrast (`border-border`).
   - **Zero Emoji Icons:** Never use emojis as functional or decorative icons. Use unified `lucide-react` vector icons with 1.5px or 2px stroke weight.
   - **Zero Marketing Filler Copy:** Use authentic, concise, domain-accurate engineering copy. Avoid generic marketing hype ("Unlock the future with seamless cutting-edge solutions").
   - **Zero Card-in-Card Nesting Clutter:** Avoid nesting bordered cards inside other bordered cards with excessive drop shadows. Maintain flat grids, border dividers, and whitespace hierarchy.
   - **Mandatory Tabular Numerals:** Apply `tabular-nums` on all metrics, counters, statistics, and dates.
   - **Restrained Micro-interactions:** Use subtle transitions (`transition-colors duration-150`, transforms $\le 2\text{px}$). Honor `prefers-reduced-motion`.

---

## 2. 5-Tier Web Breakpoint Standard

All visual specifications, mockups, and wireframes must explicitly define layout adaptations across the 5 standard web breakpoint tiers:

| Tier | Screen Size Range | Tailwind Breakpoint | Adaptation Strategy |
| :--- | :--- | :--- | :--- |
| **Mobile** | `< 640px` | `< sm` | Single-column stacked layouts, full-width actions, collapsible drawer navigation, vertical card stacks. |
| **Tablet** | `640px – 768px` | `sm:` (`640px` to `767px`) | 2-column adaptive grids, header actions wrap gracefully, touch targets $\ge 40\text{px}$, compact card padding. |
| **Laptop** | `768px – 1024px` | `md:` (`768px` to `1023px`) | 2-3 column grids, standard table/card layouts, responsive margins, balanced density. |
| **Desktop** | `1024px – 1280px` | `lg:` (`1024px` to `1279px`) | Side-by-side hero compositions, expanded navigation bars, multi-column dashboard card grids. |
| **Large** | `≥ 1280px` | `xl:` & `2xl:` (`1280px+`) | Max content container constraints (`max-w-7xl mx-auto`), full whitespace balance, high-fidelity visual displays. |

---

## 3. Seven Component States Standard

Every interactive component specified by the UI/UX Designer must account for:
1. **Normal / Rest:** Baseline visual styling.
2. **Hover:** Clear cursor indicator and subtle background/border contrast shift.
3. **Active / Pressed:** Visual depression or elevation change.
4. **Focus-Visible:** Accessible 2px outline with high contrast ring (`ring-2 ring-primary ring-offset-2`).
5. **Loading / Skeleton:** Layout-stable pulse or shimmer placeholder matching final component dimensions.
6. **Empty State:** Helpful graphic/icon with clear instructional call-to-action.
7. **Error State:** High-contrast semantic rose/red messaging with retry option.

---

## 4. Design Artifacts & Directory Structure

Design deliverables must be persisted in `docs/designs/<feature-name>/`:

```text
docs/designs/<feature-name>/
├── design-spec.md      # Comprehensive visual and interaction specification
└── mockup.html         # Standalone HTML/Tailwind mockup (for complex interactive layouts)
```

### Required Sections in `design-spec.md`:
1. **Overview & User Intent:** Core user tasks and informational hierarchy.
2. **Layout & Composition:** Grid architecture, container constraints, spacing scales.
3. **Typography & Color Tokens:** Fonts (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`), color tokens mapped to `app/globals.css`.
4. **5-Tier Responsive Adaptation:** Explicit breakdown from Mobile to Large screens.
5. **Interactive Component Specifications:** Complete definitions of all 7 component states.
6. **Vector Icons:** Exact `lucide-react` icon names and sizing.
7. **Anti-Slop Audit Checklist:** Explicit sign-off verifying that all Anti-Slop rules are satisfied (`Anti-Slop Audit: PASSED`).

---

## 5. Phase Transition & Quality Gate
- **Submission:** UI/UX Designer delivers `design-spec.md` (and `mockup.html` if required) to the Manager.
- **Review:** Manager confirms that requirements are met and Anti-Slop Audit passed.
- **Approval:** If layout significantly alters existing page structures or features, Manager seeks user approval.
- **Handoff:** Approved design specification is passed to the Frontend Developer Agent.
