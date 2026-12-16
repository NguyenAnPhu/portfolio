"use client";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useState } from "react";

import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ProjectCategory as CategoryType } from "@/types";

import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import { ProjectCategory } from "./ProjectCategory";
import { ProjectSpotlight } from "./ProjectSpotlight";

type FilterValue = "all" | CategoryType;

const FILTER_TABS: Array<{ value: FilterValue; label: string }> = [
  { value: "all", label: "All Platforms" },
  { value: "website", label: "Websites" },
  { value: "zalo-mini-app", label: "Zalo Mini Apps" },
  { value: "mobile-app", label: "Mobile Apps" },
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [activeFilter]);

  const countFor = (value: FilterValue) =>
    value === "all"
      ? projects.length
      : projects.filter((project) => project.category === value).length;

  return (
    <Section
      id="projects"
      chapter="03 · Projects"
      sectionNumber="03"
      title="Projects"
      subtitle="Client products built across Web, Zalo Mini App, and Android Mobile."
      className="relative z-10 bg-transparent"
    >
      <Container>
        <div className="mx-auto max-w-6xl">
          <ProjectSpotlight projects={projects} />

          {/* Platform Filter Bar */}
          <div className="mb-10 flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="mono-label">Complete Catalog</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Browse all {projects.length} shipped products by platform.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by platform">
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.value)}
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-all duration-200",
                      isActive
                        ? "border-brand-500 bg-brand-600 text-white"
                        : "border-border bg-card text-muted-foreground hover:border-brand-400/60 hover:text-foreground"
                    )}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={cn(
                        "rounded-full px-1.5 py-0.5 font-mono text-[0.625rem]",
                        isActive ? "bg-white/15 text-white" : "bg-muted text-muted-foreground"
                      )}
                    >
                      {countFor(tab.value)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {(activeFilter === "all" || activeFilter === "website") && (
            <ProjectCategory
              title="Website"
              category="website"
              projects={projects}
            />
          )}
          {(activeFilter === "all" || activeFilter === "zalo-mini-app") && (
            <ProjectCategory
              title="Zalo Mini App"
              category="zalo-mini-app"
              projects={projects}
            />
          )}
          {(activeFilter === "all" || activeFilter === "mobile-app") && (
            <ProjectCategory
              title="Mobile App"
              category="mobile-app"
              projects={projects}
            />
          )}
        </div>
      </Container>
    </Section>
  );
}
