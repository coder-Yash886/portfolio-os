"use client";

import { useCallback, useEffect, useState } from "react";
import { getStaticGitHubFallback, type GitHubPortfolioPayload } from "@/lib/github";

let cachedPayload: GitHubPortfolioPayload | null = null;

export function useGitHubData() {
  const [data, setData] = useState<GitHubPortfolioPayload>(
    () => cachedPayload ?? getStaticGitHubFallback(),
  );
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async (force = false) => {
    if (cachedPayload && !force) {
      setData(cachedPayload);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/github", {
        cache: force ? "no-store" : "default",
      });
      if (!res.ok) return;
      const json = (await res.json()) as GitHubPortfolioPayload;
      if (json && Array.isArray(json.contributions)) {
        cachedPayload = json;
        setData(json);
      }
    } catch {
      // Keep static fallback silently on network/rate-limit errors
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh(false);
  }, [refresh]);

  return { data, loading, refresh: () => refresh(true) };
}
