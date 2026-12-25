"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { ArrowUpRightIcon, GitHubIcon } from "./Icons";

function cleanHost(url: string) {
  if (!url) return "";
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

export function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? profile.projects : profile.projects.slice(0, 4);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="frame-panel">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Work
          </p>
          <h2
            id="projects-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Selected projects
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="rounded-lg border border-border bg-card px-3.5 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          {showAll ? "Show featured (4)" : `See all projects (${profile.projects.length})`}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {visibleProjects.map((project, idx) => {
          const displayUrl = cleanHost(project.liveUrl || project.github);
          return (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: (idx % 4) * 0.05 }}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card/80 transition-all hover:-translate-y-0.5 hover:border-foreground/25"
            >
              {/* Browser chrome header */}
              <div className="flex items-center justify-between border-b border-dashed border-[var(--frame-line)] bg-muted/40 px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-400/40" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-400/40" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-400/40" />
                  <span className="ml-2 truncate font-mono text-[11px] text-muted-foreground">
                    {displayUrl}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.name} GitHub`}
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <GitHubIcon className="h-4 w-4" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.name} Live Demo`}
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{project.name}</h3>
                  <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border bg-muted/50 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
