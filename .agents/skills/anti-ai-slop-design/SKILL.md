---
name: anti-ai-slop-design
description: >-
  Enforces a strict, bespoke Neo-Brutalist & Utilitarian design system. Prevents generic "AI Slop"
  (purple gradients, rounded-2xl cards, pastel blurs, fake metric chips, floating emoji pills)
  and ensures high-density, high-contrast, keyboard-first craftsmanship.
---

# Anti-AI Slop Design System (Neo-Brutalist & Utilitarian)

This skill governs the aesthetic and interface engineering standards for this portfolio and its management dashboard. It guarantees distinct, high-craft, engineer-grade interfaces while strictly preventing typical "AI Slop" design patterns.

---

## 1. Negative Constraints (What NEVER to do)

- **NO Rounded Borders**: NEVER use `rounded-lg`, `rounded-xl`, `rounded-2xl`, or `rounded-full` on cards, panels, buttons, inputs, or badges. Every UI element MUST have `rounded-none` (`border-radius: 0 !important`).
- **NO AI Slop Gradients**: NEVER use purple/violet/indigo gradient buttons (`bg-gradient-to-r from-purple-500 to-indigo-600`) or rainbow accent glows.
- **NO Blurry Pastel Backdrops**: NEVER use `backdrop-blur-md` with pastel tinted backgrounds for cards.
- **NO Floating Emoji Pills**: Avoid gimmicky tags like "✨ AI Magic", "🚀 Status", or fake percentage chips ("+14.2%").
- **NO Meaningless Skeuomorphic Bloat**: Do not add unnecessary decorative charts, fake graphs, or slow bouncy animations where clean monospace data tables perform better.
- **NO Bloated UI Libraries**: Avoid pulling in heavy component libraries when semantic HTML, clean CSS variables, and native forms are lighter, faster, and cleaner.

---

## 2. Positive Design Principles (What ALWAYS to do)

- **Zero Border-Radius Everywhere**: Sharp, geometric edges matching industrial brutalist aesthetics.
- **Monochrome & High Contrast Palette**:
  - Light mode: Clean paper white (`--page`), sharp dark borders (`--border`, `--border-strong`), jet black text (`--heading`, `--text`).
  - Dark mode: Deep black (`--page: #0b0b0b`), subtle gray borders (`--border: #252525`), crisp text (`--heading: #f5f5f5`).
- **Hairline Borders**: Clean `1px solid var(--border)` or `border-border` bounding boxes.
- **Monospace Typography for Technical Data**:
  - JetBrains Mono (`font-mono`, `var(--font-mono)`) for labels, index numbers (`[01]`, `[SYS:OK]`), keys, tags, timestamps, and button actions.
  - Inter Variable (`font-sans`, `var(--font-sans)`) for editorial copy, long descriptions, and form inputs.
- **High-Density Information Architecture**: Tabular layouts, clear key-value metadata pairs, compact spacing, responsive tables.
- **Tactile Invert Hover Interactions**: Buttons invert colors on hover/focus (e.g. black background with white text switches to white background with black text, or vice versa).
- **Keyboard-First & Accessible**: Clean focus outlines (`outline: 2px solid var(--focus)`), visible focus states, standard form controls.
- **Performance & Efficiency First**: Zero runtime bloat, minimal client JavaScript, fast server rendering, zero layout shift.
