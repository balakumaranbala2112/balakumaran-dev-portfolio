import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";
import { HiDocumentDownload } from "react-icons/hi";
import portraitImg from "@/assets/images/profile/profile-about.webp";
import { PROFILE } from "@/data/profile";
import { featuredProjects } from "@/content/projects";
import { publishedArticles } from "@/content/articles";
import { Badge, Button, SectionHeader } from "@/components/ui";
import { GitHubActivity } from "@/features/github/GitHubActivity";
import { SEO } from "@/components/common/SEO";
import "./Home.css";

const SOCIAL_ICONS = {
  github: <FaGithub aria-hidden="true" />,
  linkedin: <FaLinkedinIn aria-hidden="true" />,
  email: <FaEnvelope aria-hidden="true" />,
};

export default function HomePage() {
  const latestArticles = publishedArticles.slice(0, 2);

  return (
    <main id="main-content">
      <SEO
        title="Balakumaran K | Full-Stack MERN Engineer"
        description={PROFILE.headline}
      />

      {/* 1. Hero Section */}
      <section className="home-hero">
        <div className="container">
          <div className="home-hero__grid">
            <div>
              <div className="home-hero__status">
                <span className="home-hero__status-dot" aria-hidden="true" />
                <span>{PROFILE.availability.status}</span>
              </div>

              <h1 className="home-hero__title">
                {PROFILE.name}
                <br />
                Full-Stack Engineer.
              </h1>

              <p className="home-hero__lead">{PROFILE.bio}</p>

              <div className="home-hero__actions">
                <Button to="/projects" variant="primary" size="lg">
                  Explore Projects <FaArrowRight aria-hidden="true" />
                </Button>
                <Button to="/articles" variant="secondary" size="lg">
                  Read Articles
                </Button>
                <Button
                  href={PROFILE.resume.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="ghost"
                  size="lg"
                >
                  <HiDocumentDownload aria-hidden="true" /> Resume
                </Button>
              </div>

              <div className="home-hero__meta">
                <span>{PROFILE.location}</span>
                {PROFILE.socials.map((s) => (
                  <a
                    key={s.id}
                    href={s.url}
                    target={s.url.startsWith("http") ? "_blank" : undefined}
                    rel={
                      s.url.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="home-hero__social"
                  >
                    {SOCIAL_ICONS[s.id]}
                    <span>{s.label}</span>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <div className="home-hero__portrait">
                <img
                  src={portraitImg}
                  alt="Balakumaran K portrait"
                  width="480"
                  height="600"
                  fetchPriority="high"
                />
              </div>
              <div className="home-hero__caption">
                <span>MERN · WebSockets · REST APIs</span>
                <span>B.E. CSE (2021–2025)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Short Introduction */}
      <section className="home-intro" aria-label="Introduction">
        <div className="container">
          <div className="home-intro__inner">
            <span className="home-intro__kicker">Engineering Approach</span>
            <p className="home-intro__statement">
              I build scalable and maintainable web applications where clean API
              contracts, predictable state, and real-world security come first.
            </p>
            <p className="home-intro__sub">
              Every project is structured around clear data ownership—database-persisted
              state, verified authentication flows, and interfaces that remain
              responsive across devices.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Featured Projects */}
      <section className="section" aria-label="Featured projects">
        <div className="container">
          <SectionHeader
            kicker="Selected Work"
            title="Featured Projects"
            subtitle="Full-stack applications and real-time systems built with React, Node.js, Express, MongoDB, and Python."
            action={
              <Button to="/projects" variant="secondary">
                All Projects <FaArrowRight aria-hidden="true" />
              </Button>
            }
          />

          <div className="featured-projects-grid">
            {featuredProjects.map((project) => (
              <article key={project.slug} className="featured-project-card">
                <Link
                  to={`/projects/${project.slug}`}
                  className="featured-project-card__media"
                  aria-label={`View ${project.name} case study`}
                >
                  <img
                    src={project.coverImage}
                    alt={`${project.name} preview`}
                    loading="lazy"
                  />
                </Link>

                <div className="featured-project-card__body">
                  <div>
                    <div className="featured-project-card__meta">
                      <Badge variant="accent">{project.category}</Badge>
                      <span>{project.period}</span>
                    </div>
                    <h3 className="featured-project-card__title">
                      <Link to={`/projects/${project.slug}`}>
                        {project.name}
                      </Link>
                    </h3>
                    <p className="featured-project-card__desc">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="featured-project-card__stack">
                    {project.stack.slice(0, 5).map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>

                  <div className="featured-project-card__links">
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
        </div>
      </section>

      {/* 4. GitHub Activity */}
      <GitHubActivity />

      {/* 5. Latest Articles */}
      {latestArticles.length > 0 && (
        <section className="section" aria-label="Latest technical articles">
          <div className="container">
            <SectionHeader
              kicker="Technical Writing"
              title="Latest Articles"
              subtitle="Notes on browser internals, Node.js runtime behavior, and web engineering."
              action={
                <Button to="/articles" variant="secondary">
                  All Articles <FaArrowRight aria-hidden="true" />
                </Button>
              }
            />

            <div className="home-articles-grid">
              {latestArticles.map((article) => (
                <Link
                  key={article.slug}
                  to={`/articles/${article.slug}`}
                  className="home-article-card"
                >
                  <div className="home-article-card__meta">
                    <span>{article.category}</span>
                    <span>{article.readingTime} min read</span>
                  </div>
                  <h3 className="home-article-card__title">{article.title}</h3>
                  <p className="home-article-card__desc">{article.description}</p>
                  <div className="home-article-card__tags">
                    {article.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag}>#{tag}</Badge>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Contact Section */}
      <section className="section" aria-label="Contact call to action">
        <div className="container">
          <div className="home-cta__box">
            <div>
              <h2 className="home-cta__title">
                Open to full-stack &amp; backend roles.
              </h2>
              <p className="home-cta__desc">
                {PROFILE.availability.note} Reach out via the contact form or
                email me directly at {PROFILE.email}.
              </p>
            </div>
            <div className="home-cta__actions">
              <Button to="/contact" variant="primary" size="lg">
                Get in Touch <FaArrowRight aria-hidden="true" />
              </Button>
              <Button href={`mailto:${PROFILE.email}`} variant="secondary" size="lg">
                Email Directly
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
