"use client";

import { profile } from "@/data/profile";
import { useGitHubData } from "@/hooks/useGitHubData";
import { ArrowUpRightIcon, GitHubIcon, GitPullRequestIcon } from "./Icons";

export function OpenSourceSection() {
  const { data } = useGitHubData();

  return (
    <section id="opensource" aria-labelledby="opensource-heading" className="frame-panel">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-dashed border-[var(--frame-line)] pb-5">
        <h2 id="opensource-heading" className="text-3xl tracking-tight text-foreground sm:text-4xl">
          <span className="font-editorial italic">Open source</span>{" "}
          <span className="font-light text-muted-foreground">&amp; GitHub</span>
        </h2>

        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2 font-mono text-xs text-foreground transition-colors hover:bg-muted"
        >
          <GitHubIcon className="h-4 w-4" />
          <span>{profile.githubHandle}</span>
          <span className="text-muted-foreground">· {data.user.publicRepos} repos</span>
          <ArrowUpRightIcon className="h-3.5 w-3.5 text-muted-foreground" />
        </a>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {profile.contributions.map((contrib) => (
          <article
            key={contrib.repo}
            className="flex flex-col justify-between rounded-xl border border-border bg-card/60 p-5 transition-colors hover:border-foreground/25"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={contrib.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-foreground hover:underline"
                >
                  {contrib.repo}
                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-muted-foreground" />
                </a>

                <a
                  href={contrib.prUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-500"
                >
                  <GitPullRequestIcon className="h-3 w-3" />
                  {contrib.mergedCount} merged
                </a>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {contrib.description}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {contrib.prs.map((pr) => (
                <a
                  key={pr.url}
                  href={pr.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md border border-border bg-muted/50 px-2 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
                >
                  {pr.label}
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
