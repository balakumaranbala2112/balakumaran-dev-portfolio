# Project Audit — `balakumaran-dev-portfolio`

This audit documents the current state, strengths worth preserving, and issues identified across the existing codebase before any redesign edits.

---

## 1. Stack & Dependencies (`package.json`)

- **Core**: React `19.2.0`, React DOM `19.2.0`, Vite `7.3.1`, React Router `7.13.0`.
- **Animation**: `framer-motion` `^12.43.0` is installed in `package.json` but **unused** across `src/` (current components rely on CSS transitions + a custom `useInView` hook).
- **Unused / Heavy Dependencies**:
  - `firebase` (`^12.10.0`) is listed in `dependencies` but is **not imported anywhere** in `src/`. Only Firebase Hosting (`firebase.json`, `.firebaserc`) is used for deployment.
  - `prismjs` (`^1.30.0`) is used in `TerminalHero.jsx`, which is currently not rendered in `Home.jsx`. We will repurpose `prismjs` (or pair it with MDX code blocks) for the technical articles platform.
- **Integrations Worth Preserving**:
  - `@emailjs/browser` (`^4.4.1`) in `Contact.jsx` using `VITE_EMAIL_SERVICE_ID`, `VITE_EMAIL_TEMPLATE_ID`, `VITE_EMAIL_PUBLIC_KEY`.
  - `vite-plugin-pwa` (`^1.2.0`) in `vite.config.js` with offline fallback (`/offline.html`), font caching, image caching, and `NetworkOnly` for EmailJS.
  - `firebase.json` SPA rewrite (`**` -> `/index.html`).

---

## 2. Routing & Pages (`src/routes/router.jsx`)

- **Existing Routes**: `/`, `/about`, `/projects`, `/projects/:slug`, `/projects/:id`, `/resume`, `/contact`, `*` (`NotFound`).
- **Missing Routes**: `/articles` and `/articles/:slug` (requested in Part 10).
- **Lazy Loading**: All pages and `MainLayout` are lazy-loaded with `Suspense` fallback `<PageLoader />`. Good pattern to preserve.

---

## 3. Data & Content Issues

- **Duplicate Project Data Sources**:
  - `src/data/projectsData.js` (748 lines, 5 projects: `marketflow`, `talkative`, `fraudshield`, `campusconnect`, `securenotes`)
  - `src/data/projectsData.json`
  - `src/data/selectedProjects.json` (3 projects, some with `githubLink: "#"`)
  - `src/data/caseStudies.js` (legacy projects like `studybuddy-ai` with `liveUrl: "#"`, `githubUrl: "#"`)
- **Placeholder & Broken Links**:
  - `Contact.jsx`: `https://dev.to/yourusername` and `https://medium.com/@yourusername` (placeholder URLs).
  - `Navbar.jsx`: `https://twitter.com/` (generic root URL without handle).
  - `projectsData.js` / `caseStudies.js` / `selectedProjects.json`: `liveUrl: "#"` on projects without live deployments.
- **Unverified / Hardcoded Stats**:
  - `Hero.jsx` has hardcoded `STATS` (`3+ Full-Stack Apps`, `500+ Git Commits`, `Sub-50ms Real-Time Latency`) and `Testimonials.jsx` is commented out in `Home.jsx`. These should be removed or replaced with verified factual statements.

---

## 4. Design System, CSS & Typography Issues

- **Inconsistent Color Palette**: Light mode uses `#f8fafc` / `#2563eb` (blue), dark mode uses `#111113` / `#4f8ef7`. Does not reflect the target Charcoal (`#0E1012`), Lime (`#C6F432`), Off-white (`#F8FAF0`) editorial identity.
- **Font Loading & Token Mismatch**:
  - `index.html` loads `Manrope`, `Plus Jakarta Sans`, `Space Grotesk`.
  - `src/styles/base/variables.css` imports 6 more font families (`Space Grotesk`, `DM Sans`, `JetBrains Mono`, `Geist Mono`, `Manrope`, `Poppins`, `Plus Jakarta Sans`) in two separate `@import url(...)` calls, causing redundant network requests.
  - `--font-mono` in `variables.css` is mistakenly set to `"Manrope", sans-serif` instead of a monospace font.
- **CSS Fragmentation**: 36+ separate CSS files with mixed naming conventions (`home.css`, `contact.css`, `Resume.css`, `project-details.css`) and inconsistent spacing/radius tokens.
- **Theme Initialization Flash**: `useTheme.js` defaults to system preference on first load and toggles `document.body.classList.add("dark")` inside `useEffect`, which can cause a light-to-dark flash on initial paint in a dark-first design.

---

## 5. GitHub Integration (`useGitHubStats.js` & `Githubstats.jsx`)

- **What Works Well**:
  - Fetches `https://api.github.com/users/balakumaranbala2112` and `/repos?per_page=100&sort=updated` in parallel with `Promise.all`.
  - Caches in `sessionStorage` for 30 minutes to respect the 60 req/hr unauthenticated rate limit.
  - Provides loading skeletons and error fallback link.
- **Gaps & Improvements Needed**:
  - Filename casing mismatch (`Githubstats.jsx` vs `GitHubStats.css`).
  - Does not handle HTTP 403/429 rate-limit headers (`X-RateLimit-Reset`) explicitly with a clear user message or stale-cache fallback.
  - Missing **recent public activity** (`/users/{username}/events/public`).
  - Contribution heatmap: The unauthenticated GitHub REST API does not expose the full 365-day contribution calendar graph (that requires GitHub's GraphQL API with an authenticated token, which must NEVER be exposed in frontend code). We should investigate a reliable unauthenticated public endpoint/embed or clearly document the limitation and fallback.

---

## 6. Accessibility & SEO

- **Good**: `aria-hidden="true"` on decorative icons, `aria-label` on sections and social links, semantic `<main>`/`<footer>`/`<header>`.
- **Needs Improvement**:
  - Missing skip-to-content link.
  - `Navbar.jsx` has a `console.log(menuOpen)` debug statement and uses `<a>` / `<NavLink>` without consistent `:focus-visible` ring tokens.
  - `prefers-reduced-motion` is not systematically enforced across CSS transitions and animations.
  - `index.html` references `/og-preview.png` (verify whether this file exists in `public/` — `Get-ChildItem public` did not list `og-preview.png`!).
  - `vite.config.js` PWA `theme_color` is `#0f172a` (needs updating to `#0E1012`).
