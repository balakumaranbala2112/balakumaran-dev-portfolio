# Final Architecture — Portfolio 2027

## Overview

The redesigned portfolio is organized around feature modules, reusable UI & motion primitives, and single-source-of-truth content directories.

```text
src/
  app/
    providers/
      ThemeProvider.jsx       # Dark-first (#0E1012) & Light (#F8FAF0) theme context
    router/
      router.jsx              # Lazy-loaded routes including /articles & /articles/:slug
  components/
    common/
      PageLoader.jsx          # Suspense fallback + ScrollToTop
      SEO.jsx                 # Per-route document title & meta description updates
    layout/
      Layout.css
      MainLayout.jsx          # ScrollProgress + Navbar + Outlet + Footer
      Navbar.jsx              # Responsive nav, skip link, theme toggle, mobile drawer
      Footer.jsx              # Verified links & navigation
    motion/
      motion.css
      MotionProvider.jsx      # Framer Motion MotionConfig reducedMotion="user"
      Reveal.jsx              # Viewport-triggered compositor reveal
      ScrollHighlight.jsx     # Scroll-linked multiline text highlight
      ScrollProgress.jsx      # Top-of-page scroll progress hairline
    ui/
      index.jsx               # Button, Badge, SectionHeader, Skeleton
      ui.css
  content/
    articles/                 # Auto-discovered .mdx files + index.js
    projects/                 # Individual project modules + index.js (single source of truth)
  data/
    navigation.js             # Primary & footer links
    profile.js                # Bio, availability, education, verified socials
    skills.js                 # Categorized technical stack
  features/
    about/                    # AboutPage.jsx + About.css
    articles/                 # ArticlesPage.jsx, ArticleDetailPage.jsx, mdxComponents.jsx, Articles.css
    contact/                  # ContactPage.jsx (EmailJS + fallback) + Contact.css
    github/                   # GitHubActivity.jsx + GitHubActivity.css
    home/                     # HomePage.jsx + Home.css
    projects/                 # ProjectsPage.jsx, ProjectDetailPage.jsx, Projects.css
    resume/                   # ResumePage.jsx + Resume.css
  hooks/
    useGitHubStats.js         # Hook wrapping githubClient.js
    useTheme.js               # Theme hook
  lib/
    github/
      githubClient.js         # GitHub REST API + public calendar + 30m cache + rate-limit handling
  pages/
    NotFound.jsx              # 404 page
  styles/
    tokens.css                # Dark-first Charcoal/Lime/Off-white & Light theme tokens
    global.css                # Base typography, focus-visible, skip-link, reduced-motion
```
