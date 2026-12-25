"use client";

import { useEffect, useState } from "react";
import { TopNav } from "./TopNav";
import { HeroSection } from "./HeroSection";
import { ExperienceSection } from "./ExperienceSection";
import { ProjectsSection } from "./ProjectsSection";
import { OpenSourceSection } from "./OpenSourceSection";
import { EducationAndStackSection } from "./EducationAndStackSection";
import { ContactAndFooter } from "./ContactAndFooter";
import { MagneticDock, SECTIONS, SectionRail } from "./MagneticDock";

export function PortfolioPage() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [activeId, setActiveId] = useState<string>("hero");

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      return next;
    });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );

    for (const sec of SECTIONS) {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopNav theme={theme} onToggleTheme={toggleTheme} />
      <SectionRail activeId={activeId} />

      <main className="frame-shell mx-auto max-w-4xl">
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <OpenSourceSection />
        <EducationAndStackSection />
        <ContactAndFooter />
      </main>

      <MagneticDock activeId={activeId} theme={theme} onToggleTheme={toggleTheme} />
    </div>
  );
}
