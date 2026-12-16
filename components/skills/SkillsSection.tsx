"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

import { skillGroups } from "@/data/skills";
import { cn } from "@/lib/utils";

import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import { SkillGroup } from "./SkillGroup";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

type SkillLayer = "all" | "frontend" | "backend" | "workflow";

const GROUP_SUMMARIES: Record<string, string> = {
  Languages:
    "Core syntax powering responsive browser interfaces, Zalo Mini Apps, and server-side business logic.",
  "Frameworks & Libraries":
    "Production ecosystems for SSR web apps, cross-platform mobile apps, state caching, and REST APIs.",
  "UI Frameworks":
    "Design systems and utility frameworks used to ship polished, consistent interfaces rapidly.",
  Database:
    "Relational and NoSQL data stores modeled for scalable queries, authentication, and real-time sync.",
  Tools:
    "Daily collaboration, version control, API testing, and design handoff tools keeping delivery smooth.",
  "AI Coding Assistants":
    "AI pair-programming tools integrated into debugging, refactoring, and solution exploration.",
};

const GROUP_LAYERS: Record<string, Exclude<SkillLayer, "all">> = {
  Languages: "frontend",
  "Frameworks & Libraries": "frontend",
  "UI Frameworks": "frontend",
  Database: "backend",
  Tools: "workflow",
  "AI Coding Assistants": "workflow",
};

const LAYER_TABS: Array<{ value: SkillLayer; label: string }> = [
  { value: "all", label: "All Capabilities" },
  { value: "frontend", label: "Core & Frameworks" },
  { value: "backend", label: "Data & Storage" },
  { value: "workflow", label: "Workflow & AI" },
];

export function SkillsSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeLayer, setActiveLayer] = useState<SkillLayer>("all");

  const visibleGroups =
    activeLayer === "all"
      ? skillGroups
      : skillGroups.filter((group) => GROUP_LAYERS[group.title] === activeLayer);

  const totalSkills = skillGroups.reduce((total, group) => total + group.skills.length, 0);

  const hasInteractedRef = useRef(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [activeLayer]);

  useGSAP(
    () => {
      const cards = gridRef.current?.querySelectorAll(".skill-bento-card");
      if (!cards || cards.length === 0) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (hasInteractedRef.current) {
          gsap.fromTo(
            cards,
            { opacity: 0, y: 18, scale: 0.98 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.4,
              stagger: 0.06,
              ease: "power2.out",
            }
          );
          return;
        }

        gsap.fromTo(
          cards,
          { opacity: 0, y: 26, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 86%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: gridRef, dependencies: [activeLayer], revertOnUpdate: true }
  );

  return (
    <Section
      id="skills"
      chapter="04 · Skills"
      sectionNumber="04"
      title="Skills & Tech Stack"
      subtitle="The languages, frameworks, and tools I work with every day to build reliable software."
    >
      <Container>
        <div className="mx-auto max-w-6xl">
          {/* Summary & Layer Filter Bar */}
          <div className="mb-8 flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">{totalSkills}</span> production tools
              across <span className="font-semibold text-foreground">{skillGroups.length}</span>{" "}
              disciplines
            </p>

            <div
              role="tablist"
              aria-label="Filter skills by engineering layer"
              className="flex flex-wrap gap-2"
            >
              {LAYER_TABS.map((tab) => {
                const isActive = activeLayer === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      hasInteractedRef.current = true;
                      setActiveLayer(tab.value);
                    }}
                    className={cn(
                      "cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-all duration-200",
                      isActive
                        ? "border-brand-500 bg-brand-600 text-white"
                        : "border-border bg-card text-muted-foreground hover:border-brand-400/60 hover:text-foreground"
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2-Column Editorial Bento Grid */}
          <div ref={gridRef} className="grid gap-5 md:grid-cols-2">
            {visibleGroups.map((group) => {
              const originalIndex = skillGroups.findIndex((item) => item.title === group.title);
              return (
                <SkillGroup
                  key={group.title}
                  group={group}
                  index={originalIndex}
                  summary={
                    GROUP_SUMMARIES[group.title] ??
                    "Tools applied across production client projects."
                  }
                />
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
