import { Link } from "react-router-dom";
import { FOOTER_NAV } from "@/data/navigation";
import { PROFILE } from "@/data/profile";
import "./Layout.css";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div>
            <div className="site-footer__brand">{PROFILE.name}</div>
            <p className="site-footer__note">
              {PROFILE.role} based in {PROFILE.location}. Building reliable
              full-stack web applications and real-time systems.
            </p>
          </div>

          <div className="site-footer__cols">
            <div>
              <div className="site-footer__col-title">Navigation</div>
              <ul className="site-footer__list">
                {FOOTER_NAV.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className="site-footer__link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="site-footer__col-title">Connect</div>
              <ul className="site-footer__list">
                {PROFILE.socials.map((s) => (
                  <li key={s.id}>
                    <a
                      href={s.url}
                      target={s.url.startsWith("http") ? "_blank" : undefined}
                      rel={
                        s.url.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="site-footer__link"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
          <span>{PROFILE.email}</span>
        </div>
      </div>
    </footer>
  );
}
