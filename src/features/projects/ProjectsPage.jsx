import { useMemo } from "react";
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

export default function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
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
          <div className="art-search">
            <FaMagnifyingGlass className="art-search__icon" aria-hidden="true" />
            <label htmlFor="project-search" className="sr-only">
              Search projects
            </label>
            <input
              id="project-search"
              type="search"
              className="art-search__input"
              placeholder="Search by name, stack, or topic…"
              value={query}
              onChange={(e) => updateParam("q", e.target.value)}
            />
          </div>

          <div className="art-pills" role="group" aria-label="Filter by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`art-pill ${
                  category === cat ? "art-pill--active" : ""
                }`}
                onClick={() => updateParam("category", cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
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
              onClick={() => setSearchParams({}, { replace: true })}
            >
              Reset filters
            </Button>
          </div>
        ) : (
          <div className="pj-grid">
            {filtered.map((project) => (
              <article key={project.slug} className="home-project-card">
                <Link
                  to={`/projects/${project.slug}`}
                  className="home-project-card__media"
                  aria-label={`View ${project.name} case study`}
                >
                  <img
                    src={project.coverImage}
                    alt={`${project.name} preview`}
                    loading="lazy"
                  />
                </Link>

                <div className="home-project-card__body">
                  <div>
                    <div className="home-project-card__meta">
                      <Badge variant={project.featured ? "accent" : "default"}>
                        {project.category}
                      </Badge>
                      <span>{project.period}</span>
                    </div>
                    <h2 className="home-project-card__title">
                      <Link to={`/projects/${project.slug}`}>
                        {project.name}
                      </Link>
                    </h2>
                    <p className="home-project-card__desc">{project.subtitle}</p>
                  </div>

                  <div className="home-project-card__stack">
                    {project.stack.slice(0, 5).map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>

                  <div className="home-project-card__links">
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
                        <FaGithub aria-hidden="true" /> Source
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
                        Live <FaArrowUpRightFromSquare aria-hidden="true" />
                      </Button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
