"use client";

import { profile } from "@/data/profile";
import {
  BriefcaseIcon,
  CodeIcon,
  GitHubIcon,
  HomeIcon,
  LayersIcon,
  MailIcon,
  MoonIcon,
  SunIcon,
} from "./Icons";

export const SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "opensource", label: "Open Source" },
  { id: "education", label: "Education" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
];

interface DockProps {
  activeId: string;
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

export function SectionRail({ activeId }: { activeId: string }) {
  return (
    <nav
      aria-label="Sections"
      className="fixed top-1/2 left-4 z-30 hidden -translate-y-1/2 flex-col gap-3 xl:flex"
    >
      {SECTIONS.map((sec) => (
        <a
          key={sec.id}
          href={`#${sec.id}`}
          data-active={activeId === sec.id}
          title={sec.label}
          className="section-rail-link flex h-4 items-center"
        >
          <span className="sr-only">{sec.label}</span>
        </a>
      ))}
    </nav>
  );
}

export function MagneticDock({ activeId, theme, onToggleTheme }: DockProps) {
  const dockLinks = [
    { id: "hero", label: "Home", icon: <HomeIcon className="h-4 w-4 text-amber-400" /> },
    { id: "projects", label: "Projects", icon: <LayersIcon className="h-4 w-4 text-sky-400" /> },
    { id: "experience", label: "Experience", icon: <BriefcaseIcon className="h-4 w-4 text-rose-400" /> },
    { id: "opensource", label: "Open Source", icon: <CodeIcon className="h-4 w-4 text-emerald-400" /> },
    { id: "contact", label: "Contact", icon: <MailIcon className="h-4 w-4 text-violet-400" /> },
  ];

  return (
    <div className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2">
      <nav
        aria-label="Quick navigation dock"
        className="flex items-center gap-1.5 rounded-2xl border border-white/10 bg-zinc-900/90 px-2.5 py-2 shadow-2xl backdrop-blur-xl"
      >
        <a
          href="#hero"
          title={profile.fullName}
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 font-mono text-xs font-bold text-amber-400 transition-transform duration-150 hover:-translate-y-1 hover:scale-110"
        >
          YK
        </a>

        <span className="mx-0.5 h-5 w-px bg-white/10" />

        {dockLinks.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              title={item.label}
              aria-label={item.label}
              className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 transition-transform duration-150 hover:-translate-y-1 hover:scale-110 hover:bg-white/10"
            >
              {item.icon}
              {isActive && (
                <span className="absolute -bottom-1 h-1 w-1 rounded-full bg-white" />
              )}
            </a>
          );
        })}

        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          title="GitHub"
          aria-label="GitHub"
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-zinc-200 transition-transform duration-150 hover:-translate-y-1 hover:scale-110 hover:bg-white/10"
        >
          <GitHubIcon className="h-4 w-4" />
        </a>

        <span className="mx-0.5 h-5 w-px bg-white/10" />

        <button
          type="button"
          onClick={onToggleTheme}
          title="Toggle theme"
          aria-label="Toggle color theme"
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-zinc-200 transition-transform duration-150 hover:-translate-y-1 hover:scale-110 hover:bg-white/10"
        >
          {theme === "dark" ? <MoonIcon className="h-4 w-4" /> : <SunIcon className="h-4 w-4" />}
        </button>
      </nav>
    </div>
  );
}
