import { Link } from "react-router-dom";
import "./ui.css";

export function Button({
  variant = "primary",
  size = "md",
  to,
  href,
  className = "",
  children,
  ...props
}) {
  const classes = `ui-btn ui-btn--${variant} ui-btn--${size} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}

export function Badge({ variant = "default", className = "", children }) {
  return (
    <span className={`ui-badge ui-badge--${variant} ${className}`.trim()}>
      {children}
    </span>
  );
}

export function SectionHeader({ kicker, title, subtitle, action }) {
  return (
    <div
      className={`ui-section-head ${action ? "ui-section-head--split" : ""}`}
    >
      <div>
        {kicker && <span className="ui-kicker">{kicker}</span>}
        <h2 className="ui-title">{title}</h2>
        {subtitle && <p className="ui-subtitle">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}

export function Skeleton({ width = "100%", height = "1rem", className = "" }) {
  return (
    <div
      className={`ui-skeleton ${className}`.trim()}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
}
