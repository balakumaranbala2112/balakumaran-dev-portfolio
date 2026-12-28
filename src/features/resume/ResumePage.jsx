import { HiDocumentDownload } from "react-icons/hi";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { PROFILE } from "@/data/profile";
import { SKILL_CATEGORIES } from "@/data/skills";
import { featuredProjects } from "@/content/projects";
import { Badge, Button } from "@/components/ui";
import { SEO } from "@/components/common/SEO";
import "./Resume.css";

export default function ResumePage() {
  return (
    <main id="main-content" className="res-page">
      <SEO
        title={`Resume | ${PROFILE.name}`}
        description={`Resume of ${PROFILE.name} — ${PROFILE.role}.`}
      />

      <div className="container">
        <div className="res-toolbar">
          <div>
            <span className="pj-header__kicker">Curriculum Vitae</span>
            <h1 style={{ fontSize: "var(--text-3xl)", marginBottom: 0 }}>
              Resume
            </h1>
          </div>

          <div style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap" }}>
            <Button
              href={PROFILE.resume.pdfPath}
              download="Balakumaran_K_Resume.pdf"
              variant="primary"
            >
              <HiDocumentDownload aria-hidden="true" /> Download PDF
            </Button>
            <Button
              href={PROFILE.resume.driveUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
            >
              View on Google Drive{" "}
              <FaArrowUpRightFromSquare aria-hidden="true" />
            </Button>
          </div>
        </div>

        <article className="res-sheet">
          <header className="res-header">
            <div>
              <h2 className="res-header__name">{PROFILE.name}</h2>
              <p className="res-header__role">{PROFILE.role}</p>
            </div>
            <div className="res-header__contact">
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              <span>{PROFILE.phone}</span>
              <span>{PROFILE.location}</span>
            </div>
          </header>

          <section>
            <h3 className="res-section__title">SUMMARY</h3>
            <p style={{ marginBottom: 0, maxWidth: "75ch" }}>{PROFILE.bio}</p>
          </section>

          <section>
            <h3 className="res-section__title">SELECTED PROJECTS</h3>
            <div className="res-projects">
              {featuredProjects.map((project) => (
                <div key={project.slug} className="res-project">
                  <div className="res-project__head">
                    <h4 className="res-project__title">{project.name}</h4>
                    <span className="res-project__meta">
                      {project.role} · {project.period}
                    </span>
                  </div>
                  <p style={{ fontSize: "var(--text-sm)", marginBottom: "var(--space-3)" }}>
                    {project.subtitle}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                    {project.stack.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="res-section__title">TECHNICAL SKILLS</h3>
            <div className="home-skills__grid">
              {SKILL_CATEGORIES.map((group) => (
                <div key={group.id} className="home-skill-col">
                  <h4 className="home-skill-col__title">{group.title}</h4>
                  <div className="home-skill-col__items">
                    {group.items.map((item) => (
                      <Badge key={item}>{item}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="res-section__title">EDUCATION</h3>
            {PROFILE.education.map((edu) => (
              <div key={edu.degree}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "0.5rem",
                  }}
                >
                  <strong style={{ color: "var(--text)" }}>{edu.degree}</strong>
                  <span className="res-project__meta">{edu.period}</span>
                </div>
                <div style={{ color: "var(--text-secondary)", fontSize: "var(--text-sm)" }}>
                  {edu.institution}
                </div>
              </div>
            ))}
          </section>
        </article>
      </div>
    </main>
  );
}
