# Redesign Skill Workflow Guide

This document defines the installed UI/engineering skills in `.agents/skills/`, how they map to each phase of the Portfolio 2027 transformation, and how overlapping or conflicting rules are resolved.

## Installed Skills Inventory

All skills are installed at the project level in `.agents/skills/` for Antigravity discovery:

1. **`frontend-design`** (from `anthropics/skills`)
   - **Location**: `.agents/skills/frontend-design/SKILL.md`
   - **Responsibility**: Creative direction, aesthetic point of view, typography selection, layout composition, avoiding generic AI-generated templates, and editorial copywriting.
2. **`ui-ux-pro-max`** (from `nextlevelbuilder/ui-ux-pro-max-skill` via `ui-ux-pro-max-cli init --ai antigravity`)
   - **Location**: `.agents/skills/ui-ux-pro-max/SKILL.md` (along with companion `design`, `design-system`, `ui-styling`, `brand`, `banner-design`, `slides`)
   - **Responsibility**: Design system research, color palette & typography pairing validation, UX patterns, chart/data-viz selection, and design consistency.
   - **Note**: Python 3 is not installed in the current Windows environment, so `scripts/search.py` CLI is unavailable; we consult the `SKILL.md` Quick Reference and `.agents/skills/ui-ux-pro-max/data/` directly.
3. **`web-design-guidelines`** (from `vercel-labs/agent-skills`)
   - **Location**: `.agents/skills/web-design-guidelines/SKILL.md` + `references/command.md`
   - **Responsibility**: Accessibility (WCAG, ARIA, keyboard navigation, focus states), form usability, image attributes, responsive layout, performance checks, and final UI quality review.
4. **`vercel-react-best-practices`** (from `vercel-labs/agent-skills`)
   - **Location**: `.agents/skills/vercel-react-best-practices/SKILL.md` + `rules/`
   - **Responsibility**: React component architecture, eliminating waterfalls, bundle size optimization, re-render optimization, and rendering performance.
   - *Note*: Ignore Next.js-specific rules (e.g., `next/dynamic`, RSC/Server Actions) since this project uses **Vite + React 19 + React Router v7**. Apply all client-side React, bundle, rendering, and JS performance rules.

---

## Stage-by-Stage Skill Assignment

| Stage | Primary Skill | Supporting Skill | Purpose |
| :--- | :--- | :--- | :--- |
| **Design Research & System** | `ui-ux-pro-max` | `frontend-design` | Establish color tokens, typography scale, spacing, and UX patterns. |
| **Creative Direction & Wireframes** | `frontend-design` | `ui-ux-pro-max` | Define distinctive dark-first visual identity, editorial hierarchy, and layout wireframes. |
| **Architecture & Components** | `vercel-react-best-practices` | — | Structure features, hooks, lazy routes, memoization, and state management. |
| **Visual Implementation** | `frontend-design` | `vercel-react-best-practices` | Build pages and components with intentional typography, restraint, and clean React code. |
| **QA & Accessibility Review** | `web-design-guidelines` | `vercel-react-best-practices` | Audit focus states, keyboard nav, reduced motion, contrast, forms, and images. |

---

## Conflict Resolution & Precedence

1. **User Brief Wins**: Explicit user requirements (e.g., Charcoal `#0E1012`, Lime `#C6F432`, Off-white `#F8FAF0`, dark-first design, `ScrollHighlight`, Framer Motion) always override generic skill warnings (e.g., `frontend-design` noting that near-black + acid-green can be a cliché if used thoughtlessly—we use it with restraint and editorial discipline).
2. **Vite vs. Next.js**: `vercel-react-best-practices` includes Next.js RSC rules; those do not apply to this Vite SPA. Use `React.lazy` + `Suspense` instead of `next/dynamic`.
3. **Motion Restraint**: Both `frontend-design` and `web-design-guidelines` agree: avoid gratuitous fade-up animations on every element, animate only `transform`/`opacity`, and strictly honor `prefers-reduced-motion`.
4. **Repository Rules (`AGENTS.md`)**: Project-specific rules in `AGENTS.md` (no fake metrics, no exposed tokens, preserving working integrations) take precedence over any skill recommendation.
