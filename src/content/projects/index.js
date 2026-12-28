// src/content/projects/index.js
// Single source of truth for all portfolio projects.
// To add a project: create src/content/projects/<slug>.js and add it to ALL_PROJECTS below.

import { marketflow } from "./marketflow";
import { talkative } from "./talkative";
import { fraudshield } from "./fraudshield";
import { campusconnect } from "./campusconnect";
import { securenotes } from "./securenotes";

export const ALL_PROJECTS = [
  marketflow,
  talkative,
  fraudshield,
  campusconnect,
  securenotes,
];

export const publishedProjects = ALL_PROJECTS.filter(
  (project) => project.status === "published"
);

export const featuredProjects = publishedProjects.filter(
  (project) => project.featured
);

export const archivedProjects = ALL_PROJECTS.filter(
  (project) => project.status === "archived"
);

export function getProjectBySlug(slug) {
  return publishedProjects.find((project) => project.slug === slug) ?? null;
}

export function getAdjacentProjects(slug) {
  const index = publishedProjects.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? publishedProjects[index - 1] : null,
    next:
      index < publishedProjects.length - 1
        ? publishedProjects[index + 1]
        : null,
  };
}

export function getProjectCategories() {
  const categories = new Set(publishedProjects.map((p) => p.category));
  return ["All", ...Array.from(categories)];
}
