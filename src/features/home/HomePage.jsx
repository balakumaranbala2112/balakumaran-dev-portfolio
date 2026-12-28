import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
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
import { SKILL_CATEGORIES } from "@/data/skills";
import { featuredProjects } from "@/content/projects";
import { publishedArticles } from "@/content/articles";
import { Badge, Button, SectionHeader } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollHighlight } from "@/components/motion/ScrollHighlight";
import { GitHubActivity } from "@/features/github/GitHubActivity";
import { SEO } from "@/components/common/SEO";
import "./Home.css";

const SOCIAL_ICONS = {
  github: <FaGithub aria-hidden="true" />,
  linkedin: <FaLinkedinIn aria-hidden="true" />,
  email: <FaEnvelope aria-hidden="true" />,
};

export default function HomePage() {
  const shouldReduceMotion = useReducedMotion();
  const latestArticles = publishedArticles.slice(0, 2);

  return (
    <main id="main-content">
      <SEO
        title="Balakumaran K | Full-Stack MERN Engineer"
        description={PROFILE.headline}
      />

      {/* 1. Hero */}
      <section className="home-hero">
        <div className="container">
          <div className="home-hero__grid">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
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
            </motion.div>

            <motion.div
              className="home-hero__portrait-wrap"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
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
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Engineering Philosophy (ScrollHighlight) */}
      <section className="section home-philosophy" aria-label="Engineering philosophy">
        <div className="container">
          <div className="home-philosophy__inner">
            <span className="home-philosophy__kicker">Engineering Philosophy</span>
            <p className="home-philosophy__statement">
              <ScrollHighlight>
                I build scalable and maintainable web applications where clean API
                contracts, predictable state, and real-world security come before
                visual noise.
              </ScrollHighlight>
            </p>
            <p className="home-philosophy__sub">
              Every project is structured around clear data ownership—database-persisted
              state, verified authentication flows, and interfaces that remain
              responsive across devices.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Selected Projects */}
      <section className="section home-projects" aria-label="Selected projects">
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

          <div className="home-projects__grid">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.05}>
                <article
                  className={`home-project-card ${
                    idx === 0 ? "home-project-card--featured" : ""
                  }`}
                >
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
                        <Badge variant="accent">{project.category}</Badge>
                        <span>{project.period}</span>
                      </div>
                      <h3 className="home-project-card__title">
                        <Link to={`/projects/${project.slug}`}>
                          {project.name}
                        </Link>
                      </h3>
                      <p className="home-project-card__desc">
                        {project.subtitle}
                      </p>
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
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Technical Capabilities */}
      <section className="section home-skills" aria-label="Technical capabilities">
        <div className="container">
          <SectionHeader
            kicker="Capabilities"
            title="Technical Stack"
            subtitle="Core technologies I use to design, build, and deploy full-stack applications."
          />

          <div className="home-skills__grid">
            {SKILL_CATEGORIES.map((group) => (
              <div key={group.id} className="home-skill-col">
                <div>
                  <h3 className="home-skill-col__title">{group.title}</h3>
                  <p className="home-skill-col__summary">{group.summary}</p>
                </div>
                <div className="home-skill-col__items">
                  {group.items.map((item) => (
                    <Badge key={item}>{item}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. GitHub Activity */}
      <GitHubActivity />

      {/* 6. Latest Articles */}
      {latestArticles.length > 0 && (
        <section className="section home-articles" aria-label="Latest technical articles">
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

            <div className="home-articles__grid">
              {latestArticles.map((article) => (
                <Link
                  key={article.slug}
                  to={`/articles/${article.slug}`}
                  className="art-card"
                >
                  <div className="art-card__body">
                    <div className="art-card__meta">
                      <span>{article.category}</span>
                      <span>{article.readingTime} min read</span>
                    </div>
                    <h3 className="art-card__title">{article.title}</h3>
                    <p className="art-card__desc">{article.description}</p>
                    <div className="art-card__tags">
                      {article.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag}>#{tag}</Badge>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Contact CTA */}
      <section className="section home-cta" aria-label="Contact call to action">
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
