# Content Management Guide

This guide explains how to manage **Technical Articles** (local MDX and external publications) and **Projects** in `balakumaran-dev-portfolio`.

---

## 1. Creating a Local MDX Article

Local articles are automatically discovered from `src/content/articles/*.mdx` via Vite. You do not need to edit a registry file.

1. Copy `src/content/articles/_template.mdx` to `src/content/articles/<your-slug>.mdx`.
2. Fill in the frontmatter:

```mdx
---
title: "Understanding Rate Limiting in Express"
subtitle: "Sliding window vs token bucket strategies in Node.js."
slug: "express-rate-limiting"
description: "Practical patterns for protecting REST endpoints from abuse."
publishedAt: "2026-12-28"
updatedAt: ""
category: "Backend Engineering"
tags: ["Node.js", "Express", "System Design"]
coverImage: "/images/articles/rate-limit.png"
featured: false
published: true
---
```

### Publishing a Draft
- Set `published: false` while drafting. Drafts are excluded from `/articles`, `/articles/:slug`, and the Homepage.
- Change `published: true` when ready to publish.

### Editing Metadata & Changing Categories
- Edit any frontmatter field directly in the `.mdx` file (`title`, `subtitle`, `description`, `publishedAt`, `updatedAt`, `tags`).
- Recommended categories:
  - `JavaScript`
  - `Frontend Engineering`
  - `Backend Engineering`
  - `System Design`
  - `DevOps and Cloud`
  - `AI Engineering`
  - `Web Fundamentals`
- Only categories present in published articles appear in the filter pills on `/articles`.

### Adding Cover Images
- Place local images in `public/images/articles/<filename>.png` (or `.webp`) and set `coverImage: "/images/articles/<filename>.png"`, or provide a verified HTTPS image URL.

### Featuring an Article
- Set `featured: true` on the article you want highlighted at the top of `/articles`. Set `featured: false` on previous featured articles so only the intended article is featured.

---

## 2. Publishing an External Article (DEV.to, Medium, LinkedIn)

External articles are listed alongside local MDX articles and open their original URL in a new tab.

1. Open `src/content/articles/externalArticles.js`.
2. Add an entry to `EXTERNAL_ARTICLES`:

```js
export const EXTERNAL_ARTICLES = [
  {
    title: "Your External Article Title",
    description: "One- or two-sentence summary of the article.",
    category: "Frontend Engineering",
    tags: ["React", "Performance"],
    publishedAt: "2026-12-28",
    platform: "DEV.to", // "DEV.to" | "Medium" | "LinkedIn"
    url: "https://dev.to/your-handle/your-article-slug",
    coverImage: null, // optional
    featured: false,  // optional
  },
];
```

---

## 3. Managing Projects

All projects live in `src/content/projects/<slug>.js` and are registered in `src/content/projects/index.js`.

- **Add**: Create `src/content/projects/<slug>.js` and add it to `ALL_PROJECTS` in `src/content/projects/index.js`.
- **Edit**: Update the project's `.js` file (`description`, `challenges`, `features`, `stack`, `repoUrl`, `liveUrl`).
- **Draft / Archive**: Set `status: "draft"` or `"archived"`.
- **Feature on Homepage**: Set `featured: true`.
