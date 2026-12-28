# Current Architecture

## Directory Overview (Pre-Redesign)

```text
src/
  App.jsx                  # Suspense + RouterProvider
  main.jsx                 # Base CSS imports + PWA registerSW
  routes/
    router.jsx             # Lazy-loaded routes (Home, About, Projects, ProjectDetail, Resume, Contact, NotFound)
  layouts/
    MainLayout.jsx         # ScrollToTop + Navbar + Outlet + Footer
    Navbar.jsx             # Desktop nav + mobile drawer + theme toggle
    Footer.jsx             # Minimal copyright footer
  pages/
    Home.jsx               # Hero, FeaturedProjects, GitHubStats, HireMe (AboutPreview, Stats, Testimonials commented out)
    About.jsx              # AboutHero, Skills, Timeline, Hobbies
    Projects.jsx           # Search, filter, pagination over projectsData
    ProjectDetail.jsx      # Case study page with ScrollSpy TOC
    Resume.jsx             # Structured resume view + PDF download/view
    Contact.jsx            # EmailJS form + validation + socials
    NotFound.jsx           # 404 fallback
  components/
    PageLoader.jsx
    ScrollToTop.jsx
    about/                 # AboutHero, Hobbies, Skills, Timeline
    home/                  # Hero, FeaturedProjects, HomeProjectCard, Githubstats, HireMe, (+ unused AboutPreview, Stats, TerminalHero, Testimonials)
    projects/              # FeatureCard, Pagination, ProjectArchitecture, ProjectButtons, ProjectCard, ProjectGallery, ProjectHero, ProjectSkeleton, ProjectsToolbar, TechBadge
  data/
    projectsData.js        # Primary 5-project dataset
    projectsData.json      # Duplicate JSON
    selectedProjects.json  # Duplicate 3-project JSON
    caseStudies.js         # Legacy case studies
  hooks/
    useGitHubStats.js      # GitHub REST API + 30m sessionStorage cache
    useInView.js           # IntersectionObserver wrapper
    useTheme.js            # Light/dark toggle via body.dark + localStorage
  styles/
    base/                  # reset, variables, globals, typography, utilities
    components/            # 1-to-1 CSS per component
    pages/                 # 1-to-1 CSS per page
```

## Key Observations

- **Preserved Core**: React 19 + Vite 7 + React Router v7 lazy routing + PWA (`vite-plugin-pwa`) + EmailJS contact integration + Firebase Hosting config.
- **Technical Debt**:
  - 4 overlapping project data files in `src/data/`.
  - Unused components in `src/components/home/` (`AboutPreview.jsx`, `Stats.jsx`, `Testimonials.jsx`).
  - Unused `firebase` dependency in `package.json`.
  - No centralized `ui/`, `common/`, or `motion/` component layers.
  - No MDX pipeline or articles feature yet.
