import { Link, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaGithub,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";
import { getProjectBySlug, getAdjacentProjects } from "@/content/projects";
import { Badge, Button } from "@/components/ui";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { TextReveal } from "@/components/motion/TextReveal";
import { SEO } from "@/components/common/SEO";
import "./Projects.css";

export default function ProjectDetailPage() {
  const { slug, id } = useParams();
  const project = getProjectBySlug(slug || id);

  if (!project) {
    return (
      <main id="main-content" className="pd-page">
        <div className="container" style={{ textAlign: "center", paddingBlock: "4rem" }}>
          <h1>Project not found</h1>
          <p>The requested project case study could not be located.</p>
          <Button to="/projects" variant="secondary">
            <FaArrowLeft aria-hidden="true" /> Back to Projects
          </Button>
        </div>
      </main>
    );
  }

  const { prev, next } = getAdjacentProjects(project.slug);
  const archEntries = [
    ["Frontend", project.architecture?.frontend],
    ["Backend", project.architecture?.backend],
    ["Database", project.architecture?.database],
    ["Authentication", project.architecture?.auth],
    ["Deployment", project.architecture?.deployment],
  ].filter(([, val]) => Boolean(val));

  return (
    <main id="main-content" className="pd-page">
      <SEO
        title={`${project.name} Case Study | Balakumaran K`}
        description={project.subtitle}
      />

      <div className="container">
        <Link to="/projects" className="pd-back">
          <FaArrowLeft aria-hidden="true" /> All Projects
        </Link>

        <header className="pd-hero">
          <div style={{ marginBottom: "var(--space-3)" }}>
            <Badge variant="accent">{project.category}</Badge>
          </div>
          <TextReveal as="h1" immediate className="pd-hero__title">
            {project.name}
          </TextReveal>
          <p className="pd-hero__sub">{project.subtitle}</p>

          <div className="pd-hero__actions">
            {project.liveUrl && (
              <Button
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                Live Demo <FaArrowUpRightFromSquare aria-hidden="true" />
              </Button>
            )}
            {project.repoUrl && (
              <Button
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                <FaGithub aria-hidden="true" /> View Source
              </Button>
            )}
          </div>

          <div className="pd-meta-strip">
            <div>
              <div className="pd-meta-item__label">Role</div>
              <div className="pd-meta-item__value">{project.role}</div>
            </div>
            <div>
              <div className="pd-meta-item__label">Timeline</div>
              <div className="pd-meta-item__value">{project.period}</div>
            </div>
            <div>
              <div className="pd-meta-item__label">Category</div>
              <div className="pd-meta-item__value">{project.category}</div>
            </div>
            <div>
              <div className="pd-meta-item__label">Primary Stack</div>
              <div className="pd-meta-item__value">
                {project.stack.slice(0, 3).join(" · ")}
              </div>
            </div>
          </div>
        </header>

        <ParallaxImage
          src={project.coverImage}
          alt={`${project.name} showcase`}
          fetchPriority="high"
          loading="eager"
          shift={6}
          className="pd-cover"
        />

        <div className="pd-sections">
          <section className="pd-section">
            <h2 className="pd-section__title">Overview</h2>
            <p style={{ maxWidth: "68ch", fontSize: "var(--text-lg)" }}>
              {project.description}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
              {project.stack.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
          </section>

          {project.architecture && (
            <section className="pd-section">
              <h2 className="pd-section__title">System Architecture</h2>
              <p style={{ maxWidth: "68ch", marginBottom: "var(--space-6)" }}>
                {project.architecture.summary}
              </p>
              <div className="pd-arch-grid">
                {archEntries.map(([label, value]) => (
                  <div key={label} className="pd-box">
                    <div className="pd-box__label">{label}</div>
                    <p className="pd-box__text">{value}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {project.challenges?.length > 0 && (
            <section className="pd-section">
              <h2 className="pd-section__title">Engineering Challenges</h2>
              <div className="pd-two-col">
                {project.challenges.map((ch) => (
                  <div key={ch.title} className="pd-box">
                    <h3 className="pd-box__title">{ch.title}</h3>
                    <p className="pd-box__text">{ch.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {project.decisions?.length > 0 && (
            <section className="pd-section">
              <h2 className="pd-section__title">Technical Decisions</h2>
              <div className="pd-two-col">
                {project.decisions.map((dec) => (
                  <div key={dec.title} className="pd-box">
                    <h3 className="pd-box__title">{dec.title}</h3>
                    <p className="pd-box__text">{dec.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {project.features?.length > 0 && (
            <section className="pd-section">
              <h2 className="pd-section__title">Key Features</h2>
              <div className="pd-two-col">
                {project.features.map((feat) => (
                  <div key={feat.title} className="pd-box">
                    <h3 className="pd-box__title">{feat.title}</h3>
                    <p className="pd-box__text">{feat.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {project.screenshots?.length > 0 && (
            <section className="pd-section">
              <h2 className="pd-section__title">Screenshots</h2>
              <div className="pd-gallery">
                {project.screenshots.map((shot) => (
                  <figure key={shot.src} className="pd-shot" style={{ margin: 0 }}>
                    <div className="pd-shot__img">
                      <img src={shot.src} alt={shot.title} loading="lazy" />
                    </div>
                    <figcaption className="pd-shot__cap">
                      <div className="pd-shot__title">{shot.title}</div>
                      <p className="pd-shot__desc">{shot.caption}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {project.learnings?.length > 0 && (
            <section className="pd-section">
              <h2 className="pd-section__title">Key Learnings</h2>
              <ul style={{ paddingLeft: "1.25rem", color: "var(--text-secondary)" }}>
                {project.learnings.map((item) => (
                  <li key={item} style={{ marginBottom: "0.5rem" }}>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {(prev || next) && (
            <nav className="pd-adj-nav pd-section" aria-label="Project navigation">
              {prev ? (
                <Link to={`/projects/${prev.slug}`} className="pd-adj-card">
                  <span className="pd-adj-card__label">Previous Project</span>
                  <span className="pd-adj-card__title">{prev.name}</span>
                </Link>
              ) : (
                <div />
              )}
              {next && (
                <Link
                  to={`/projects/${next.slug}`}
                  className="pd-adj-card"
                  style={{ textAlign: "right" }}
                >
                  <span className="pd-adj-card__label">Next Project</span>
                  <span className="pd-adj-card__title">{next.name}</span>
                </Link>
              )}
            </nav>
          )}
        </div>
      </div>
    </main>
  );
}
