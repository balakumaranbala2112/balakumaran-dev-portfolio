# Migration Plan — Portfolio 2027

Incremental, non-breaking migration from the current structure to the Portfolio 2027 architecture.

## Phase Order

1. **Phase C — Design Research & System**
   - Define `docs/redesign/design-system.md`, `docs/redesign/design-direction.md`, and `docs/redesign/page-wireframes.md`.
   - Establish Charcoal (`#0E1012`), Lime (`#C6F432`), Off-white (`#F8FAF0`) tokens for dark-first & light themes.

2. **Phase D — Architecture & Content Management**
   - Create `src/styles/tokens.css`, `src/styles/global.css`, and `src/styles/themes/`.
   - Create `src/app/` (`router/`, `providers/ThemeProvider.jsx`, `config/site.js`).
   - Create `src/data/profile.js`, `src/data/skills.js`, `src/data/navigation.js`.
   - Consolidate all 5 verified projects (`marketflow`, `talkative`, `fraudshield`, `campusconnect`, `securenotes`) into individual files under `src/content/projects/` with a unified schema and `index.js`.
   - Remove duplicate `src/data/projectsData.json`, `selectedProjects.json`, `caseStudies.js`, and legacy `projectsData.js` once all consumers migrate.
   - Remove unused `firebase` package from `package.json` (while preserving `firebase.json` and `.firebaserc` for Firebase Hosting).
   - Install `@mdx-js/rollup`, `remark-frontmatter`, `remark-mdx-frontmatter`, `remark-gfm`, `rehype-slug` (or lightweight Vite MDX plugins) for the `/articles` platform.

3. **Phase E — Visual Redesign & Core Components**
   - Build `src/components/ui/`, `src/components/common/`, `src/components/layout/` (`Navbar`, `Footer`, `MainLayout`).
   - Redesign `Home`, `About`, `Projects`, `ProjectDetail`, `Resume`, `Contact`, and `NotFound` pages under `src/features/`.

4. **Phase F — GitHub Activity & Technical Articles Platform**
   - Upgrade `src/lib/github/` and `src/features/github/` (profile stats, language breakdown, selected repos, recent public activity, accessible contribution heatmap with documented API constraints, rate-limit handling).
   - Build `src/features/articles/` and `src/content/articles/` with `/articles` index (search, category/tag filter, featured article) and `/articles/:slug` reader (TOC, reading progress, Prism syntax highlighting, copy-code button, callouts, prev/next, share, SEO).

5. **Phase G — Advanced Scroll Animation System**
   - Build `src/components/motion/` (`MotionProvider` with `reducedMotion="user"`, `ScrollProgress`, `Reveal`, `ScrollHighlight`, `PageTransition`).
   - Integrate `ScrollHighlight` on key editorial statements and `Reveal` selectively across sections.

6. **Phase H — Testing, Verification & Cleanup**
   - Remove leftover legacy files/folders after verifying zero broken imports.
   - Run `npm run lint` and `npm run build`.
   - Inspect live rendered output in browser across desktop (`1440px`, `1280px`), tablet (`768px`), and mobile (`390px`, `375px`).
   - Write `docs/content-management.md`, `docs/redesign/final-architecture.md`, and `docs/redesign/testing-report.md`.
