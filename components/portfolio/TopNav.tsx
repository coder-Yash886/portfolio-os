"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { MoonIcon, SunIcon } from "./Icons";

interface TopNavProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

export function TopNav({ theme, onToggleTheme }: TopNavProps) {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const formatIST = () =>
      new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());

    const initId = setTimeout(() => setTime(formatIST()), 0);
    const id = setInterval(() => setTime(formatIST()), 1000);
    return () => {
      clearTimeout(initId);
      clearInterval(id);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-dashed border-[var(--frame-line)] bg-background/80 backdrop-blur-md">
      <nav
        aria-label="Site navigation"
        className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4 sm:px-6"
      >
        <a
          href="#hero"
          className="flex items-center gap-2.5 text-sm font-medium tracking-tight text-foreground transition-opacity hover:opacity-80"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-muted font-mono text-xs font-semibold">
            YK
          </span>
          <span className="hidden font-semibold sm:inline">{profile.name}</span>
        </a>

        <div className="flex items-center gap-3 sm:gap-4">
          <div className="hidden items-center gap-2 font-mono text-xs text-muted-foreground sm:flex">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>IST</span>
            <span className="tabular-nums text-foreground">{time || "--:--:--"}</span>
          </div>

          <a
            href="#contact"
            className="rounded-md border border-border bg-foreground px-3 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-background transition-transform hover:-translate-y-0.5"
          >
            HIRE ME
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
          >
            {theme === "dark" ? (
              <SunIcon className="h-4 w-4" />
            ) : (
              <MoonIcon className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
