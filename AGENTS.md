# AGENTS.md — Portfolio 2027 Engineering & Design Rules

Permanent project-specific rules for `balakumaran-dev-portfolio`. All contributors and AI agents must follow these rules throughout the redesign and future maintenance.

---

## 1. Existing Project Stack

- **Framework**: React 19 (`react`, `react-dom` ^19.2.0)
- **Bundler**: Vite 7 (`vite` ^7.3.1, `@vitejs/plugin-react` ^5.1.1)
- **Routing**: React Router v7 (`react-router-dom` ^7.13.0) with `createBrowserRouter` and lazy-loaded route components
- **Animation**: Framer Motion (`framer-motion` ^12.43.0)
- **Icons**: `react-icons` ^5.6.0
- **Syntax Highlighting**: `prismjs` ^1.30.0 (used in terminal/code blocks)
- **Contact Form**: `@emailjs/browser` ^4.4.1 (configured via `VITE_EMAIL_SERVICE_ID`, `VITE_EMAIL_TEMPLATE_ID`, `VITE_EMAIL_PUBLIC_KEY`)
- **PWA & Hosting**: `vite-plugin-pwa` ^1.2.0 + Firebase Hosting (`firebase.json`, `public` -> `dist`, SPA rewrite to `/index.html`)
- **Linting**: ESLint 9 (`eslint.config.js` / `npm run lint`)

---

## 2. Project Architecture

Target directory structure under `src/`:

```text
src/
  app/
    router/        # createBrowserRouter & lazy route definitions
    providers/     # ThemeProvider, MotionConfig (reduced motion), etc.
    config/        # Site metadata, feature flags, environment config
  components/
    ui/            # Reusable primitives (Button, Badge, Card, Input, Skeleton, etc.)
    common/        # Shared domain-agnostic widgets (PageLoader, ScrollToTop, SEO)
    layout/        # MainLayout, Navbar, Footer
    motion/        # ScrollHighlight, Reveal, ScrollProgress, PageTransition
  features/
    home/          # Homepage sections
    about/         # About page sections
    projects/      # Project archive, toolbar, case study blocks
    github/        # GitHub activity dashboard, heatmap, language breakdown
    articles/      # MDX article index, reader, TOC, callouts, code blocks
    contact/       # Contact form & EmailJS integration
  content/
    projects/      # Individual project modules + index.js (single source of truth)
    articles/      # Individual .mdx articles + index/loader
  data/
    profile.js     # Personal bio, availability, social links, education
    skills.js      # Categorized technical skills
    navigation.js  # Primary nav & footer links
  hooks/           # Shared custom hooks (useTheme, useGitHubStats, useMediaQuery, etc.)
  lib/
    github/        # GitHub API client, caching, rate-limit handling
    utils/         # Formatting, reading-time, slug helpers
  styles/
    tokens.css     # Design tokens (light & dark themes, spacing, typography)
    global.css     # Reset, base styles, focus-visible, reduced-motion
    themes/        # Theme-specific overrides if needed
```

Rules:
- Do not create empty folders without a purpose.
- Avoid giant monolithic components (>300 lines) and giant CSS files.
- Keep `src/content/projects/` as the **single source of truth** for all project cards, featured projects, and case study detail pages. Do not maintain duplicate JSON/JS project lists.

---

## 3. Design System Rules

- **Dark-first visual identity** with full light-theme parity (`body.dark` / `data-theme`).
- **Brand Color References**:
  - Charcoal: `#0E1012` (primary dark canvas)
  - Lime: `#C6F432` (restrained signature accent — use intentionally for primary CTAs, active indicators, and key highlights; never flood every section)
  - Off-white: `#F8FAF0` (primary dark-mode text / light-mode canvas tint)
- **Typography**: Editorial display + clean body + true monospace (`JetBrains Mono` / `Geist Mono`) for code and technical metadata. Never assign a sans-serif font to `--font-mono`.
- **Restraint**: Intentional whitespace, asymmetrical editorial layouts where appropriate, subtle hairline borders, no generic SaaS card-kit clutter or rainbow gradients.

---

## 4. Component Reuse & Dependency Rules

- Reuse `src/components/ui/`, `src/components/motion/`, and `src/components/common/` across all pages.
- Do not duplicate implementations across features (e.g., one `TechBadge`, one `Skeleton`, one `ScrollHighlight`, one `Reveal`).
- **No unnecessary dependencies**: Do not add heavy UI libraries (e.g., MUI, Chakra, AntD) or backend/database packages. Only add dependencies that directly serve a required capability (e.g., `@mdx-js/rollup` for MDX articles).
- Remove unused dependencies (such as unused `firebase` SDK if only Firebase Hosting CLI is used) when verified unused.

---

## 5. Content Management & Integrity Rules

- **No fake project metrics** (e.g., invented user counts, fake latency numbers, or fabricated revenue).
- **No fake testimonials** (never invent quotes from fictional clients or colleagues).
- **No placeholder links in public UI**: Never render `href="#"`, `https://dev.to/yourusername`, `https://medium.com/@yourusername`, or generic `https://twitter.com/` without a real handle. If a live demo URL does not exist, omit the live demo button or mark it clearly as source-only.
- **Real GitHub data only**: Never fabricate stars, commits, or contribution counts.
- **Projects**: Add/edit/remove projects exclusively via `src/content/projects/<slug>.js` and register in `src/content/projects/index.js`. Support `status: "published" | "draft" | "archived"` and `featured: boolean`.
- **Articles**: Add/edit/remove articles exclusively via `src/content/articles/<slug>.mdx`. Drafts (`published: false`) must never appear in public listings or routes in production.

---

## 6. Accessibility & Responsive Design Rules

- Semantic HTML first (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`, `<button>`, `<a>`).
- Visible `:focus-visible` ring on all interactive controls; never remove outline without a replacement.
- Skip-to-content link for keyboard users.
- All icon-only buttons must have `aria-label`; decorative icons must have `aria-hidden="true"`.
- All `<img>` elements must have meaningful `alt` (or `alt=""` if decorative) and explicit dimensions or aspect-ratio containers to prevent CLS.
- Test and ensure zero horizontal overflow across `1440px`, `1280px`, `768px`, `390px`, and `375px`.

---

## 7. Animation Principles

- Use Framer Motion (`framer-motion`) for orchestrated entrances, `ScrollHighlight`, `ScrollProgress`, and subtle interactive transitions.
- Animate compositor-friendly properties (`transform`, `opacity`, `clip-path` / `background-size` where appropriate) only.
- **Strictly respect `prefers-reduced-motion`**: wrap app in `<MotionConfig reducedMotion="user">` and provide CSS `@media (prefers-reduced-motion: reduce)` fallbacks.
- Do not animate every element, do not use scroll hijacking, and avoid repetitive fade-up on every block.

---

## 8. Git Safety & Testing Requirements

- **Never**: force push, reset hard, delete user changes, push directly to `main`, or merge into `main` without explicit user approval.
- Work on `redesign/portfolio-2027` (or a designated feature branch).
- **Never expose secrets** (no GitHub PATs, no private API keys in frontend source).
- Before concluding any implementation phase:
  - Run `npm run lint` (0 errors).
  - Run `npm run build` (clean Vite production build + PWA precache).
  - Inspect rendered pages in a real browser across desktop, tablet, and mobile viewports when browser tooling is available.
