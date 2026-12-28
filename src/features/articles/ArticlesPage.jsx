import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  FaMagnifyingGlass,
  FaArrowRight,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";
import {
  publishedArticles,
  featuredArticle,
  getArticleCategories,
  getArticleTags,
} from "@/content/articles";
import { Button } from "@/components/ui";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { TextReveal } from "@/components/motion/TextReveal";
import { SEO } from "@/components/common/SEO";
import "./Articles.css";

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function ArticleWrapper({ article, className, children }) {
  if (article.source === "external") {
    return (
      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }
  return (
    <Link to={article.url} className={className}>
      {children}
    </Link>
  );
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
          <TextReveal as="h1" immediate className="art-header__title">
            Technical Articles
          </TextReveal>
          <p className="art-header__sub">
            Reference-grade notes on browser internals, Node.js concurrency, and
            full-stack web architecture.
          </p>
        </header>

        {showFeatured && (
          <ArticleWrapper article={featuredArticle} className="art-featured">
            {featuredArticle.coverImage && (
              <ParallaxImage
                src={featuredArticle.coverImage}
                alt={featuredArticle.title}
                loading="eager"
                shift={6}
                className="art-featured__media"
              />
            )}
            <div>
              <div className="art-featured__meta">
                <span className="art-featured__badge">Featured</span>
                <span>{featuredArticle.category}</span>
                <span>{formatDate(featuredArticle.publishedAt)}</span>
                {featuredArticle.platform && (
                  <span>{featuredArticle.platform}</span>
                )}
                {featuredArticle.readingTime && (
                  <span>{featuredArticle.readingTime} min read</span>
                )}
              </div>
              <h2 className="art-featured__title">{featuredArticle.title}</h2>
              <p className="art-featured__desc">
                {featuredArticle.description}
              </p>
              <span className="ed-link">
                {featuredArticle.source === "external" ? (
                  <>
                    Read on {featuredArticle.platform}{" "}
                    <FaArrowUpRightFromSquare aria-hidden="true" />
                  </>
                ) : (
                  <>
                    Read article <FaArrowRight aria-hidden="true" />
                  </>
                )}
              </span>
            </div>
          </ArticleWrapper>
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

            <div
              className="ui-filter-pills"
              role="group"
              aria-label="Filter by category"
            >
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
              backgroundColor: "var(--surface)",
              borderRadius: "var(--radius-sm)",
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
          <div className="art-list">
            {filteredArticles.map((article) => (
              <ArticleWrapper
                key={article.slug}
                article={article}
                className="art-row"
              >
                <span className="art-row__date">
                  {formatDate(article.publishedAt)}
                </span>
                <div>
                  <h2 className="art-row__title">
                    {article.title}{" "}
                    {article.source === "external" && (
                      <FaArrowUpRightFromSquare
                        aria-hidden="true"
                        style={{ fontSize: "0.75em", verticalAlign: "baseline" }}
                      />
                    )}
                  </h2>
                  <p className="art-row__desc">{article.description}</p>
                  {article.tags.length > 0 && (
                    <div className="art-row__tags">
                      {article.tags.slice(0, 4).map((tag) => (
                        <span key={tag}>#{tag}</span>
                      ))}
                    </div>
                  )}
                </div>
                <span className="art-row__side">
                  {article.category}
                  {article.platform ? ` · ${article.platform}` : ""}
                  {article.readingTime
                    ? ` · ${article.readingTime} min read`
                    : ""}
                </span>
              </ArticleWrapper>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
