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
  getProjectCategories,
} from "@/content/projects";
import { Badge, Button } from "@/components/ui";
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
            <span className="pj-header__kicker">Engineering Archive</span>
            <h1 className="pj-header__title">Projects</h1>
            <p className="pj-header__sub">
              Case studies covering system architecture, API security, and
              full-stack implementation details.
            </p>
          </div>
          <span className="pj-count tabular-nums">
            {filtered.length} of {publishedProjects.length} projects
          </span>
        </header>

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

          <div className="ui-filter-pills" role="group" aria-label="Filter by category">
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
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-md)",
              backgroundColor: "var(--surface)",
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
            <div className="pj-grid">
              {paginated.map((project) => (
                <article key={project.slug} className="project-card">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="project-card__media"
                    aria-label={`View ${project.name} case study`}
                  >
                    <img
                      src={project.coverImage}
                      alt={`${project.name} preview`}
                      loading="lazy"
                    />
                  </Link>

                  <div className="project-card__body">
                    <div>
                      <div className="project-card__meta">
                        <Badge variant={project.featured ? "accent" : "default"}>
                          {project.category}
                        </Badge>
                        <span>{project.period}</span>
                      </div>
                      <h2 className="project-card__title">
                        <Link to={`/projects/${project.slug}`}>
                          {project.name}
                        </Link>
                      </h2>
                      <p className="project-card__desc">{project.subtitle}</p>
                    </div>

                    <div className="project-card__stack">
                      {project.stack.slice(0, 5).map((tech) => (
                        <Badge key={tech}>{tech}</Badge>
                      ))}
                    </div>

                    <div className="project-card__links">
                      <Button
                        to={`/projects/${project.slug}`}
                        variant="secondary"
                        size="sm"
                      >
                        Case Study <FaArrowRight aria-hidden="true" />
                      </Button>
                      {project.repoUrl && (
                        <Button
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="ghost"
                          size="sm"
                        >
                          <FaGithub aria-hidden="true" /> GitHub
                        </Button>
                      )}
                      {project.liveUrl && (
                        <Button
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="ghost"
                          size="sm"
                        >
                          Live Demo <FaArrowUpRightFromSquare aria-hidden="true" />
                        </Button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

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
