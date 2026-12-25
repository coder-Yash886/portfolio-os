"use client";

import { profile } from "@/data/profile";
import { ArrowUpRightIcon } from "./Icons";

const STACK_GROUPS = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "C++", "SQL"],
  },
  {
    label: "Frontend",
    items: ["React.js", "Next.js", "Tailwind CSS", "Framer Motion", "Redux Toolkit", "Zustand"],
  },
  {
    label: "Backend & AI",
    items: ["Node.js", "Express.js", "FastAPI", "tRPC", "REST APIs", "WebSockets", "JWT", "Hybrid RAG"],
  },
  {
    label: "Data & DevOps",
    items: ["PostgreSQL", "NeonDB", "MongoDB", "Qdrant", "Drizzle ORM", "Docker", "AWS EC2", "Git", "CI/CD"],
  },
];

export function EducationAndStackSection() {
  return (
    <>
      <section id="education" aria-labelledby="education-heading" className="frame-panel">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Education
        </p>
        <h2
          id="education-heading"
          className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Academic background
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-border bg-card/70 p-5 md:col-span-2">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-lg font-semibold text-foreground">{profile.college}</h3>
                <p className="mt-0.5 text-sm text-muted-foreground">{profile.education}</p>
              </div>
              <span className="rounded-md border border-border bg-muted/60 px-2.5 py-1 font-mono text-xs text-muted-foreground">
                {profile.educationYears}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Currently in {profile.year}. Active member and Backend Developer at the{" "}
              <a
                href={profile.ossSocietyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-0.5 text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
              >
                Open Source Society (AKGEC)
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
              .
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card/70 p-5">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Problem Solving
            </p>
            <div className="mt-3 space-y-3">
              <a
                href={profile.leetcode}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg border border-border bg-muted/40 px-3 py-2 text-sm transition-colors hover:bg-muted"
              >
                <span className="font-medium text-foreground">LeetCode</span>
                <span className="font-mono text-xs text-muted-foreground">
                  {profile.githubStats.leetcodeSolved} solved
                </span>
              </a>
              <a
                href={profile.codechef}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg border border-border bg-muted/40 px-3 py-2 text-sm transition-colors hover:bg-muted"
              >
                <span className="font-medium text-foreground">CodeChef</span>
                <span className="font-mono text-xs text-muted-foreground">
                  {profile.githubStats.codechefRating}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="stack" aria-labelledby="stack-heading" className="frame-panel">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Tech Stack
        </p>
        <h2
          id="stack-heading"
          className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          What I build with
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {STACK_GROUPS.map((group) => (
            <div
              key={group.label}
              className="rounded-xl border border-border bg-card/60 p-5"
            >
              <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                {group.label}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-border bg-muted/50 px-2.5 py-1 font-mono text-xs text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
