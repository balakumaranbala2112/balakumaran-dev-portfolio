import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  FaMagnifyingGlass,
  FaArrowRight,
  FaGithub,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";
import {
  publishedProjects,
  featuredProjects,
  getProjectCategories,
} from "@/content/projects";
import { Button } from "@/components/ui";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { TextReveal } from "@/components/motion/TextReveal";
import { ProjectRevealGroup } from "@/components/motion/ProjectRevealGroup";
import { SEO } from "@/components/common/SEO";
import "./Projects.css";

const PROJECTS_PER_PAGE = 4;

export default function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [currentPage, setCurrentPage] = useState(1);
  const query = searchParams.get("q") || "";
  const category = searchParams.get("category") || "All";

  const categories = useMemo(() => getProjectCategories(), []);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === "All") {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setCurrentPage(1);
    setSearchParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publishedProjects.filter((p) => {
      const matchCat = category === "All" || p.category === category;
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q));
      return matchCat && matchQ;
    });
  }, [query, category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PROJECTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * PROJECTS_PER_PAGE,
    safePage * PROJECTS_PER_PAGE
  );

  const primaryFeatured = featuredProjects[0];
  const showFeaturedBanner =
    Boolean(primaryFeatured) && !query && category === "All" && safePage === 1;

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main id="main-content" className="pj-page">
      <SEO
        title="Projects | Balakumaran K"
        description="Full-stack MERN applications, real-time WebSocket systems, and engineering case studies."
      />

      <div className="container">
        <header className="pj-header">
          <div>
            <TextReveal as="h1" immediate className="pj-header__title">
              Projects
            </TextReveal>
            <p className="pj-header__sub">
              Case studies covering system architecture, API security, and
              full-stack implementation details.
            </p>
          </div>
          <span className="pj-count tabular-nums">
            {filtered.length} of {publishedProjects.length} projects
          </span>
        </header>

        {showFeaturedBanner && (
          <section className="pj-featured" aria-label="Featured project">
            <Link
              to={`/projects/${primaryFeatured.slug}`}
              className="pj-featured__media"
              aria-label={`View ${primaryFeatured.name} case study`}
            >
              <ParallaxImage
                src={primaryFeatured.coverImage}
                alt={`${primaryFeatured.name} screenshot`}
                loading="eager"
                shift={6}
              />
            </Link>

            <div>
              <div className="pj-featured__meta">
                <span>Featured Case Study</span>
                <span>{primaryFeatured.category}</span>
              </div>
              <h2 className="pj-featured__title">
                <Link to={`/projects/${primaryFeatured.slug}`}>
                  {primaryFeatured.name}
                </Link>
              </h2>
              <p className="pj-featured__desc">{primaryFeatured.subtitle}</p>
              <div className="pj-featured__details">
                <span>Role: {primaryFeatured.role}</span>
                <span>Timeline: {primaryFeatured.period}</span>
              </div>
              <div className="pj-featured__stack">
                {primaryFeatured.stack.join(" · ")}
              </div>
              <div className="pj-featured__actions">
                <Button
                  to={`/projects/${primaryFeatured.slug}`}
                  variant="primary"
                  size="md"
                >
                  Read Case Study <FaArrowRight aria-hidden="true" />
                </Button>
                {primaryFeatured.repoUrl && (
                  <a
                    href={primaryFeatured.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ed-link ed-link--muted"
                  >
                    <FaGithub aria-hidden="true" /> GitHub
                  </a>
                )}
                {primaryFeatured.liveUrl && (
                  <a
                    href={primaryFeatured.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ed-link ed-link--muted"
                  >
                    Live Demo <FaArrowUpRightFromSquare aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </section>
        )}

        <div className="pj-toolbar">
          <div className="ui-search">
            <FaMagnifyingGlass className="ui-search__icon" aria-hidden="true" />
            <label htmlFor="project-search" className="sr-only">
              Search projects
            </label>
            <input
              id="project-search"
              type="search"
              className="ui-search__input"
              placeholder="Search by name, stack, or topic…"
              value={query}
              onChange={(e) => updateParam("q", e.target.value)}
            />
          </div>

          <div
            className="ui-filter-pills"
            role="group"
            aria-label="Filter by category"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`ui-filter-pill ${
                  category === cat ? "ui-filter-pill--active" : ""
                }`}
                onClick={() => updateParam("category", cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {paginated.length === 0 ? (
          <div
            style={{
              padding: "var(--space-12)",
              textAlign: "center",
              backgroundColor: "var(--surface)",
              borderRadius: "var(--radius-sm)",
            }}
          >
            <p>No projects match the current search or filter.</p>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setCurrentPage(1);
                setSearchParams({}, { replace: true });
              }}
            >
              Reset filters
            </Button>
          </div>
        ) : (
          <>
            <ProjectRevealGroup className="pj-archive-list">
              {paginated.map((project, idx) => {
                const indexNum = String(
                  (safePage - 1) * PROJECTS_PER_PAGE + idx + 1
                ).padStart(2, "0");

                return (
                  <article
                    key={project.slug}
                    className="pj-entry js-reveal-item"
                  >
                    <span className="pj-entry__num tabular-nums">
                      {indexNum}
                    </span>

                    <Link
                      to={`/projects/${project.slug}`}
                      className="pj-entry__thumb"
                      aria-label={`View ${project.name} case study`}
                    >
                      <img
                        src={project.coverImage}
                        alt={`${project.name} thumbnail`}
                        loading="lazy"
                      />
                    </Link>

                    <div className="pj-entry__main">
                      <div className="pj-entry__title-row">
                        <h2 className="pj-entry__title">
                          <Link to={`/projects/${project.slug}`}>
                            {project.name}
                          </Link>
                        </h2>
                        <span className="pj-entry__cat">
                          {project.category} · {project.period}
                        </span>
                      </div>
                      <p className="pj-entry__desc">{project.subtitle}</p>
                      <div className="pj-entry__stack">
                        {project.stack.slice(0, 6).join(" · ")}
                      </div>
                    </div>

                    <div className="pj-entry__links">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="ed-link"
                      >
                        Case Study <FaArrowRight aria-hidden="true" />
                      </Link>
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ed-link ed-link--muted"
                          aria-label={`${project.name} GitHub repository`}
                        >
                          <FaGithub aria-hidden="true" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ed-link ed-link--muted"
                          aria-label={`${project.name} live demo`}
                        >
                          <FaArrowUpRightFromSquare aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </ProjectRevealGroup>

            {totalPages > 1 && (
              <nav className="pj-pagination" aria-label="Projects pagination">
                <button
                  type="button"
                  className="pj-page-btn"
                  disabled={safePage === 1}
                  onClick={() => handlePageChange(safePage - 1)}
                >
                  Prev
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      type="button"
                      className={`pj-page-btn ${
                        safePage === page ? "pj-page-btn--active" : ""
                      }`}
                      onClick={() => handlePageChange(page)}
                      aria-current={safePage === page ? "page" : undefined}
                    >
                      {page}
                    </button>
                  )
                )}
                <button
                  type="button"
                  className="pj-page-btn"
                  disabled={safePage === totalPages}
                  onClick={() => handlePageChange(safePage + 1)}
                >
                  Next
                </button>
              </nav>
            )}
          </>
        )}
      </div>
    </main>
  );
}
