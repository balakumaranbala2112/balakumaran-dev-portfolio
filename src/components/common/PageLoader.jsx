import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./PageLoader.css";

export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}

export function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-live="polite">
      <div className="page-loader__inner">
        <svg
          className="page-loader__svg"
          viewBox="0 0 68 68"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="34"
            cy="34"
            r="26"
            stroke="#232830"
            strokeWidth="1.5"
          />
          <path
            className="page-loader__line"
            d="M16 34 C16 20, 52 20, 52 34 C52 48, 16 48, 16 34 Z"
            stroke="#C6F432"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <g className="page-loader__orbit">
            <circle cx="34" cy="8" r="3.5" fill="#FACC15" />
          </g>
          <circle cx="34" cy="34" r="3" fill="#F8FAF0" />
        </svg>
        <span className="page-loader__label">Loading…</span>
      </div>
    </div>
  );
}
