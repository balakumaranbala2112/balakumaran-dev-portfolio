import {
  FaGithub,
  FaStar,
  FaCodeBranch,
  FaUsers,
  FaFolderOpen,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";
import { useGitHubStats } from "@/hooks/useGitHubStats";
import { PROFILE } from "@/data/profile";
import { Button, SectionHeader, Skeleton } from "@/components/ui";
import "./GitHubActivity.css";

function formatShortDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function GitHubActivity() {
  const username = PROFILE.githubUsername;
  const { data, loading, error } = useGitHubStats(username);

  const stats = data?.stats;
  const calendar = data?.calendar;
  const recentActivity = data?.recentActivity ?? [];

  return (
    <section className="section gh-section" aria-label="GitHub activity">
      <div className="container">
        <SectionHeader
          kicker="Open Source & Code"
          title="GitHub Activity"
          subtitle="Live repository metrics, language distribution, contribution calendar, and recent public events from GitHub."
          action={
            <Button
              variant="secondary"
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub aria-hidden="true" />
              @{username}
              <FaArrowUpRightFromSquare aria-hidden="true" />
            </Button>
          }
        />

        {error && (
          <div className="gh-error" role="alert">
            <span>{error}</span>
            <Button
              variant="secondary"
              size="sm"
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Profile on GitHub
            </Button>
          </div>
        )}

        {!error && (
          <>
            {/* 1. Core Metrics */}
            <div className="gh-stats-row">
              <div className="gh-stat-card">
                <div className="gh-stat-card__top">
                  <span>Public Repos</span>
                  <FaFolderOpen className="gh-stat-card__icon" aria-hidden="true" />
                </div>
                {loading ? (
                  <Skeleton width="3.5rem" height="2rem" />
                ) : (
                  <div className="gh-stat-card__value tabular-nums">
                    {stats?.totalRepos ?? 0}
                  </div>
                )}
              </div>

              <div className="gh-stat-card">
                <div className="gh-stat-card__top">
                  <span>Total Stars</span>
                  <FaStar className="gh-stat-card__icon" aria-hidden="true" />
                </div>
                {loading ? (
                  <Skeleton width="3.5rem" height="2rem" />
                ) : (
                  <div className="gh-stat-card__value tabular-nums">
                    {stats?.totalStars ?? 0}
                  </div>
                )}
              </div>

              <div className="gh-stat-card">
                <div className="gh-stat-card__top">
                  <span>Total Forks</span>
                  <FaCodeBranch className="gh-stat-card__icon" aria-hidden="true" />
                </div>
                {loading ? (
                  <Skeleton width="3.5rem" height="2rem" />
                ) : (
                  <div className="gh-stat-card__value tabular-nums">
                    {stats?.totalForks ?? 0}
                  </div>
                )}
              </div>

              <div className="gh-stat-card">
                <div className="gh-stat-card__top">
                  <span>Followers</span>
                  <FaUsers className="gh-stat-card__icon" aria-hidden="true" />
                </div>
                {loading ? (
                  <Skeleton width="3.5rem" height="2rem" />
                ) : (
                  <div className="gh-stat-card__value tabular-nums">
                    {stats?.followers ?? 0}
                  </div>
                )}
              </div>
            </div>

            {/* 2. Contribution Heatmap */}
            <div className="gh-panel gh-panel--heatmap">
              <div className="gh-panel__head">
                <h3 className="gh-panel__title">Contribution Heatmap</h3>
                <span className="gh-panel__meta">
                  {loading
                    ? "Loading contributions…"
                    : calendar?.totalLastYear != null
                    ? `${calendar.totalLastYear} contributions in the last year`
                    : "Public contribution calendar unavailable"}
                </span>
              </div>

              {loading ? (
                <Skeleton width="100%" height="96px" />
              ) : calendar?.contributions?.length ? (
                <>
                  <div
                    className="gh-heatmap-scroll"
                    role="region"
                    aria-label="GitHub contribution heatmap for the past year"
                  >
                    <div className="gh-heatmap-grid">
                      {calendar.contributions.slice(-364).map((day) => (
                        <div
                          key={day.date}
                          className="gh-heatmap-cell"
                          data-level={day.level}
                          title={`${day.count} contribution${
                            day.count === 1 ? "" : "s"
                          } on ${day.date}`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="gh-heatmap-legend" aria-hidden="true">
                    <span>Less</span>
                    {[0, 1, 2, 3, 4].map((lvl) => (
                      <span
                        key={lvl}
                        className="gh-heatmap-cell"
                        data-level={lvl}
                      />
                    ))}
                    <span>More</span>
                  </div>
                </>
              ) : (
                <p style={{ marginBottom: 0, fontSize: "var(--text-sm)" }}>
                  The unauthenticated GitHub REST API does not expose the 365-day
                  contribution graph directly. View the full contribution calendar on{" "}
                  <a
                    href={`https://github.com/${username}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--accent-text)", textDecoration: "underline" }}
                  >
                    GitHub
                  </a>
                  .
                </p>
              )}
            </div>

            {/* 3. Language Breakdown + Recent Public Activity */}
            <div className="gh-two-col">
              <div className="gh-panel">
                <div className="gh-panel__head">
                  <h3 className="gh-panel__title">Language Breakdown</h3>
                  <span className="gh-panel__meta">By public repos</span>
                </div>
                <div className="gh-lang-list">
                  {loading
                    ? Array.from({ length: 4 }).map((_, i) => (
                        <Skeleton key={i} height="1.5rem" />
                      ))
                    : stats?.topLanguages.map((lang) => (
                        <div key={lang.name} className="gh-lang-row">
                          <div className="gh-lang-row__meta">
                            <span className="gh-lang-row__name">{lang.name}</span>
                            <span className="gh-lang-row__pct tabular-nums">
                              {lang.pct}%
                            </span>
                          </div>
                          <div
                            className="gh-lang-track"
                            role="progressbar"
                            aria-label={`${lang.name} ${lang.pct}%`}
                            aria-valuenow={lang.pct}
                            aria-valuemin={0}
                            aria-valuemax={100}
                          >
                            <div
                              className="gh-lang-fill"
                              style={{ width: `${lang.pct}%` }}
                            />
                          </div>
                        </div>
                      ))}
                </div>
              </div>

              <div className="gh-panel">
                <div className="gh-panel__head">
                  <h3 className="gh-panel__title">Recent Public Activity</h3>
                  <span className="gh-panel__meta">Last 90 days</span>
                </div>
                {loading ? (
                  <div className="gh-lang-list">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <Skeleton key={i} height="1.75rem" />
                    ))}
                  </div>
                ) : recentActivity.length > 0 ? (
                  <ul className="gh-activity-list">
                    {recentActivity.map((ev) => (
                      <li key={ev.id} className="gh-activity-item">
                        <span className="gh-activity-item__text">
                          {ev.action}
                          {ev.url ? (
                            <a
                              href={ev.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="gh-activity-item__repo"
                            >
                              {ev.repo}
                            </a>
                          ) : (
                            <span className="gh-activity-item__repo">
                              {ev.repo}
                            </span>
                          )}
                        </span>
                        <span className="gh-activity-item__date tabular-nums">
                          {formatShortDate(ev.createdAt)}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p style={{ marginBottom: 0, fontSize: "var(--text-sm)" }}>
                    No recent public events returned by GitHub.
                  </p>
                )}
              </div>
            </div>

            {/* 4. Selected Repositories */}
            <div className="gh-repos-grid">
              {loading
                ? Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} height="120px" />
                  ))
                : stats?.selectedRepos.map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gh-repo-card"
                    >
                      <div>
                        <div className="gh-repo-card__head">
                          <span className="gh-repo-card__name">{repo.name}</span>
                          <FaArrowUpRightFromSquare
                            aria-hidden="true"
                            style={{ color: "var(--muted)", fontSize: "0.8rem" }}
                          />
                        </div>
                        {repo.description && (
                          <p className="gh-repo-card__desc">{repo.description}</p>
                        )}
                      </div>
                      <div className="gh-repo-card__foot">
                        {repo.lang && <span>{repo.lang}</span>}
                        <span className="gh-repo-card__stat">
                          <FaStar aria-hidden="true" /> {repo.stars}
                        </span>
                        <span className="gh-repo-card__stat">
                          <FaCodeBranch aria-hidden="true" /> {repo.forks}
                        </span>
                      </div>
                    </a>
                  ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
