"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { ArrowUpRightIcon } from "./Icons";

export function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="frame-panel">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Experience
          </p>
          <h2
            id="experience-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Where I&apos;ve worked
          </h2>
        </div>
      </div>

      <div className="space-y-4">
        {profile.experience.map((item, idx) => (
          <motion.article
            key={`${item.org}-${item.role}`}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            className="group rounded-xl border border-border bg-card/70 p-5 transition-colors hover:border-foreground/25 sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-semibold text-foreground">{item.org}</h3>
                  <a
                    href={item.orgUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Visit ${item.org}`}
                    className="inline-flex items-center text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                </div>
                <p className="text-sm font-medium text-[var(--accent)]">{item.role}</p>
              </div>

              <div className="text-left font-mono text-xs text-muted-foreground sm:text-right">
                <div>{item.period}</div>
                <div className="mt-0.5">{item.location}</div>
              </div>
            </div>

            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
              {item.points.map((point) => (
                <li key={point} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground/50" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
