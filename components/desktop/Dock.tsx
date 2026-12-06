"use client";

import type { ReactNode } from "react";
import { DOCK_ORDER, APPS, type AppId } from "@/lib/apps";
import { useDesktopStore } from "@/store/desktopStore";

const ICONS: Record<AppId, ReactNode> = {
  files: <FilesIcon />,
  browser: <ChromeIcon />,
  editor: <VSCodeIcon />,
  terminal: <TerminalIcon />,
  store: <AppCenterIcon />,
  "about-portfolio": <HelpIcon />,
};

export function Dock() {
  const windows = useDesktopStore((s) => s.windows);
  const openApp = useDesktopStore((s) => s.openApp);
  const focusedId = useDesktopStore((s) => s.focusedId);

  const running = new Set(
    windows.filter((w) => !w.minimized).map((w) => w.appId),
  );

  return (
    <>
      {/* Desktop: Left-side Vertical Dock */}
      <aside
        aria-label="Application dock"
        className="pointer-events-auto fixed left-0 top-8 bottom-0 z-50 hidden md:flex w-18 md:w-20 flex-col items-center py-3.5 space-y-2 border-r border-[color:var(--highlight)]/20 bg-[#0c0a12]/88 backdrop-blur-xl shadow-[8px_0_30px_rgba(0,0,0,0.55)] select-none"
      >
        <div className="flex flex-col items-center gap-2.5 w-full px-2">
          {DOCK_ORDER.map((appId) => {
            const app = APPS[appId];
            const isRunning = running.has(appId);
            const isFocused = windows.find((w) => w.id === focusedId)?.appId === appId;

            return (
              <div key={appId} className="group relative flex w-full justify-center">
                <button
                  type="button"
                  onClick={() => openApp(appId)}
                  aria-label={app.dockLabel}
                  className={`relative flex h-14 w-14 md:h-15 md:w-15 items-center justify-center rounded-[4px_16px] transition-all duration-200 hover:scale-108 hover:bg-white/10 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--accent)] ${
                    isFocused
                      ? "bg-[color:var(--accent)]/20 shadow-md ring-1 ring-[color:var(--accent)]/50"
                      : isRunning
                        ? "bg-white/5"
                        : "opacity-90 hover:opacity-100"
                  }`}
                >
                  <span className="flex h-10 w-10 md:h-11 md:w-11 items-center justify-center">
                    {ICONS[appId]}
                  </span>

                  {/* Active Indicator Dot on the Left edge */}
                  {isRunning && (
                    <span className="absolute left-1 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[color:var(--highlight)] shadow-[0_0_8px_var(--highlight)]" />
                  )}
                </button>

                {/* Tooltip popping to the RIGHT (inside screen) */}
                <span className="pointer-events-none absolute left-full top-1/2 z-50 ml-4 hidden -translate-y-1/2 items-center gap-1.5 rounded-sm border border-[color:var(--highlight)]/25 bg-[#120e18]/95 px-3 py-1.5 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.18em] text-white uppercase shadow-2xl backdrop-blur-md whitespace-nowrap group-hover:flex">
                  {app.dockLabel}
                  {isRunning && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--highlight)]" />
                  )}
                </span>
              </div>
            );
          })}
        </div>

        {/* Spacer */}
        <div className="flex-1 w-full" />

        <div className="group relative flex w-full justify-center px-2 pb-3.5">
          <button
            type="button"
            onClick={() => openApp("store")}
            aria-label="Open signal deck"
            className="flex h-14 w-14 items-center justify-center rounded-[4px_16px] transition-all duration-200 hover:scale-108 hover:bg-white/10 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--accent)] md:h-15 md:w-15"
          >
            <SignalMark />
          </button>
          <span className="pointer-events-none absolute top-1/2 left-full z-50 ml-4 hidden -translate-y-1/2 items-center rounded-sm border border-[color:var(--highlight)]/25 bg-[#120e18]/95 px-3 py-1.5 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.18em] text-white uppercase shadow-2xl backdrop-blur-md whitespace-nowrap group-hover:flex">
            Deck
          </span>
        </div>
      </aside>

      {/* Mobile: Bottom Floating Dock */}
      <nav
        aria-label="Application dock mobile"
        className="pointer-events-auto fixed bottom-2 left-1/2 z-50 flex max-w-[calc(100dvw-1rem)] -translate-x-1/2 items-center gap-1 overflow-x-auto rounded-[6px_18px] border border-[color:var(--highlight)]/25 bg-[#0c0a12]/92 px-2 py-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.7)] backdrop-blur-2xl [scrollbar-width:none] md:hidden [&::-webkit-scrollbar]:hidden"
        style={{ paddingBottom: "max(0.375rem, env(safe-area-inset-bottom))" }}
      >
        {DOCK_ORDER.map((appId) => {
          const app = APPS[appId];
          const isRunning = running.has(appId);
          const isFocused = windows.find((w) => w.id === focusedId && !w.minimized)?.appId === appId;
          return (
            <button
              key={appId}
              type="button"
              onClick={() => openApp(appId)}
              title={app.dockLabel}
              aria-label={app.dockLabel}
              className={`relative flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl transition-all active:scale-90 ${
                isFocused
                  ? "bg-white/20 ring-1 ring-white/30 shadow-md"
                  : isRunning
                    ? "bg-white/5"
                    : "hover:bg-white/10"
              }`}
            >
              <span className="flex h-7 w-7 items-center justify-center">
                {ICONS[appId]}
              </span>
              <span
                className={`mt-0.5 h-1 w-1 rounded-full transition-opacity ${
                  isRunning ? "bg-[color:var(--highlight)] opacity-100 shadow-[0_0_6px_var(--highlight)]" : "opacity-0"
                }`}
              />
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => openApp("store")}
          title="Open signal deck"
          aria-label="Open signal deck"
          className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all hover:bg-white/10 active:scale-90"
        >
          <SignalMark />
        </button>
      </nav>
    </>
  );
}

function Glyph({ children }: { children: ReactNode }) {
  return (
    <svg width="30" height="30" viewBox="0 0 48 48" fill="none" aria-hidden>
      {children}
    </svg>
  );
}

function SignalMark() {
  return (
    <Glyph>
      <circle cx="24" cy="24" r="3" fill="#ff5a1f" />
      <path d="M16 24a8 8 0 0 1 16 0" stroke="#f6c445" strokeWidth="2" />
      <path d="M11 24a13 13 0 0 1 26 0" stroke="#f4efe6" strokeWidth="2" />
      <path d="M6 24a18 18 0 0 1 36 0" stroke="#ff5a1f" strokeWidth="2" />
    </Glyph>
  );
}

function FilesIcon() {
  return (
    <Glyph>
      <path d="M10 14h12l4 4h12v18H10V14z" stroke="#f4efe6" strokeWidth="2" />
      <path d="M10 22h28" stroke="#f6c445" strokeWidth="2" />
    </Glyph>
  );
}

function ChromeIcon() {
  return (
    <Glyph>
      <rect x="8" y="12" width="32" height="24" rx="3" stroke="#f4efe6" strokeWidth="2" />
      <path d="M8 18h32" stroke="#ff5a1f" strokeWidth="2" />
      <circle cx="14" cy="15" r="1.2" fill="#f6c445" />
    </Glyph>
  );
}

function VSCodeIcon() {
  return (
    <Glyph>
      <path d="M16 12l18 12-18 12" stroke="#f4efe6" strokeWidth="2" />
      <path d="M14 20l8 4-8 4" stroke="#ff5a1f" strokeWidth="2" />
    </Glyph>
  );
}

function TerminalIcon() {
  return (
    <Glyph>
      <path d="M12 16l8 8-8 8" stroke="#f6c445" strokeWidth="2" />
      <path d="M24 32h12" stroke="#f4efe6" strokeWidth="2" />
    </Glyph>
  );
}

function AppCenterIcon() {
  return (
    <Glyph>
      <rect x="10" y="10" width="10" height="10" stroke="#ff5a1f" strokeWidth="2" />
      <rect x="28" y="10" width="10" height="10" stroke="#f4efe6" strokeWidth="2" />
      <rect x="10" y="28" width="10" height="10" stroke="#f6c445" strokeWidth="2" />
      <rect x="28" y="28" width="10" height="10" stroke="#f4efe6" strokeWidth="2" />
    </Glyph>
  );
}

function HelpIcon() {
  return (
    <Glyph>
      <circle cx="24" cy="24" r="14" stroke="#f4efe6" strokeWidth="2" />
      <path d="M20 20a4 4 0 1 1 5 3.8V26" stroke="#f6c445" strokeWidth="2" />
      <circle cx="24" cy="31" r="1.3" fill="#ff5a1f" />
    </Glyph>
  );
}


