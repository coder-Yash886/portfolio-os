"use client";

import { useEffect, useState } from "react";

const LINES = [
  "YK.SIGNAL  //  personal frequency",
  "locking coordinates  ·  ghaziabad",
  "archive online  ·  nexora  ·  maanak  ·  brain-dock",
  "you are tuned in.",
];

type Props = {
  onDone: () => void;
};

export function BootScreen({ onDone }: Props) {
  const [count, setCount] = useState(1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onDone();
      return;
    }
    if (sessionStorage.getItem("yk-signal-booted") === "1") {
      onDone();
      return;
    }

    const id = window.setInterval(() => {
      setCount((n) => {
        if (n >= LINES.length) {
          window.clearInterval(id);
          window.setTimeout(() => {
            sessionStorage.setItem("yk-signal-booted", "1");
            onDone();
          }, 420);
          return n;
        }
        return n + 1;
      });
    }, 380);

    return () => window.clearInterval(id);
  }, [onDone]);

  function skip() {
    sessionStorage.setItem("yk-signal-booted", "1");
    onDone();
  }

  return (
    <button
      type="button"
      onClick={skip}
      className="boot-screen pointer-events-auto absolute inset-0 z-[80] flex cursor-pointer flex-col items-start justify-end px-6 pb-16 text-left md:px-16 md:pb-20"
      aria-label="Skip intro"
    >
      <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.35em] text-[color:var(--highlight)]">
        tuning
      </p>
      <div className="mt-4 max-w-xl space-y-2 font-[family-name:var(--font-mono)] text-sm text-white/80 md:text-base">
        {LINES.slice(0, count).map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <p className="mt-8 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.28em] text-white/40">
        click to enter
      </p>
    </button>
  );
}
