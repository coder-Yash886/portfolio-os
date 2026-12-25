"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { ArrowUpRightIcon, FolderIcon, GitHubIcon } from "./Icons";

const ACCENT_GRADIENTS = [
  "from-blue-600/30 via-indigo-500/20 to-cyan-500/30",
  "from-amber-500/35 via-orange-500/25 to-rose-500/30",
  "from-emerald-500/30 via-teal-500/20 to-sky-500/30",
  "from-violet-600/30 via-fuchsia-500/20 to-pink-500/30",
];

function cleanHost(url: string) {
  if (!url) return "";
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

export function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? profile.projects : profile.projects.slice(0, 4);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="frame-panel">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h2
          id="projects-heading"
          className="flex items-center gap-3 text-3xl tracking-tight text-foreground sm:text-4xl"
        >
          <FolderIcon className="h-7 w-7 text-[var(--accent)]" />
          <span className="font-editorial italic">Selected projects</span>
        </h2>

        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="rounded-lg border border-border bg-card px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          {showAll ? "Show featured (4)" : `See all (${profile.projects.length})`}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {visibleProjects.map((project, idx) => {
          const displayUrl = cleanHost(project.liveUrl || project.github);
          const gradient = ACCENT_GRADIENTS[idx % ACCENT_GRADIENTS.length];
          const subtitle = project.tags.slice(0, 2).join(" · ").toUpperCase();

          return (
            <article key={project.slug} className="group flex flex-col">
              {/* Browser preview frame with ambient hover backdrop */}
              <div
                className={`relative overflow-hidden rounded-2xl border border-border bg-muted/40 p-3 pb-0 transition-all duration-300`}
              >
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                />

                <div className="relative overflow-hidden rounded-t-xl border border-b-0 border-white/10 bg-zinc-950 shadow-xl transition-transform duration-300 group-hover:-translate-y-0.5">
                  {/* Chrome bar */}
                  <div className="flex items-center gap-1.5 border-b border-white/10 bg-zinc-900/90 px-3 py-2">
                    <span className="h-2 w-2 rounded-full bg-zinc-500/70" />
                    <span className="h-2 w-2 rounded-full bg-zinc-500/70" />
                    <span className="h-2 w-2 rounded-full bg-zinc-500/70" />
                    <span className="ml-2 truncate rounded bg-zinc-800/80 px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                      {displayUrl}
                    </span>
                  </div>

                  {/* Mini UI preview canvas */}
                  <div className="relative flex h-36 flex-col justify-between bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-4">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-zinc-300">
                        {project.folderLabel}
                      </span>
                      <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                    </div>
                    <div>
                      <p className="font-editorial text-2xl italic text-white">
                        {project.name}
                      </p>
                      <p className="mt-1 line-clamp-1 font-mono text-[11px] text-zinc-400">
                        {project.tags.slice(0, 4).join(" / ")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card footer: Title + Subtitle + Square GitHub & Blue Arrow buttons */}
              <div className="mt-4 flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-editorial text-2xl italic text-foreground">
                    {project.name}
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] tracking-widest text-muted-foreground">
                    {subtitle}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.name} GitHub`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-zinc-950 shadow-sm transition-transform hover:-translate-y-0.5"
                    >
                      <GitHubIcon className="h-4 w-4" />
                    </a>
                  )}
                  {(project.liveUrl || project.github) && (
                    <a
                      href={project.liveUrl || project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563eb] text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-[#1d4ed8]"
                    >
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>

              <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tags.slice(0, 5).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-border bg-muted/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
