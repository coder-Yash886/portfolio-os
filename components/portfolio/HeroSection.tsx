"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/data/profile";
import { FileTextIcon, GitHubIcon, ZapIcon } from "./Icons";

const ROLES = [
  "Full Stack Developer",
  "Backend Engineer",
  "Open Source Contributor",
  "AI & Systems Builder",
];

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [time, setTime] = useState("--:--");
  const [awake, setAwake] = useState(false);

  useEffect(() => {
    const roleId = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2600);
    return () => clearInterval(roleId);
  }, []);

  useEffect(() => {
    const formatIST = () =>
      new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());

    const initId = setTimeout(() => setTime(formatIST()), 0);
    const id = setInterval(() => setTime(formatIST()), 15000);
    return () => {
      clearTimeout(initId);
      clearInterval(id);
    };
  }, []);

  return (
    <section id="hero" className="relative pb-10">
      {/* Floating handwritten HIRE ME annotation on left gutter */}
      <a
        href="#contact"
        className="group absolute top-48 -left-24 z-20 hidden -rotate-12 flex-col items-center text-muted-foreground transition-colors hover:text-foreground lg:flex"
      >
        <span className="font-mono text-xs tracking-widest uppercase">HIRE ME</span>
        <svg
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          className="mt-1 h-9 w-9 text-muted-foreground/70 transition-transform group-hover:translate-x-1"
        >
          <path d="M8 6 C 6 24, 20 34, 40 30" strokeLinecap="round" />
          <path d="M33 25 L41 30 L34 36" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>

      {/* Atmospheric dithered banner */}
      <div className="relative h-52 w-full overflow-hidden border-b border-dashed border-[var(--frame-line)] sm:h-64">
        <img
          src="/wallpaper/tokyo-night.jpg"
          alt="Night city atmosphere"
          className="h-full w-full object-cover object-[50%_20%] brightness-90 contrast-110"
        />
        <div className="dither-overlay absolute inset-0 opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

        {/* Top-left geometric monogram */}
        <div className="absolute top-4 left-5 flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/55 font-mono text-xs font-bold tracking-wider text-amber-400 backdrop-blur-md">
          YK
        </div>
      </div>

      {/* Avatar + Sky widget row */}
      <div className="relative z-10 px-5 sm:px-9">
        <div className="-mt-12 flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-end gap-3.5">
            <button
              type="button"
              onClick={() => setAwake((prev) => !prev)}
              aria-label="Toggle status"
              className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 border-background bg-gradient-to-br from-zinc-900 via-zinc-800 to-blue-950 shadow-xl transition-transform hover:scale-105"
            >
              <span className="font-editorial text-4xl italic text-white">Y</span>
              <span className="absolute right-1.5 bottom-1.5 h-3.5 w-3.5 rounded-full border-2 border-background bg-emerald-500" />
            </button>

            <div className="mb-1 flex flex-col gap-1.5">
              <span className="inline-block w-fit rounded-full border border-border bg-card px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground shadow-sm">
                {awake ? "Ready to ship!" : "Building & shipping..."}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAwake((prev) => !prev)}
                  title="Toggle status"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
                >
                  <ZapIcon className="h-3.5 w-3.5" />
                </button>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  title="Resume PDF"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-sky-500/40 bg-sky-500/10 text-sky-400 transition-colors hover:bg-sky-500/20"
                >
                  <FileTextIcon className="h-3.5 w-3.5" />
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  title="GitHub"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Sky / IST clock pill */}
          <div className="rounded-2xl border border-border bg-card/85 px-4 py-2.5 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <span className="text-lg">🌙</span>
              <div className="min-w-[125px]">
                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>Sky</span>
                  <span className="font-mono tabular-nums text-foreground">{time}</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-gradient-to-r from-indigo-500 via-rose-500 to-amber-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Name + Location */}
        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <h1 className="font-editorial text-3xl tracking-tight text-foreground sm:text-4xl">
            {profile.fullName}
          </h1>
          <span className="text-lg" aria-hidden="true">✌️</span>
          <span className="text-muted-foreground">•</span>
          <span className="font-mono text-xs text-muted-foreground sm:text-sm">
            🌍 {profile.location}
          </span>
        </div>

        {/* Figma-style boxed rotating role */}
        <div className="mt-3 flex flex-wrap items-center gap-2 text-lg sm:text-2xl">
          <span className="text-muted-foreground">I&apos;m a</span>
          <span className="relative inline-flex items-center border border-sky-500/80 px-2.5 py-0.5 font-semibold text-foreground">
            {/* Corner handles */}
            <span className="absolute -top-1 -left-1 h-1.5 w-1.5 border border-sky-500 bg-background" />
            <span className="absolute -top-1 -right-1 h-1.5 w-1.5 border border-sky-500 bg-background" />
            <span className="absolute -bottom-1 -left-1 h-1.5 w-1.5 border border-sky-500 bg-background" />
            <span className="absolute -right-1 -bottom-1 h-1.5 w-1.5 border border-sky-500 bg-background" />
            <AnimatePresence mode="wait">
              <motion.span
                key={ROLES[roleIndex]}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="inline-block"
              >
                {ROLES[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="text-muted-foreground">&amp;</span>
          <span className="font-semibold text-foreground">Open Source Builder</span>
        </div>

        {/* Concise Bio */}
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {profile.about.intro} {profile.about.body}
        </p>

        {/* Compact Stats Row */}
        <div className="mt-6 flex flex-wrap gap-2.5">
          {[
            `${profile.githubStats.publicRepos}+ Repos`,
            `${profile.githubStats.mergedPrs}+ Merged PRs`,
            `${profile.githubStats.leetcodeSolved} LeetCode`,
            `CodeChef ${profile.githubStats.codechefRating}`,
          ].map((badge) => (
            <span
              key={badge}
              className="rounded-md border border-dashed border-[var(--frame-line)] bg-muted/40 px-2.5 py-1 font-mono text-xs text-muted-foreground"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
