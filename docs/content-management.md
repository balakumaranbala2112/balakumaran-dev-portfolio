# Content Management Guide

This guide explains how to add, edit, or remove **Projects** and **Technical Articles** in `balakumaran-dev-portfolio`.

---

## 1. Managing Projects

All projects live in `src/content/projects/` and are exported through `src/content/projects/index.js`. Every project grid, featured section, resume summary, and `/projects/:slug` case study page reads from this single source of truth.

### Add a New Project

1. Create a new file `src/content/projects/<slug>.js`:

```js
export const myProject = {
  slug: "my-project",
  name: "My Project",
  subtitle: "Short one-line summary for cards and SEO.",
  description: "Full overview paragraph for the case study page.",
  category: "Full-Stack", // e.g., "Full-Stack", "Real-Time", "AI & ML", "EdTech"
  period: "4 Weeks",
  role: "Full-Stack Engineer",
  featured: false,        // true = shown on Homepage Featured Projects
  status: "published",    // "published" | "draft" | "archived"
  stack: ["React 19", "Node.js", "MongoDB"],
  coverImage: "/assets/projects/my-project/cover.png",
  screenshots: [
    {
      src: "/assets/projects/my-project/screen-1.png",
      title: "Dashboard",
      caption: "Overview of the main workspace.",
    },
  ],
  repoUrl: "https://github.com/balakumaranbala2112/my-project",
  liveUrl: null, // Set verified URL or null (never use "#")
  architecture: {
    summary: "High-level architecture summary.",
    frontend: "React 19 + Vite",
    backend: "Node.js + Express",
    database: "MongoDB Atlas",
    auth: "JWT",
    deployment: "Vercel + Render",
  },
  challenges: [
    { title: "Challenge Title", detail: "How it was solved." },
  ],
  decisions: [
    { title: "Decision Title", detail: "Why this approach was chosen." },
  ],
  features: [
    { title: "Feature Name", description: "What it does." },
  ],
  learnings: ["Key takeaway."],
};
```

2. Register it in `src/content/projects/index.js`:

```js
import { myProject } from "./my-project";

export const ALL_PROJECTS = [
  marketflow,
  talkative,
  fraudshield,
  campusconnect,
  securenotes,
  myProject,
];
```

### Edit or Delete a Project
- **Edit**: Update `src/content/projects/<slug>.js`.
- **Hide / Draft / Archive**: Change `status` to `"draft"` or `"archived"`. Drafts and archived projects are excluded from `publishedProjects`.
- **Delete**: Remove the project from `ALL_PROJECTS` in `src/content/projects/index.js` and delete its file.

---

## 2. Managing Technical Articles (MDX)

Articles are automatically discovered from `src/content/articles/*.mdx` via Vite's `import.meta.glob`. You do **not** need to update a separate registry file.

### Add a New Article

Create `src/content/articles/<slug>.mdx`:

```mdx
---
title: "Article Title"
subtitle: "Optional subtitle shown below the main heading."
slug: "my-article-slug"
description: "Concise summary for article cards and meta description."
publishedAt: "2026-12-28"
updatedAt: "2026-12-29"
category: "Web Fundamentals"
tags: ["React", "Performance"]
coverImage: "/images/articles/cover.png"
featured: false
published: true
---

Write standard Markdown + MDX here.

<Callout type="tip" title="Pro Tip">
  Use Callout (`note`, `tip`, `warning`) and Figure components directly.
</Callout>
```

### Drafts, Updates, and Deletion
- **Drafts**: Set `published: false` in frontmatter. Drafts are automatically excluded from `/articles`, `/articles/:slug`, and the Homepage.
- **Edit**: Edit the `.mdx` file directly. Headings (`##`, `###`) automatically populate the sticky Table of Contents, and reading time is recalculated automatically.
- **Delete**: Delete the `.mdx` file from `src/content/articles/`.
