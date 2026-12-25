"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/data/profile";
import { ArrowUpRightIcon, FileTextIcon, GitHubIcon, MapPinIcon } from "./Icons";

const ROLES = [
  "Full Stack Developer",
  "Backend Engineer",
  "Open Source Contributor",
  "AI & Systems Builder",
];

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  const stats = [
    { label: "Public Repos", value: `${profile.githubStats.publicRepos}+` },
    { label: "Merged OS PRs", value: `${profile.githubStats.mergedPrs}+` },
    { label: "LeetCode Solved", value: profile.githubStats.leetcodeSolved },
    { label: "CodeChef", value: profile.githubStats.codechefRating },
  ];

  return (
    <section id="hero" className="px-4 pt-12 pb-12 sm:px-9 sm:pt-20 sm:pb-16">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-6"
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-3 py-1 font-mono text-xs text-muted-foreground">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            Open to internships &amp; full-stack roles
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <MapPinIcon className="h-3.5 w-3.5" />
            {profile.location}
          </span>
        </div>

        <div className="space-y-3">
          <h1
            className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {profile.fullName}
          </h1>

          <div className="flex flex-wrap items-center gap-x-2 text-lg text-muted-foreground sm:text-2xl">
            <span>I&apos;m a</span>
            <span className="relative inline-flex h-8 min-w-[230px] items-center overflow-hidden font-medium text-foreground sm:h-9">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROLES[roleIndex]}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block underline decoration-[var(--accent)] decoration-2 underline-offset-4"
                >
                  {ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>
        </div>

        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {profile.about.intro} {profile.about.body}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href="#projects"
            className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
          >
            Explore my work
            <ArrowUpRightIcon className="h-4 w-4" />
          </a>

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <FileTextIcon className="h-4 w-4" />
            Resume
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <GitHubIcon className="h-4 w-4" />
            {profile.githubHandle}
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-6 sm:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-dashed border-[var(--frame-line)] bg-card/60 p-3.5"
            >
              <div className="font-mono text-xl font-bold text-foreground sm:text-2xl">
                {stat.value}
              </div>
              <div className="mt-0.5 text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
