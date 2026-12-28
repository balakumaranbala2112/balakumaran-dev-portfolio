import { useEffect, useState } from "react";
import { fetchGitHubActivity } from "@/lib/github/githubClient";

export function useGitHubStats(username) {
  const [state, setState] = useState({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    if (!username) return;
    let cancelled = false;

    fetchGitHubActivity(username)
      .then((data) => {
        if (!cancelled) {
          setState({ data, loading: false, error: null });
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setState({
            data: null,
            loading: false,
            error: err.message || "Unable to load GitHub activity.",
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [username]);

  return state;
}
