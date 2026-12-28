import { useEffect, useRef } from "react";
import { FaGithub, FaArrowUpRightFromSquare, FaXmark } from "react-icons/fa6";
import { Badge, Button } from "@/components/ui";
import "./QuickViewModal.css";

export function ProjectQuickViewModal({ project, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const primaryChallenge = project.challenges?.[0];

  return (
    <div
      className="qv-backdrop"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="qv-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-view-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="qv-head">
          <div>
            <div className="qv-meta">
              <span>{project.category}</span>
              <span>{project.period}</span>
              <span>{project.role}</span>
            </div>
            <h2 id="quick-view-title" className="qv-title">
              {project.name}
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="qv-close"
            onClick={onClose}
            aria-label="Close quick view"
          >
            <FaXmark aria-hidden="true" />
          </button>
        </div>

        <div className="qv-section">
          <span className="qv-section__label">What it does</span>
          <p className="qv-section__text">{project.description}</p>
        </div>

        {primaryChallenge && (
          <div className="qv-section">
            <span className="qv-section__label">Problem addressed</span>
            <p className="qv-section__text">
              <strong>{primaryChallenge.title}:</strong> {primaryChallenge.detail}
            </p>
          </div>
        )}

        {project.features?.length > 0 && (
          <div className="qv-section">
            <span className="qv-section__label">Main features</span>
            <ul className="qv-features">
              {project.features.slice(0, 4).map((feat) => (
                <li key={feat.title}>
                  <strong>{feat.title}:</strong> {feat.description}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="qv-section">
          <span className="qv-section__label">Technologies used</span>
          <div className="qv-stack">
            {project.stack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
        </div>

        <div className="qv-actions">
          {project.liveUrl && (
            <Button
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="sm"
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
              size="sm"
            >
              <FaGithub aria-hidden="true" /> GitHub Repository
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
