"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { ArrowUpRightIcon, ChevronDownIcon } from "./Icons";

export function ExperienceSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="experience" aria-labelledby="experience-heading" className="frame-panel">
      <h2 id="experience-heading" className="text-3xl tracking-tight text-foreground sm:text-4xl">
        <span className="font-editorial italic">Where I&apos;ve</span>{" "}
        <span className="font-light text-muted-foreground">worked</span>
      </h2>

      <div className="relative mt-8 space-y-6 border-l border-border pl-6">
        {profile.experience.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <article key={`${item.org}-${item.role}`} className="relative">
              {/* Timeline dot */}
              <span className="absolute top-2 -left-[29px] h-2.5 w-2.5 rounded-full border border-background bg-muted-foreground/60" />

              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-start justify-between gap-4 text-left"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-editorial text-2xl italic text-foreground">
                      {item.org}
                    </h3>
                    <a
                      href={item.orgUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Visit ${item.org}`}
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </a>
                  </div>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {item.role} <span className="mx-1.5">·</span>{" "}
                    <span className="font-mono text-xs">{item.period}</span>
                  </p>
                </div>

                <ChevronDownIcon
                  className={`mt-2 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="text-muted-foreground/60">—</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
