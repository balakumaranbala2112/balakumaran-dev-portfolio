import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FaMagnifyingGlass, FaArrowRight, FaClock } from "react-icons/fa6";
import {
  publishedArticles,
  featuredArticle,
  getArticleCategories,
  getArticleTags,
} from "@/content/articles";
import { Badge, Button } from "@/components/ui";
import { SEO } from "@/components/common/SEO";
import "./Articles.css";

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function ArticlesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const activeCategory = searchParams.get("category") || "All";
  const activeTag = searchParams.get("tag") || "";

  const categories = useMemo(() => getArticleCategories(), []);
  const tags = useMemo(() => getArticleTags(), []);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === "All") {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publishedArticles.filter((article) => {
      const matchesCategory =
        activeCategory === "All" || article.category === activeCategory;
      const matchesTag = !activeTag || article.tags.includes(activeTag);
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.description.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesTag && matchesQuery;
    });
  }, [query, activeCategory, activeTag]);

  const showFeatured =
    featuredArticle && !query && activeCategory === "All" && !activeTag;

  return (
    <main id="main-content" className="art-page">
      <SEO
        title="Technical Articles | Balakumaran K"
        description="Engineering notes on web fundamentals, Node.js internals, API design, and frontend architecture."
      />

      <div className="container">
        <header className="art-header">
          <span className="art-header__kicker">Engineering Writing</span>
          <h1 className="art-header__title">Technical Articles</h1>
          <p className="art-header__sub">
            Clear, reference-grade notes on browser internals, Node.js concurrency,
            and full-stack web architecture.
          </p>
        </header>

        {showFeatured && (
          <Link
            to={`/articles/${featuredArticle.slug}`}
            className="art-featured"
          >
            <div className="art-featured__media">
              {featuredArticle.coverImage && (
                <img
                  src={featuredArticle.coverImage}
                  alt={featuredArticle.title}
                  loading="eager"
                />
              )}
            </div>
            <div>
              <div className="art-featured__meta">
                <Badge variant="accent">Featured</Badge>
                <span>{featuredArticle.category}</span>
                <span>{formatDate(featuredArticle.publishedAt)}</span>
                <span>{featuredArticle.readingTime} min read</span>
              </div>
              <h2 className="art-featured__title">{featuredArticle.title}</h2>
              <p className="art-featured__desc">
                {featuredArticle.description}
              </p>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  color: "var(--accent-text)",
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  fontSize: "var(--text-sm)",
                }}
              >
                Read article <FaArrowRight aria-hidden="true" />
              </span>
            </div>
          </Link>
        )}

        <div className="art-toolbar">
          <div className="art-toolbar__top">
            <div className="ui-search">
              <FaMagnifyingGlass className="ui-search__icon" aria-hidden="true" />
              <label htmlFor="article-search" className="sr-only">
                Search articles
              </label>
              <input
                id="article-search"
                type="search"
                className="ui-search__input"
                placeholder="Search articles by title, topic, or tag…"
                value={query}
                onChange={(e) => updateParam("q", e.target.value)}
              />
            </div>

            <div className="ui-filter-pills" role="group" aria-label="Filter by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`ui-filter-pill ${
                    activeCategory === cat ? "ui-filter-pill--active" : ""
                  }`}
                  onClick={() => updateParam("category", cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {tags.length > 0 && (
            <div className="ui-filter-pills" role="group" aria-label="Filter by tag">
              {tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`ui-filter-pill ${
                    activeTag === tag ? "ui-filter-pill--active" : ""
                  }`}
                  onClick={() =>
                    updateParam("tag", activeTag === tag ? "" : tag)
                  }
                >
                  #{tag}
                </button>
              ))}
            </div>
          )}
        </div>

        {filteredArticles.length === 0 ? (
          <div
            style={{
              padding: "var(--space-12)",
              textAlign: "center",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-md)",
              backgroundColor: "var(--surface)",
            }}
          >
            <p>No articles match the current search or filter.</p>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setSearchParams({}, { replace: true })}
            >
              Reset filters
            </Button>
          </div>
        ) : (
          <div className="art-grid">
            {filteredArticles.map((article) => (
              <Link
                key={article.slug}
                to={`/articles/${article.slug}`}
                className="art-card"
              >
                {article.coverImage && (
                  <div className="art-card__media">
                    <img
                      src={article.coverImage}
                      alt={article.title}
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="art-card__body">
                  <div className="art-card__meta">
                    <span>{article.category}</span>
                    <span>{formatDate(article.publishedAt)}</span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                      <FaClock aria-hidden="true" /> {article.readingTime} min
                    </span>
                  </div>
                  <h2 className="art-card__title">{article.title}</h2>
                  <p className="art-card__desc">{article.description}</p>
                  <div className="art-card__tags">
                    {article.tags.map((tag) => (
                      <Badge key={tag}>#{tag}</Badge>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
