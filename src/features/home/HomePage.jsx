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
import { Button } from "@/components/ui";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { TextReveal } from "@/components/motion/TextReveal";
import { ScrollTextHighlight } from "@/components/motion/ScrollTextHighlight";
import { ProjectRevealGroup } from "@/components/motion/ProjectRevealGroup";
import { GitHubActivity } from "@/features/github/GitHubActivity";
import { SEO } from "@/components/common/SEO";
import "./Home.css";

const SOCIAL_ICONS = {
  github: <FaGithub aria-hidden="true" />,
  linkedin: <FaLinkedinIn aria-hidden="true" />,
  email: <FaEnvelope aria-hidden="true" />,
};

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function HomePage() {
  const latestArticles = publishedArticles.slice(0, 3);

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

              <TextReveal as="h1" immediate className="home-hero__title">
                {PROFILE.name}
                <br />
                Full-Stack Engineer.
              </TextReveal>

              <TextReveal as="p" immediate delay={0.08} className="home-hero__lead">
                {PROFILE.bio}
              </TextReveal>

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
              <ParallaxImage
                src={portraitImg}
                alt="Balakumaran K portrait"
                width="480"
                height="600"
                fetchPriority="high"
                loading="eager"
                shift={7}
                objectPosition="center top"
                className="home-hero__portrait-frame"
              />
              <div className="home-hero__caption">
                <span>MERN · WebSockets · REST APIs</span>
                <span>B.E. CSE (2021–2025)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Short Introduction with Scroll-Linked Highlight */}
      <section className="home-intro" aria-label="Introduction">
        <div className="container">
          <div className="home-intro__inner">
            <p className="home-intro__statement">
              <ScrollTextHighlight>
                I build scalable and maintainable web applications where clean API
                contracts, predictable state, and real-world security come first.
              </ScrollTextHighlight>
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
          <div className="ed-head">
            <div>
              <TextReveal as="h2" className="ed-head__title">
                Selected Work
              </TextReveal>
              <p className="ed-head__sub">
                Full-stack applications and real-time systems built with React,
                Node.js, Express, MongoDB, and Python.
              </p>
            </div>
            <Button to="/projects" variant="secondary">
              All Projects <FaArrowRight aria-hidden="true" />
            </Button>
          </div>

          <ProjectRevealGroup className="featured-list">
            {featuredProjects.map((project, idx) => (
              <article
                key={project.slug}
                className="featured-row js-reveal-item"
              >
                <Link
                  to={`/projects/${project.slug}`}
                  className="featured-row__media"
                  aria-label={`View ${project.name} case study`}
                >
                  <ParallaxImage
                    src={project.coverImage}
                    alt={`${project.name} preview`}
                    shift={6}
                  />
                </Link>

                <div className="featured-row__content">
                  <div className="featured-row__meta">
                    <span>{String(idx + 1).padStart(2, "0")}</span>
                    <span>{project.category}</span>
                    <span>{project.period}</span>
                  </div>

                  <h3 className="featured-row__title">
                    <Link to={`/projects/${project.slug}`}>{project.name}</Link>
                  </h3>

                  <p className="featured-row__desc">{project.subtitle}</p>

                  <div className="featured-row__stack">
                    {project.stack.slice(0, 6).join(" · ")}
                  </div>

                  <div className="featured-row__actions">
                    <Link to={`/projects/${project.slug}`} className="ed-link">
                      Read Case Study <FaArrowRight aria-hidden="true" />
                    </Link>
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ed-link ed-link--muted"
                      >
                        <FaGithub aria-hidden="true" /> GitHub
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ed-link ed-link--muted"
                      >
                        Live Demo{" "}
                        <FaArrowUpRightFromSquare aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </ProjectRevealGroup>
        </div>
      </section>

      {/* 4. GitHub Activity */}
      <GitHubActivity />

      {/* 5. Latest Articles */}
      {latestArticles.length > 0 && (
        <section className="section" aria-label="Latest technical articles">
          <div className="container">
            <div className="ed-head">
              <div>
                <TextReveal as="h2" className="ed-head__title">
                  Technical Writing
                </TextReveal>
                <p className="ed-head__sub">
                  Notes on browser internals, Node.js runtime behavior, and web
                  engineering.
                </p>
              </div>
              <Button to="/articles" variant="secondary">
                All Articles <FaArrowRight aria-hidden="true" />
              </Button>
            </div>

            <div className="home-articles-list">
              {latestArticles.map((article) => (
                <Link
                  key={article.slug}
                  to={`/articles/${article.slug}`}
                  className="home-article-row"
                >
                  <span className="home-article-row__date">
                    {formatDate(article.publishedAt)}
                  </span>
                  <div>
                    <h3 className="home-article-row__title">{article.title}</h3>
                    <p className="home-article-row__desc">
                      {article.description}
                    </p>
                  </div>
                  <span className="home-article-row__meta">
                    {article.category} · {article.readingTime} min
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Contact Section */}
      <section className="home-cta" aria-label="Contact call to action">
        <div className="container">
          <div className="home-cta__inner">
            <div>
              <TextReveal as="h2" className="home-cta__title">
                Open to full-stack &amp; backend engineering roles.
              </TextReveal>
              <p className="home-cta__desc">
                {PROFILE.availability.note} Reach out via the contact form or
                email me directly at {PROFILE.email}.
              </p>
            </div>
            <div className="home-cta__actions">
              <Button to="/contact" variant="primary" size="lg">
                Get in Touch <FaArrowRight aria-hidden="true" />
              </Button>
              <Button
                href={`mailto:${PROFILE.email}`}
                variant="secondary"
                size="lg"
              >
                Email Directly
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
