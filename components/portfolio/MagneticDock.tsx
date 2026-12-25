"use client";

import { MoonIcon, SunIcon } from "./Icons";

export const SECTIONS = [
  { id: "hero", label: "Intro" },
  { id: "experience", label: "Work" },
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
  return (
    <div className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2">
      <nav
        aria-label="Quick navigation dock"
        className="flex items-center gap-1 rounded-full border border-border bg-background/85 px-2 py-1.5 shadow-lg backdrop-blur-md"
      >
        {SECTIONS.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className={`rounded-full px-2.5 py-1.5 font-mono text-[11px] transition-all hover:scale-105 ${
                isActive
                  ? "bg-foreground font-semibold text-background"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {sec.label}
            </a>
          );
        })}

        <span className="mx-1 h-4 w-px bg-border" />

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label="Toggle color theme"
          className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          {theme === "dark" ? <SunIcon className="h-3.5 w-3.5" /> : <MoonIcon className="h-3.5 w-3.5" />}
        </button>
      </nav>
    </div>
  );
}
