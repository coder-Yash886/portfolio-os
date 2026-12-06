"use client";

import { useCallback, useState } from "react";
import { BootScreen } from "@/components/desktop/BootScreen";
import { Dock } from "@/components/desktop/Dock";
import { LiveWallpaper } from "@/components/desktop/LiveWallpaper";
import { TopBar } from "@/components/desktop/TopBar";
import { WindowTabs } from "@/components/desktop/WindowTabs";
import { WindowFrame } from "@/components/desktop/WindowFrame";
import { AppContent } from "@/components/apps/AppContent";
import { useDesktopStore } from "@/store/desktopStore";
import { profile } from "@/data/profile";

const STAMPS = [
  { label: "Nexora", href: profile.projects[0].liveUrl },
  { label: "Maanak", href: profile.projects[1].liveUrl },
  { label: "GitHub", href: profile.github },
  { label: "Resume", href: profile.resumeUrl },
];

export function Desktop() {
  const windows = useDesktopStore((s) => s.windows);
  const [booting, setBooting] = useState(true);
  const finishBoot = useCallback(() => setBooting(false), []);

  return (
    <div className="desktop-root relative h-dvh w-full max-w-[100dvw] overflow-hidden select-none">
      <LiveWallpaper />
      <div className="desktop-vignette absolute inset-0" aria-hidden />
      <div className="signal-scan absolute inset-0" aria-hidden />
      <div className="desktop-grain absolute inset-0 opacity-[0.22]" aria-hidden />

      <TopBar />

      <main className="desktop-workspace absolute inset-0 pt-8 md:pl-20">
        <div className="pointer-events-none absolute top-[18%] right-[-4vw] hidden select-none lg:block">
          <p className="font-[family-name:var(--font-display)] text-[16vw] leading-[0.78] font-extrabold tracking-[-0.06em] text-white/[0.07]">
            YASH
          </p>
        </div>

        <div className="pointer-events-none absolute top-14 right-4 hidden max-w-[220px] text-right lg:block xl:right-10 xl:top-20">
          <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.42em] text-[color:var(--highlight)]">
            on air
          </p>
          <p className="mt-3 font-[family-name:var(--font-display)] text-4xl leading-none font-extrabold tracking-tight text-white xl:text-6xl">
            {profile.name}
          </p>
          <p className="mt-3 text-sm text-white/70">{profile.title}</p>
          <p className="mt-1 font-[family-name:var(--font-mono)] text-[11px] text-white/45">
            {profile.location}
          </p>
        </div>

        <div className="pointer-events-none absolute top-12 left-4 max-w-[220px] md:left-24 lg:hidden">
          <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.32em] text-[color:var(--highlight)]">
            on air
          </p>
          <p className="mt-1 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-white">
            {profile.name}
          </p>
          <p className="mt-1 text-xs text-white/65">{profile.tagline}</p>
        </div>

        <div className="pointer-events-auto absolute right-6 bottom-8 hidden flex-col items-end gap-2 lg:flex">
          {STAMPS.map((stamp) => (
            <a
              key={stamp.label}
              href={stamp.href}
              target={stamp.href.startsWith("http") ? "_blank" : undefined}
              rel={stamp.href.startsWith("http") ? "noreferrer" : undefined}
              className="group flex items-center gap-3 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.28em] text-white/70 transition-colors hover:text-[color:var(--highlight)]"
            >
              <span>{stamp.label}</span>
              <span className="h-px w-8 bg-[color:var(--accent)] transition-all group-hover:w-14" />
            </a>
          ))}
        </div>

        {windows.map((win) =>
          win.minimized ? null : (
            <WindowFrame key={win.id} window={win}>
              <AppContent appId={win.appId} />
            </WindowFrame>
          ),
        )}
      </main>

      <WindowTabs />
      <Dock />
      {booting ? <BootScreen onDone={finishBoot} /> : null}
    </div>
  );
}
