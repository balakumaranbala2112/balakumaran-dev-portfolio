# Source Audit — Pre-Editorial Redesign

Audit of the current `balakumaran-dev-portfolio` codebase on `main` before the editorial redesign.

## 1. Missing Animation Implementations
- **No scroll animation library installed**: `package.json` has no GSAP or Framer Motion dependency.
- **No Hero Image Parallax**: `HomePage.jsx` renders a static portrait `<img>` inside `.home-hero__portrait`.
- **No Scroll-Linked Text Highlight**: Removed in the previous pass; no scroll-progress-linked `ScrollTrigger` highlight exists.
- **No Heading/Paragraph Reveals or Project Image Parallax**: Sections and project rows render statically.
- **No Route Transitions**: `MainLayout.jsx` renders `<Outlet />` directly without a subtle route entrance transition.

## 2. CSS Conflicts, Repeated Card Structures & Excessive Borders
- **Repeated Rounded Box Pattern**: `.featured-project-card`, `.project-card`, `.home-article-card`, `.art-card`, `.gh-stat-card`, `.gh-panel`, `.gh-repo-card`, `.about-card`, and `.about-edu-card` all share the exact same `background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md)` box treatment.
- **Left-Side Border Stripes**:
  - `src/features/articles/Articles.css`: `.art-toc__link` uses `border-left: 2px solid`, `.art-prose blockquote` uses `border-left: 3px solid var(--accent)`, `.art-callout--note/tip/warning` use `border-left: 3px solid`.
  - `src/features/about/About.css`: `.about-statement` uses `border-left: 3px solid var(--accent)`.
- **Boxed Table of Contents**: `.art-toc` renders inside a bordered surface box on desktop instead of an unboxed editorial margin index, and lacks a compact mobile TOC treatment.
- **Cross-Feature CSS Coupling**: `HomePage.jsx` and `ProjectsPage.jsx` both render large 2-column image-top cards that feel heavy and repetitive, especially on `/projects` where a compact horizontal archive row is far more scannable.
- **Navbar**: `Navbar.jsx` keeps theme toggle on the right, while `MainLayout.jsx` mounts `WhatsAppButton` as a floating bottom-right FAB that needs to be removed.

## 3. Article & Whitespace Problems
- **Articles Index (`ArticlesPage.jsx`)**: Renders a 2-column card grid identical to Projects instead of an editorial publication list.
- **Article Detail (`ArticleDetailPage.jsx`)**: Lacks a reading progress indicator, uses boxed TOC and left-bordered blockquotes/callouts, and has tight vertical rhythm between headings and prose.
- **Repeated Eyebrow Labels**: Nearly every section (`Hero`, `HomeIntro`, `FeaturedProjects`, `GitHubActivity`, `LatestArticles`, `About`, `Projects`, `Articles`, `Resume`, `Contact`) opens with a monospace kicker/eyebrow above the heading.

## 4. Dependencies & Skills Verification
- **Dependencies**: `@emailjs/browser`, `@mdx-js/rollup`, `prismjs`, `react` 19, `react-dom`, `react-icons`, `react-router-dom`, `rehype-slug`, `remark-frontmatter`, `remark-gfm`, `remark-mdx-frontmatter`. No unused `firebase` or `framer-motion` remains.
- **Skills**: `.agents/skills/` is present with `frontend-design`, `ui-ux-pro-max`, `web-design-guidelines`, and `vercel-react-best-practices`.
