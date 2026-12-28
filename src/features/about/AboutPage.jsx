import portraitImg from "@/assets/images/profile/profile-about.webp";
import { PROFILE } from "@/data/profile";
import { SKILL_CATEGORIES } from "@/data/skills";
import { Badge, Button, SectionHeader } from "@/components/ui";
import { ScrollHighlight } from "@/components/motion/ScrollHighlight";
import { SEO } from "@/components/common/SEO";
import "./About.css";

export default function AboutPage() {
  return (
    <main id="main-content" className="about-page">
      <SEO
        title={`About | ${PROFILE.name}`}
        description={PROFILE.bio}
      />

      <div className="container">
        <section className="about-hero">
          <div>
            <span className="about-hero__kicker">About Me</span>
            <h1 className="about-hero__title">
              Engineering reliable full-stack systems from database to UI.
            </h1>
            <p className="about-hero__lead">{PROFILE.bio}</p>
            <p style={{ maxWidth: "58ch", marginBottom: "var(--space-6)" }}>
              I enjoy taking a problem from schema modeling and API security all the way
              to a responsive, accessible React interface—paying close attention to
              edge cases like concurrent state updates, token verification, and clean
              component boundaries.
            </p>
            <div style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap" }}>
              <Button to="/projects" variant="primary">
                View Projects
              </Button>
              <Button to="/resume" variant="secondary">
                View Resume
              </Button>
            </div>
          </div>

          <div className="about-hero__portrait">
            <img
              src={portraitImg}
              alt={`${PROFILE.name} portrait`}
              width="480"
              height="600"
              fetchPriority="high"
            />
          </div>
        </section>

        <section className="about-block" aria-label="Career direction">
          <span className="about-hero__kicker">Career Direction</span>
          <p className="about-statement">
            <ScrollHighlight>
              Looking to join an engineering team where I can contribute to production
              React frontends, Node.js services, and real-time backend systems.
            </ScrollHighlight>
          </p>
        </section>

        <section className="about-block" aria-label="Engineering interests">
          <SectionHeader
            kicker="Focus Areas"
            title="Engineering Interests"
          />
          <div className="about-cards">
            {PROFILE.interests.map((item) => (
              <div key={item.title} className="about-card">
                <h3 className="about-card__title">{item.title}</h3>
                <p className="about-card__desc">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="about-block" aria-label="Education">
          <SectionHeader kicker="Background" title="Education" />
          {PROFILE.education.map((edu) => (
            <div key={edu.degree} className="about-edu-card">
              <span className="about-edu-card__period">{edu.period}</span>
              <h3 style={{ marginBottom: 0 }}>{edu.degree}</h3>
              <div className="about-edu-card__inst">{edu.institution}</div>
              <p style={{ marginBottom: 0, maxWidth: "65ch" }}>{edu.details}</p>
            </div>
          ))}
        </section>

        <section className="about-block" aria-label="Technical skills">
          <SectionHeader kicker="Toolkit" title="Technical Skills" />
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
        </section>
      </div>
    </main>
  );
}
