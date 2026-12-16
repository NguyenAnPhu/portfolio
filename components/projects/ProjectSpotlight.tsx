"use client";

import { useGSAP } from "@gsap/react";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import LaunchIcon from "@mui/icons-material/Launch";
import gsap from "gsap";
import { useRef, useState } from "react";

import { LazyImage } from "@/components/common/LazyImage";
import { cn } from "@/lib/utils";
import { Project } from "@/types";

import { ProjectDetailDialog } from "./ProjectDetailDialog";

interface ProjectSpotlightProps {
  projects: Project[];
}

const FLAGSHIP_IDS = ["r-techno-vietnam", "miniPanel", "bat-trach-lac-viet"] as const;

const CATEGORY_LABELS: Record<Project["category"], string> = {
  website: "Web Platform",
  "zalo-mini-app": "Zalo Mini App",
  "mobile-app": "Android Mobile",
};

export function ProjectSpotlight({ projects }: ProjectSpotlightProps) {
  const flagshipProjects = FLAGSHIP_IDS.map((id) => projects.find((p) => p.id === id)).filter(
    (p): p is Project => Boolean(p)
  );

  const [activeId, setActiveId] = useState<string>(flagshipProjects[0]?.id ?? "");
  const [dialogOpen, setDialogOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const activeProject =
    flagshipProjects.find((p) => p.id === activeId) ?? flagshipProjects[0];

  useGSAP(
    () => {
      if (!panelRef.current) return;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }
      );
    },
    { dependencies: [activeId] }
  );

  if (!activeProject) return null;

  const techStack = activeProject.shortDescription
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  const highlights = (activeProject.responsibilities ?? []).slice(0, 3);

  return (
    <>
      <div className="mb-16 overflow-hidden rounded-2xl border border-brand-500/30 bg-card shadow-2xl">
        {/* Top Spotlight Header & Switcher */}
        <div className="flex flex-col gap-4 border-b border-border bg-muted/40 px-5 py-4 sm:px-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2.5">
            <AutoAwesomeIcon className="text-signal" sx={{ fontSize: 18 }} />
            <span className="font-mono text-xs font-semibold tracking-[0.14em] text-foreground uppercase">
              Featured Highlights
            </span>
            <span className="hidden text-xs text-muted-foreground sm:inline">
              · One flagship build from each platform
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Featured projects"
            className="flex flex-wrap gap-2"
          >
            {flagshipProjects.map((project) => {
              const isSelected = project.id === activeProject.id;
              return (
                <button
                  key={project.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(project.id)}
                  className={cn(
                    "cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-[0.6875rem] tracking-[0.08em] uppercase transition-all duration-200",
                    isSelected
                      ? "border-brand-500 bg-brand-600 text-white shadow-sm"
                      : "border-border bg-background/60 text-muted-foreground hover:border-brand-400/60 hover:text-foreground"
                  )}
                >
                  {CATEGORY_LABELS[project.category]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 2-Column Showcase */}
        <div
          ref={panelRef}
          className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-10"
        >
          {/* Left: Framed Preview */}
          <div className="group relative overflow-hidden rounded-xl border border-border bg-background/80">
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-brand-500/60" />
              </div>
              <span className="truncate font-mono text-[0.6875rem] text-muted-foreground">
                {CATEGORY_LABELS[activeProject.category]}
              </span>
            </div>

            <div className="relative aspect-16/10 w-full overflow-hidden bg-card transform-gpu">
              <LazyImage
                src={activeProject.image}
                alt={activeProject.title}
                fill
                className="scale-[1.002] object-cover object-top will-change-transform transition-[transform,opacity] duration-500 ease-out group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-x-px -bottom-0.5 h-20 bg-gradient-to-t from-card/90 via-card/20 to-transparent"
              />
            </div>
          </div>

          {/* Right: Story & Architectural Highlights */}
          <div className="flex flex-col">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-signal/40 bg-signal-soft px-3 py-0.5 font-mono text-[0.6875rem] font-medium text-signal uppercase">
                {CATEGORY_LABELS[activeProject.category]}
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {activeProject.role}
              </span>
            </div>

            <h3 className="mt-4 font-serif text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
              {activeProject.title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-[0.9375rem]">
              {activeProject.description}
            </p>

            {highlights.length > 0 && (
              <ul className="mt-5 space-y-2 border-t border-border pt-4">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-5 text-foreground/90 sm:text-sm sm:leading-6"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-5 flex flex-wrap gap-1.5">
              {techStack.slice(0, 6).map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
              {techStack.length > 6 && (
                <span className="tag">+{techStack.length - 6}</span>
              )}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setDialogOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-brand-700"
              >
                <span>Inspect Case Study</span>
                <ArrowOutwardIcon sx={{ fontSize: 16 }} />
              </button>
              <a
                href={activeProject.previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-5 py-2.5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-brand-400 hover:text-brand-400"
              >
                <LaunchIcon sx={{ fontSize: 15 }} />
                <span>Visit Live</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <ProjectDetailDialog
        project={activeProject}
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
      />
    </>
  );
}
