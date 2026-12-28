# Editorial Design Direction & Structural Concepts

## Three Structural Concepts Considered

### Concept 1: Split-Screen Fixed Sidebar Monolith
- Fixed left column with bio/navigation, scrolling right column for projects and articles.
- *Trade-off*: Cramped on `1280px` laptops when paired with a desktop article Table of Contents; reduces reading column breathing room.

### Concept 2: Editorial Monograph & Index (Selected)
- **Homepage**: Asymmetric editorial hero with portrait parallax, scroll-linked Lime (`#C6F432`) statement highlight, curated featured projects with image parallax, streamlined GitHub activity, compact editorial article index, and direct contact band.
- **Projects**: 1 prominent featured project showcase + compact horizontal numbered archive rows (`01`..`05`) with small thumbnails, inline tech stack, and direct links.
- **Articles**: Editorial featured story + borderless list rows on `/articles`; `720px` publication reading column on `/articles/:slug` with unboxed margin TOC (dot indicator), GSAP reading progress bar, editorial blockquotes, and borderless callouts.
- *Why Selected*: Solves every current pain point (eliminates boxy card repetition, restores real GSAP scroll depth, gives articles a true publication feel, and preserves all existing functionality).

### Concept 3: Horizontal Timeline Gallery
- Horizontal scroll-jacked project showcase.
- *Trade-off*: Violates native scrolling preference and hurts mobile/keyboard usability.

---

## Core Visual & Motion Rules (Concept 2)
- **Palette**: Charcoal `#0E1012` (dark canvas), Off-white `#F8FAF0` (dark ink / light canvas), Lime `#C6F432` (restrained accent for primary CTAs, scroll-highlight sweep, active dot indicators, and text selection).
- **No Left-Side Border Stripes**: Zero `border-left` decorations on TOC links, blockquotes, callouts, or statement blocks.
- **GSAP + ScrollTrigger**:
  - Hero portrait vertical parallax (`scrub: true`).
  - Heading & paragraph viewport reveals (`clipPath` / subtle `y`, staggered).
  - Multiline scroll-linked Lime text highlight (`ScrollTrigger` + `scrub: true`).
  - Project image vertical parallax (`yPercent` inside `overflow: hidden`).
  - Project row reveals with subtle stagger.
  - Subtle route entrance transition in `MainLayout`.
  - Full `gsap.matchMedia()` support for `prefers-reduced-motion` and desktop-only parallax.
