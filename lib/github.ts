import { profile } from "@/data/profile";

export const GITHUB_USERNAME = "coder-Yash886";

const EXCLUDED_CONTRIB_OWNERS = new Set([GITHUB_USERNAME.toLowerCase(), "ayushman1210"]);
const EXCLUDED_CONTRIB_REPOS = new Set(["ossrndc/oss-probation", "ossrndc/ossrndcexm"]);

export type ContributionPR = {
  label: string;
  url: string;
};

export type GitHubContributionGroup = {
  repo: string;
  url: string;
  prUrl: string;
  mergedCount: number;
  description: string;
  prs: ContributionPR[];
};

export type OpenContributionGroup = {
  repo: string;
  url: string;
  count: number;
  prs: { label: string; url: string; title: string }[];
};

export type GitHubRepoItem = {
  name: string;
  fullName: string;
  url: string;
  homepage: string;
  description: string;
  language: string;
  stars: number;
  topics: string[];
  pushedAt: string;
};

export type GitHubPortfolioPayload = {
  live: boolean;
  fetchedAt: string;
  user: {
    login: string;
    publicRepos: number;
    followers: number;
    bio: string | null;
  };
  totalMergedPRs: number;
  totalOpenPRs: number;
  contributions: GitHubContributionGroup[];
  openContributions: OpenContributionGroup[];
  repos: GitHubRepoItem[];
};

type GitHubSearchIssue = {
  number: number;
  title: string;
  html_url: string;
  repository_url: string;
  created_at: string;
  pull_request?: {
    merged_at?: string | null;
  };
};

type GitHubApiRepo = {
  name: string;
  full_name: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  topics?: string[];
  pushed_at: string;
  fork: boolean;
};

function isExternalOSSRepo(repoFullName: string): boolean {
  const lower = repoFullName.toLowerCase();
  const [owner] = lower.split("/");
  if (!owner || EXCLUDED_CONTRIB_OWNERS.has(owner)) return false;
  if (EXCLUDED_CONTRIB_REPOS.has(lower)) return false;
  return true;
}

function summarizePRTitles(repo: string, count: number, titles: string[]): string {
  const unique = Array.from(new Set(titles.map((t) => t.replace(/\s*\(#\d+\)\s*$/, "").trim())));
  const highlights = unique.slice(0, 3).join("; ");
  return `${count} merged PR${count === 1 ? "" : "s"} in ${repo} — ${highlights}.`;
}

export function getStaticGitHubFallback(): GitHubPortfolioPayload {
  const contributions: GitHubContributionGroup[] = profile.contributions.map((item) => ({
    repo: item.repo,
    url: item.url,
    prUrl: item.prUrl,
    mergedCount: item.mergedCount,
    description: item.description,
    prs: item.prs.map((p) => ({ label: p.label, url: p.url })),
  }));

  return {
    live: false,
    fetchedAt: new Date().toISOString(),
    user: {
      login: GITHUB_USERNAME,
      publicRepos: profile.githubStats.publicRepos,
      followers: profile.githubStats.followers,
      bio: null,
    },
    totalMergedPRs: contributions.reduce((sum, c) => sum + c.mergedCount, 0),
    totalOpenPRs: 0,
    contributions,
    openContributions: [],
    repos: [],
  };
}

function buildGitHubHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "Signal-Desk-Portfolio",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

export async function fetchGitHubPortfolioData(): Promise<GitHubPortfolioPayload> {
  const headers = buildGitHubHeaders();
  const fetchOpts = { headers, next: { revalidate: 3600 } } as const;

  try {
    const [userRes, reposRes, mergedRes, openRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, fetchOpts),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`,
        fetchOpts,
      ),
      fetch(
        `https://api.github.com/search/issues?q=author:${GITHUB_USERNAME}+type:pr+is:merged&sort=updated&per_page=100`,
        fetchOpts,
      ),
      fetch(
        `https://api.github.com/search/issues?q=author:${GITHUB_USERNAME}+type:pr+is:open&sort=updated&per_page=50`,
        fetchOpts,
      ),
    ]);

    if (!userRes.ok || !mergedRes.ok) {
      return getStaticGitHubFallback();
    }

    const userJson = (await userRes.json()) as {
      login?: string;
      public_repos?: number;
      followers?: number;
      bio?: string | null;
    };

    const reposJson = reposRes.ok ? ((await reposRes.json()) as GitHubApiRepo[]) : [];
    const mergedJson = (await mergedRes.json()) as { items?: GitHubSearchIssue[] };
    const openJson = openRes.ok
      ? ((await openRes.json()) as { items?: GitHubSearchIssue[] })
      : { items: [] };

    const curatedMap = new Map<string, (typeof profile.contributions)[number]>(
      profile.contributions.map((c) => [c.repo.toLowerCase(), c]),
    );

    // Group merged external PRs by repository
    const mergedByRepo = new Map<string, GitHubSearchIssue[]>();
    for (const pr of mergedJson.items ?? []) {
      const repo = pr.repository_url.replace("https://api.github.com/repos/", "");
      if (!isExternalOSSRepo(repo)) continue;
      const list = mergedByRepo.get(repo) ?? [];
      list.push(pr);
      mergedByRepo.set(repo, list);
    }

    const contributions: GitHubContributionGroup[] = Array.from(mergedByRepo.entries())
      .map(([repo, prs]) => {
        const curated = curatedMap.get(repo.toLowerCase());
        const latestPrs: ContributionPR[] = prs.slice(0, 4).map((pr) => ({
          label: `PR #${pr.number}`,
          url: pr.html_url,
        }));

        return {
          repo,
          url: `https://github.com/${repo}`,
          prUrl:
            prs.length === 1
              ? prs[0].html_url
              : `https://github.com/${repo}/pulls?q=is%3Apr+author%3A${GITHUB_USERNAME}+is%3Amerged`,
          mergedCount: prs.length,
          description:
            curated && prs.length <= curated.mergedCount
              ? curated.description
              : curated
                ? `${prs.length} merged PRs — ${curated.description.replace(/^\d+\s+merged\s+PRs?\s*—\s*/i, "")}`
                : summarizePRTitles(
                    repo,
                    prs.length,
                    prs.map((p) => p.title),
                  ),
          prs:
            curated && prs.length <= curated.mergedCount
              ? curated.prs.map((p) => ({ label: p.label, url: p.url }))
              : latestPrs,
        };
      })
      .sort((a, b) => b.mergedCount - a.mergedCount || a.repo.localeCompare(b.repo));

    // Group open external PRs by repository
    const openByRepo = new Map<string, GitHubSearchIssue[]>();
    for (const pr of openJson.items ?? []) {
      const repo = pr.repository_url.replace("https://api.github.com/repos/", "");
      if (!isExternalOSSRepo(repo)) continue;
      const list = openByRepo.get(repo) ?? [];
      list.push(pr);
      openByRepo.set(repo, list);
    }

    const openContributions: OpenContributionGroup[] = Array.from(openByRepo.entries()).map(
      ([repo, prs]) => ({
        repo,
        url: `https://github.com/${repo}`,
        count: prs.length,
        prs: prs.slice(0, 4).map((pr) => ({
          label: `PR #${pr.number}`,
          url: pr.html_url,
          title: pr.title,
        })),
      }),
    );

    const repos: GitHubRepoItem[] = (Array.isArray(reposJson) ? reposJson : [])
      .filter((r) => !r.fork && r.name !== GITHUB_USERNAME)
      .map((r) => ({
        name: r.name,
        fullName: r.full_name,
        url: r.html_url,
        homepage: r.homepage
          ? /^https?:\/\//i.test(r.homepage)
            ? r.homepage
            : `https://${r.homepage}`
          : "",
        description: r.description ?? "",
        language: r.language ?? "",
        stars: r.stargazers_count ?? 0,
        topics: r.topics ?? [],
        pushedAt: r.pushed_at,
      }));

    const totalMergedPRs = contributions.reduce((sum, item) => sum + item.mergedCount, 0);
    const totalOpenPRs = openContributions.reduce((sum, item) => sum + item.count, 0);

    return {
      live: true,
      fetchedAt: new Date().toISOString(),
      user: {
        login: userJson.login ?? GITHUB_USERNAME,
        publicRepos: userJson.public_repos ?? profile.githubStats.publicRepos,
        followers: userJson.followers ?? profile.githubStats.followers,
        bio: userJson.bio ?? null,
      },
      totalMergedPRs: totalMergedPRs || profile.githubStats.mergedPrs,
      totalOpenPRs,
      contributions: contributions.length > 0 ? contributions : getStaticGitHubFallback().contributions,
      openContributions,
      repos,
    };
  } catch {
    return getStaticGitHubFallback();
  }
}
