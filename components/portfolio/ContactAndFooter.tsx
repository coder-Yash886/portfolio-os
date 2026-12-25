"use client";

import { profile } from "@/data/profile";
import { ArrowUpRightIcon, FileTextIcon, MailIcon } from "./Icons";

export function ContactAndFooter() {
  const socials = [
    { label: "GitHub", href: profile.github },
    { label: "LinkedIn", href: profile.linkedin },
    { label: "LeetCode", href: profile.leetcode },
    { label: "CodeChef", href: profile.codechef },
  ];

  return (
    <>
      <section id="contact" aria-labelledby="contact-heading" className="frame-panel">
        <div className="rounded-2xl border border-dashed border-[var(--frame-line)] bg-card/60 p-6 sm:p-10">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-4xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Have a project or role in mind?
            <br />
            <span className="text-muted-foreground">Let&apos;s talk.</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {profile.about.closing}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
            >
              <MailIcon className="h-4 w-4" />
              {profile.email}
            </a>

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <FileTextIcon className="h-4 w-4" />
              Download Resume
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 border-t border-dashed border-[var(--frame-line)] pt-6 sm:grid-cols-4">
            {socials.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg border border-border bg-muted/35 px-3.5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                <span>{item.label}</span>
                <ArrowUpRightIcon className="h-4 w-4 text-muted-foreground" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-dashed border-[var(--frame-line)] px-4 pt-10 pb-28 text-center sm:px-9">
        <p className="mx-auto max-w-lg text-sm italic text-muted-foreground">
          &ldquo;{profile.about.achievements}&rdquo;
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-5 font-mono text-xs text-muted-foreground">
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-foreground">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-foreground">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="hover:text-foreground">
            Email
          </a>
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="hover:text-foreground">
            Resume
          </a>
        </div>

        <p className="mt-5 font-mono text-xs text-muted-foreground">
          Made by {profile.fullName} · {profile.location}
        </p>
      </footer>
    </>
  );
}
