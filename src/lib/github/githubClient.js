// src/lib/github/githubClient.js
// Fetches real GitHub REST API data + public contribution calendar (no token exposed).

const CACHE_KEY = (u) => `gh_activity_v2_${u}`;
const CACHE_TTL = 30 * 60 * 1000; // 30 minutes

function readCache(username, allowStale = false) {
  try {
    const raw = localStorage.getItem(CACHE_KEY(username));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!allowStale && Date.now() - parsed.ts > CACHE_TTL) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache(username, data) {
  try {
    localStorage.setItem(
      CACHE_KEY(username),
      JSON.stringify({ ts: Date.now(), data })
    );
  } catch {
    // storage full or unavailable
  }
}

function deriveStats(repos) {
  const langs = {};
  let totalStars = 0;
  let totalForks = 0;

  for (const r of repos) {
    totalStars += r.stargazers_count ?? 0;
    totalForks += r.forks_count ?? 0;
    if (r.language) {
      langs[r.language] = (langs[r.language] ?? 0) + 1;
    }
  }

  const totalLangRepos = Object.values(langs).reduce((a, b) => a + b, 0) || 1;
  const topLanguages = Object.entries(langs)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, count]) => ({
      name,
      count,
      pct: Math.round((count / totalLangRepos) * 100),
    }));

  const selectedRepos = [...repos]
    .filter((r) => !r.fork)
    .sort((a, b) => {
      if (b.stargazers_count !== a.stargazers_count) {
        return b.stargazers_count - a.stargazers_count;
      }
      return new Date(b.updated_at) - new Date(a.updated_at);
    })
    .slice(0, 4)
    .map((r) => ({
      name: r.name,
      description: r.description,
      stars: r.stargazers_count,
      forks: r.forks_count,
      lang: r.language,
      url: r.html_url,
      updatedAt: r.updated_at,
    }));

  return { totalStars, totalForks, topLanguages, selectedRepos };
}

function formatEvent(event) {
  const repoName = event.repo?.name?.split("/")[1] || event.repo?.name || "repository";
  const repoUrl = event.repo?.name
    ? `https://github.com/${event.repo.name}`
    : null;

  switch (event.type) {
    case "PushEvent": {
      const count = event.payload?.size ?? event.payload?.commits?.length ?? 1;
      return {
        id: event.id,
        action: `Pushed ${count} commit${count === 1 ? "" : "s"} to`,
        repo: repoName,
        url: repoUrl,
        createdAt: event.created_at,
      };
    }
    case "CreateEvent":
      return {
        id: event.id,
        action: `Created ${event.payload?.ref_type || "branch"} in`,
        repo: repoName,
        url: repoUrl,
        createdAt: event.created_at,
      };
    case "PullRequestEvent":
      return {
        id: event.id,
        action: `${event.payload?.action || "Updated"} pull request in`,
        repo: repoName,
        url: repoUrl,
        createdAt: event.created_at,
      };
    case "WatchEvent":
      return {
        id: event.id,
        action: "Starred",
        repo: repoName,
        url: repoUrl,
        createdAt: event.created_at,
      };
    case "ForkEvent":
      return {
        id: event.id,
        action: "Forked",
        repo: repoName,
        url: repoUrl,
        createdAt: event.created_at,
      };
    default:
      return {
        id: event.id,
        action: `${event.type.replace("Event", "")} on`,
        repo: repoName,
        url: repoUrl,
        createdAt: event.created_at,
      };
  }
}

async function fetchContributionCalendar(username) {
  try {
    // Public, unauthenticated endpoint that mirrors GitHub's public profile SVG calendar.
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${username}?y=last`
    );
    if (!res.ok) return null;
    const json = await res.json();
    if (!Array.isArray(json.contributions)) return null;
    return {
      totalLastYear: json.total?.lastYear ?? null,
      contributions: json.contributions,
    };
  } catch {
    return null;
  }
}

export async function fetchGitHubActivity(username) {
  const cached = readCache(username, false);
  if (cached) return cached;

  const BASE = "https://api.github.com";
  const headers = { Accept: "application/vnd.github+json" };

  try {
    const [profileRes, reposRes, eventsRes, calendar] = await Promise.all([
      fetch(`${BASE}/users/${username}`, { headers }),
      fetch(`${BASE}/users/${username}/repos?per_page=100&sort=updated`, {
        headers,
      }),
      fetch(`${BASE}/users/${username}/events/public?per_page=15`, { headers }),
      fetchContributionCalendar(username),
    ]);

    if (profileRes.status === 403 || profileRes.status === 429) {
      const stale = readCache(username, true);
      if (stale) return { ...stale, isStale: true };
      const resetHeader = profileRes.headers.get("X-RateLimit-Reset");
      const resetTime = resetHeader
        ? new Date(Number(resetHeader) * 1000).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })
        : null;
      throw new Error(
        resetTime
          ? `GitHub API rate limit reached. Resets around ${resetTime}.`
          : "GitHub API rate limit reached. Please try again later."
      );
    }

    if (!profileRes.ok) throw new Error(`GitHub API error (${profileRes.status})`);
    if (!reposRes.ok) throw new Error(`GitHub Repos API error (${reposRes.status})`);

    const [profile, repos, events] = await Promise.all([
      profileRes.json(),
      reposRes.json(),
      eventsRes.ok ? eventsRes.json() : Promise.resolve([]),
    ]);

    const stats = deriveStats(repos);
    const recentActivity = Array.isArray(events)
      ? events.slice(0, 6).map(formatEvent)
      : [];

    const data = {
      profile: {
        name: profile.name || profile.login,
        login: profile.login,
        bio: profile.bio,
        avatar_url: profile.avatar_url,
        public_repos: profile.public_repos,
        followers: profile.followers,
        html_url: profile.html_url,
      },
      stats: {
        ...stats,
        totalRepos: profile.public_repos,
        followers: profile.followers,
      },
      recentActivity,
      calendar,
      isStale: false,
    };

    writeCache(username, data);
    return data;
  } catch (err) {
    const stale = readCache(username, true);
    if (stale) return { ...stale, isStale: true };
    throw err;
  }
}
