# Creative Direction — Portfolio 2027

## Brand & Positioning

**Subject**: Balakumaran K — Full-Stack Engineer (MERN Stack, Real-Time WebSockets, REST API Architecture).  
**Audience**: Engineering hiring managers, technical leads, and fellow developers evaluating architecture depth, code quality, and product taste.  
**Primary Job**: Present real full-stack engineering work, live GitHub activity, and technical writing with clarity, restraint, and zero fluff.

## Visual Identity

- **Dark-First Canvas**: Default to Charcoal (`#0E1012`) with subtle neutral elevation (`#15181C`, `#1C2026`). Light mode is an equally intentional inverted editorial paper (`#F8FAF0` Off-white canvas, `#FFFFFF` elevated cards).
- **Restrained Signature Accent**: Lime (`#C6F432`) is used sparingly — primary CTAs, active availability indicator, `ScrollHighlight` editorial emphasis, and active focus/selection states. Never flood backgrounds or every heading with lime.
- **Editorial Typography**:
  - Display: **Space Grotesk** (architectural, geometric, tight tracking `-0.03em`).
  - Body: **Plus Jakarta Sans** (clean, readable, `line-height: 1.7` for prose).
  - Monospace: **JetBrains Mono** (technical metadata, dates, code blocks, `tabular-nums`).
- **Asymmetrical Editorial Composition**: Pair wide editorial statements and asymmetrical 2-column hero/case-study layouts with generous vertical whitespace (`clamp(4rem, 8vw, 7.5rem)` between major sections).
- **Structural Honesty**: Hairline `1px` borders define hierarchy instead of heavy drop shadows. No decorative `01 / 02` numbering on non-sequential items, no fake metrics, no fake testimonials, no placeholder `#` links.

## Motion Philosophy

- **Purposeful, Not Decorative**: Avoid repetitive fade-up animations on every card.
- **Signature Moments**:
  1. Orchestrated initial hero entrance (respecting `prefers-reduced-motion`).
  2. Top-of-viewport `ScrollProgress` hairline indicator.
  3. `ScrollHighlight` — scroll-linked lime highlight sweep behind key engineering philosophy statements.
  4. Subtle compositor-only hover/focus transitions (`transform`, `opacity`, `border-color`).
