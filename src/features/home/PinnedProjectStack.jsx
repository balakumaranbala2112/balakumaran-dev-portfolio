import { useLayoutEffect, useRef } from "react";
import {
  FaArrowRight,
  FaGithub,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";
import { gsap } from "@/lib/gsap";
import { Button } from "@/components/ui";
import { TextReveal } from "@/components/motion/TextReveal";
import "./PinnedProjectStack.css";

export function PinnedProjectStack({ projects, onQuickView }) {
  const wrapperRef = useRef(null);
  const stageRef = useRef(null);

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const stage = stageRef.current;
    if (!wrapper || !stage || projects.length < 2) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
      () => {
        const panels = gsap.utils.toArray(".pinned-panel", stage);
        const dims = gsap.utils.toArray(".pinned-panel__dim", stage);
        if (panels.length < 2) return;

        panels.forEach((panel, idx) => {
          gsap.set(panel, {
            zIndex: idx + 1,
            yPercent: idx === 0 ? 0 : 104,
            scale: 1,
          });
        });
        gsap.set(dims, { opacity: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapper,
            start: "top 84px",
            end: () => `+=${(panels.length - 1) * 480}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        for (let i = 1; i < panels.length; i++) {
          const step = i - 1;
          tl.to(panels[i], { yPercent: 0, ease: "none", duration: 1 }, step);
          tl.to(
            panels[i - 1],
            { scale: 0.94, ease: "none", duration: 1 },
            step
          );
          tl.to(dims[i - 1], { opacity: 0.42, ease: "none", duration: 1 }, step);
        }
      }
    );

    return () => mm.revert();
  }, [projects]);

  return (
    <section
      className="pinned-stack-section"
      aria-label="Featured projects showcase"
    >
      <div className="container" ref={wrapperRef}>
        <div className="pinned-stack__header">
          <div>
            <TextReveal as="h2" className="pinned-stack__title">
              Selected Work
            </TextReveal>
            <p className="pinned-stack__sub">
              Full-stack MERN and real-time applications built with React,
              Node.js, Express, MongoDB, and Python.
            </p>
          </div>
          <Button to="/projects" variant="secondary">
            All Projects <FaArrowRight aria-hidden="true" />
          </Button>
        </div>

        <div className="pinned-stack__stage" ref={stageRef}>
          {projects.map((project, idx) => (
            <article key={project.slug} className="pinned-panel">
              <div className="pinned-panel__dim" aria-hidden="true" />

              <div className="pinned-panel__media">
                <img
                  src={project.coverImage}
                  alt={`${project.name} screenshot`}
                  loading={idx === 0 ? "eager" : "lazy"}
                />
              </div>

              <div className="pinned-panel__body">
                <div className="pinned-panel__meta">
                  <span>
                    {String(idx + 1).padStart(2, "0")} /{" "}
                    {String(projects.length).padStart(2, "0")}
                  </span>
                  <span>{project.category}</span>
                  <span>{project.period}</span>
                </div>

                <h3 className="pinned-panel__title">{project.name}</h3>

                <p className="pinned-panel__desc">{project.subtitle}</p>

                <div className="pinned-panel__stack">
                  {project.stack.slice(0, 6).join(" · ")}
                </div>

                <div className="pinned-panel__actions">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => onQuickView(project)}
                  >
                    Quick View <FaArrowRight aria-hidden="true" />
                  </Button>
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
                      Live Demo <FaArrowUpRightFromSquare aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
