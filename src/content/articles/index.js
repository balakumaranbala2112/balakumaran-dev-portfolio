// src/content/articles/index.js
// Discovers local .mdx files in src/content/articles/ and merges them with externalArticles.js.

import { EXTERNAL_ARTICLES } from "./externalArticles";

const mdxModules = import.meta.glob("./*.mdx", { eager: true });
const rawModules = import.meta.glob("./*.mdx", {
  query: "?raw",
  import: "default",
  eager: true,
});

function stripFrontmatter(raw) {
  if (typeof raw !== "string") return "";
  return raw.replace(/^---[\s\S]*?---\s*/, "");
}

function calculateReadingTime(raw) {
  const body = stripFrontmatter(raw)
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ");
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function slugifyHeading(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

function extractHeadings(raw) {
  const body = stripFrontmatter(raw).replace(/```[\s\S]*?```/g, "");
  const headings = [];
  for (const line of body.split("\n")) {
    const match = /^(#{2,3})\s+(.+)$/.exec(line.trim());
    if (match) {
      const level = match[1].length;
      const text = match[2].replace(/[`*_]/g, "").trim();
      headings.push({
        level,
        text,
        id: slugifyHeading(text),
      });
    }
  }
  return headings;
}

const LOCAL_ARTICLES = Object.entries(mdxModules)
  .filter(([path]) => !path.endsWith("_template.mdx"))
  .map(([path, mod]) => {
    const fm = mod.frontmatter || {};
    const filenameSlug = path.replace("./", "").replace(/\.mdx$/, "");
    const slug = fm.slug || filenameSlug;
    const raw = rawModules[path] || "";

    return {
      source: "local",
      slug,
      url: `/articles/${slug}`,
      platform: null,
      title: fm.title || slug,
      subtitle: fm.subtitle || "",
      description: fm.description || "",
      publishedAt: fm.publishedAt || "2026-01-01",
      updatedAt: fm.updatedAt || null,
      category: fm.category || "Engineering",
      tags: Array.isArray(fm.tags) ? fm.tags : [],
      coverImage: fm.coverImage || null,
      featured: Boolean(fm.featured),
      published: fm.published !== false,
      author: fm.author || "Balakumaran K",
      readingTime: calculateReadingTime(raw),
      headings: extractHeadings(raw),
      Component: mod.default,
    };
  });

const NORMALIZED_EXTERNAL = EXTERNAL_ARTICLES.filter(
  (item) => item && item.url && item.title
).map((item, idx) => ({
  source: "external",
  slug: `external-${idx}-${slugifyHeading(item.title)}`,
  url: item.url,
  platform: item.platform || "External",
  title: item.title,
  subtitle: "",
  description: item.description || "",
  publishedAt: item.publishedAt || "2026-01-01",
  updatedAt: null,
  category: item.category || "Engineering",
  tags: Array.isArray(item.tags) ? item.tags : [],
  coverImage: item.coverImage || null,
  featured: Boolean(item.featured),
  published: item.published !== false,
  author: "Balakumaran K",
  readingTime: item.readingTime || null,
  headings: [],
  Component: null,
}));

export const publishedArticles = [...LOCAL_ARTICLES, ...NORMALIZED_EXTERNAL]
  .filter((a) => a.published)
  .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

export const featuredArticle =
  publishedArticles.find((a) => a.featured) || publishedArticles[0] || null;

export function getArticleBySlug(slug) {
  return (
    LOCAL_ARTICLES.find((a) => a.published && a.slug === slug) ?? null
  );
}

export function getAdjacentArticles(slug) {
  const localPublished = LOCAL_ARTICLES.filter((a) => a.published).sort(
    (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)
  );
  const idx = localPublished.findIndex((a) => a.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? localPublished[idx - 1] : null,
    next: idx < localPublished.length - 1 ? localPublished[idx + 1] : null,
  };
}

export function getRelatedArticles(slug, limit = 2) {
  const current = getArticleBySlug(slug);
  if (!current) return [];
  return publishedArticles
    .filter((a) => a.slug !== slug && a.source === "local")
    .map((a) => {
      const sharedTags = a.tags.filter((t) => current.tags.includes(t)).length;
      const sameCategory = a.category === current.category ? 2 : 0;
      return { article: a, score: sharedTags + sameCategory };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.article);
}

export function getArticleCategories() {
  const cats = new Set(publishedArticles.map((a) => a.category));
  return ["All", ...Array.from(cats)];
}

export function getArticleTags() {
  const tags = new Set(publishedArticles.flatMap((a) => a.tags));
  return Array.from(tags).sort();
}
