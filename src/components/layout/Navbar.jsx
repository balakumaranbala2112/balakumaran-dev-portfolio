import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { FaBars, FaMoon, FaSun, FaXmark } from "react-icons/fa6";
import { PRIMARY_NAV } from "@/data/navigation";
import { PROFILE } from "@/data/profile";
import useTheme from "@/hooks/useTheme";
import "./Layout.css";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 860) setMenuOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="site-nav">
        <div className="container site-nav__inner">
          <NavLink to="/" className="site-nav__brand">
            <span className="site-nav__dot" aria-hidden="true" />
            <span>{PROFILE.shortName}</span>
          </NavLink>

          <nav aria-label="Primary navigation">
            <ul className="site-nav__links">
              {PRIMARY_NAV.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === "/"}
                    className={({ isActive }) =>
                      `site-nav__link ${isActive ? "site-nav__link--active" : ""}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-nav__actions">
            <button
              type="button"
              className="site-nav__icon-btn"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light theme"
                  : "Switch to dark theme"
              }
            >
              {theme === "dark" ? (
                <FaSun aria-hidden="true" />
              ) : (
                <FaMoon aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              className="site-nav__icon-btn site-nav__menu-btn"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
            >
              <FaBars aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <>
          <div
            className="site-drawer-backdrop"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <aside
            className="site-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div>
              <div className="site-drawer__head">
                <span className="site-nav__brand">{PROFILE.name}</span>
                <button
                  type="button"
                  className="site-nav__icon-btn"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                >
                  <FaXmark aria-hidden="true" />
                </button>
              </div>
              <ul className="site-drawer__list">
                {PRIMARY_NAV.map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      end={item.path === "/"}
                      onClick={() => setMenuOpen(false)}
                      className={({ isActive }) =>
                        `site-drawer__link ${
                          isActive ? "site-drawer__link--active" : ""
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "var(--space-3)",
                paddingTop: "var(--space-4)",
                borderTop: "1px solid var(--border)",
              }}
            >
              <span style={{ fontSize: "var(--text-xs)", color: "var(--muted)" }}>
                {theme === "dark" ? "Dark theme" : "Light theme"}
              </span>
              <button
                type="button"
                className="site-nav__icon-btn"
                onClick={toggleTheme}
                aria-label={
                  theme === "dark"
                    ? "Switch to light theme"
                    : "Switch to dark theme"
                }
              >
                {theme === "dark" ? (
                  <FaSun aria-hidden="true" />
                ) : (
                  <FaMoon aria-hidden="true" />
                )}
              </button>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
