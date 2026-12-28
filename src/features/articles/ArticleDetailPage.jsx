import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaClock,
  FaShareNodes,
  FaCheck,
} from "react-icons/fa6";
import {
  getArticleBySlug,
  getAdjacentArticles,
  getRelatedArticles,
} from "@/content/articles";
import { mdxComponents } from "./mdxRegistry";
import { Badge, Button } from "@/components/ui";
import { ReadingProgress } from "@/components/motion/ReadingProgress";
import { SEO } from "@/components/common/SEO";
import "./Articles.css";

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function ArticleDetailPage() {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);
  const articleRef = useRef(null);
  const [activeId, setActiveId] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (!article?.headings?.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-90px 0px -65% 0px", threshold: 0 }
    );

    article.headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [article]);

  if (!article) {
    return (
      <main id="main-content" className="art-detail">
        <div
          className="container"
          style={{ textAlign: "center", paddingBlock: "4rem" }}
        >
          <h1>Article not found</h1>
          <p>The requested article is unavailable or still in draft.</p>
          <Button to="/articles" variant="secondary">
            <FaArrowLeft aria-hidden="true" /> Back to Articles
          </Button>
        </div>
      </main>
    );
  }

  const { prev, next } = getAdjacentArticles(article.slug);
  const related = getRelatedArticles(article.slug, 2);
  const Content = article.Component;

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: article.title,
          text: article.description,
          url,
        });
        return;
      } catch {
        // user cancelled
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <main id="main-content" className="art-detail" ref={articleRef}>
      <SEO
        title={`${article.title} | Balakumaran K`}
        description={article.description}
      />
      <ReadingProgress targetRef={articleRef} />

      <div className="container">
        <Link to="/articles" className="art-detail__back">
          <FaArrowLeft aria-hidden="true" /> All Articles
        </Link>

        <header className="art-detail__header">
          <span className="art-detail__cat">{article.category}</span>
          <h1 className="art-detail__title">{article.title}</h1>
          {article.subtitle && (
            <p className="art-detail__subtitle">{article.subtitle}</p>
          )}
          <div className="art-detail__meta">
            <span>By {article.author}</span>
            <span>Published {formatDate(article.publishedAt)}</span>
            {article.updatedAt && (
              <span>Updated {formatDate(article.updatedAt)}</span>
            )}
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.35rem",
              }}
            >
              <FaClock aria-hidden="true" /> {article.readingTime} min read
            </span>
          </div>
        </header>

        {article.coverImage && (
          <div className="art-detail__cover">
            <img
              src={article.coverImage}
              alt={article.title}
              fetchPriority="high"
            />
          </div>
        )}

        {article.headings.length > 0 && (
          <details className="art-toc-mobile">
            <summary>Table of contents ({article.headings.length})</summary>
            <ul>
              {article.headings.map((h) => (
                <li key={h.id}>
                  <a href={`#${h.id}`}>{h.text}</a>
                </li>
              ))}
            </ul>
          </details>
        )}

        <div className="art-detail__layout">
          <article className="art-prose">
            <Content components={mdxComponents} />

            <div className="art-detail__footer">
              <div className="art-share">
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {article.tags.map((tag) => (
                    <Badge key={tag}>#{tag}</Badge>
                  ))}
                </div>
                <Button variant="secondary" size="sm" onClick={handleShare}>
                  {copiedLink ? (
                    <>
                      <FaCheck aria-hidden="true" /> Link copied
                    </>
                  ) : (
                    <>
                      <FaShareNodes aria-hidden="true" /> Share article
                    </>
                  )}
                </Button>
              </div>

              {(prev || next) && (
                <nav className="art-adj-nav" aria-label="Article navigation">
                  {prev ? (
                    <Link to={`/articles/${prev.slug}`} className="art-adj-card">
                      <span className="art-adj-card__label">Previous</span>
                      <span className="art-adj-card__title">{prev.title}</span>
                    </Link>
                  ) : (
                    <div />
                  )}
                  {next && (
                    <Link
                      to={`/articles/${next.slug}`}
                      className="art-adj-card"
                      style={{ textAlign: "right" }}
                    >
                      <span className="art-adj-card__label">Next</span>
                      <span className="art-adj-card__title">{next.title}</span>
                    </Link>
                  )}
                </nav>
              )}

              {related.length > 0 && (
                <section aria-label="Related articles">
                  <h2 style={{ marginTop: 0 }}>Related Articles</h2>
                  <div className="art-list">
                    {related.map((rel) => (
                      <Link
                        key={rel.slug}
                        to={`/articles/${rel.slug}`}
                        className="art-row"
                        style={{ gridTemplateColumns: "1fr auto" }}
                      >
                        <div>
                          <h3 className="art-row__title">{rel.title}</h3>
                          <p className="art-row__desc">{rel.description}</p>
                        </div>
                        <span className="art-row__side">
                          {rel.readingTime} min read
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </article>

          {article.headings.length > 0 && (
            <aside className="art-toc" aria-label="Table of contents">
              <div className="art-toc__title">On this page</div>
              <ul className="art-toc__list">
                {article.headings.map((h) => (
                  <li key={h.id}>
                    <a
                      href={`#${h.id}`}
                      className={`art-toc__link ${
                        h.level === 3 ? "art-toc__link--h3" : ""
                      } ${activeId === h.id ? "art-toc__link--active" : ""}`}
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </div>
    </main>
  );
}
