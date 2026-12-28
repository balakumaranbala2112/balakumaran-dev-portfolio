# Page Wireframes — Portfolio 2027

## 1. Homepage (`/`)
```text
+------------------------------------------------------------------+
| Navbar: Brand | Home  About  Projects  Articles  Resume  Contact | [Theme]
+------------------------------------------------------------------+
| HERO (Asymmetric 7/5 Grid)                                       |
| [Status: Open to Full-Stack Roles]                               |
| Balakumaran K — Full-Stack MERN Engineer          +------------+ |
| Concise positioning statement.                    |  Portrait  | |
| [View Projects]  [Read Articles]  [Resume]        |   Frame    | |
| Verified Socials (GitHub, LinkedIn, Email)        +------------+ |
+------------------------------------------------------------------+
| ENGINEERING PHILOSOPHY (Editorial Band)                          |
| <ScrollHighlight>                                                |
|   "I build reliable, observable full-stack web applications..."  |
| </ScrollHighlight>                                               |
+------------------------------------------------------------------+
| SELECTED PROJECTS (Featured 1+2 Asymmetric Grid)                 |
| [Large Featured Case Study Card: MarketFlow]                     |
| [Card: Talkative]          [Card: FraudShield]                   |
| -> View all projects                                             |
+------------------------------------------------------------------+
| TECHNICAL CAPABILITIES (4-Column Clean Matrix)                   |
| Frontend | Backend & APIs | Databases | DevOps & Tooling         |
+------------------------------------------------------------------+
| GITHUB ACTIVITY (Live Stats + Heatmap + Languages + Repos/Events)|
| [Repos] [Stars] [Forks] [Followers]                              |
| [Contribution Heatmap]                                           |
| [Languages Breakdown]        [Selected Repos / Recent Activity]  |
+------------------------------------------------------------------+
| LATEST ARTICLES (3-Column Editorial List)                        |
| [Article 1]      [Article 2]      [Article 3]                    |
+------------------------------------------------------------------+
| CONTACT CTA BAND                                                 |
| Let's build something reliable together.  [Get in Touch] [Email] |
+------------------------------------------------------------------+
```

## 2. About (`/about`)
- Editorial Intro + Portrait
- Core Engineering Philosophy (`ScrollHighlight`)
- Technical Skills Matrix (Categorized, no fake percentage bars)
- Education & Engineering Timeline
- Engineering Interests & Career Direction

## 3. Projects (`/projects`) & Project Detail (`/projects/:slug`)
- **Index**: Compact header + project count, Search input + Category/Tech filter pills (synced to URL query params), Responsive 2-column project grid.
- **Detail**: Breadcrumb -> Case Study Hero (Title, Role, Timeline, Category, Repo/Live links) -> Sticky Sidebar TOC + Main Content (Overview & Problem, Architecture, Technical Decisions, Key Features, Screenshots Gallery, Engineering Challenges, Next Project).

## 4. Articles (`/articles`) & Article Detail (`/articles/:slug`)
- **Index**: Editorial header, Featured Article banner, Search + Category & Tag filters, Responsive article grid with reading time, date, cover, tags.
- **Detail**: Top reading progress bar, Article header (title, subtitle, author, date, reading time, category, tags), Cover image, 2-column layout (Main MDX prose `68ch` + Sticky Table of Contents on desktop), Prism syntax-highlighted code blocks with Copy button, Callouts, Blockquotes, Tables, Related Articles, Previous/Next navigation, Share actions.

## 5. Resume (`/resume`) & Contact (`/contact`)
- **Resume**: Clean print-friendly layout with prominent `Download PDF` and `View Drive PDF` actions, Summary, Experience/Projects, Technical Skills, Education.
- **Contact**: 2-column layout (Form first on mobile: Name, Email, Subject, Message with inline validation & EmailJS submission + Direct Email fallback; Sidebar: Email, Location, Response time, verified GitHub/LinkedIn links).
