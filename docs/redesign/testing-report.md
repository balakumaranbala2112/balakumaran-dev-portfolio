# Testing & Quality Control Report — Portfolio 2027

## 1. Linting (`npm run lint`)
- **Status**: **Passed** (exit code `0`, 0 errors, 0 warnings).
- **Config**: Added ESLint 9 flat config at `eslint.config.js` using `@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, and `globals`.

## 2. Production Build (`npm run build`)
- **Status**: **Passed** (exit code `0`, built in `3.12s`).
- **Bundle Output**:
  - 540 modules transformed.
  - Lazy-loaded route chunks generated for `HomePage`, `AboutPage`, `ProjectsPage`, `ProjectDetailPage`, `ArticlesPage`, `ArticleDetailPage`, `ResumePage`, `ContactPage`, and `NotFound`.
  - PWA service worker (`dist/sw.js` and `dist/workbox-8376c680.js`, 56 precache entries) generated cleanly.

## 3. Browser Inspection
- **Status**: **Not Run / Blocked** (Chrome DevTools remote debugging unavailable in this environment).
- **Observed Error**: `Could not find DevToolsActivePort for chrome at C:\Users\acer\AppData\Local\Google\Chrome\User Data\DevToolsActivePort`.
- **How to Run Browser QA**:
  1. Launch Chrome and enable remote debugging at `chrome://inspect/#remote-debugging`.
  2. Run `npm run preview -- --port 4173 --host 127.0.0.1` (or `npm run dev`).
  3. Inspect `/`, `/about`, `/projects`, `/projects/marketflow`, `/articles`, `/articles/browser-request-lifecycle`, `/resume`, and `/contact` at `1440px`, `1280px`, `768px`, `390px`, and `375px`.
