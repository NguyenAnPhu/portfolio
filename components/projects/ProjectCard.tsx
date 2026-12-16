"use client";

import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import LaunchIcon from "@mui/icons-material/Launch";
import { type PointerEvent, useState } from "react";

import { LazyImage } from "@/components/common/LazyImage";
import { Project } from "@/types";

import { ProjectDetailDialog } from "./ProjectDetailDialog";

function updateCursorGlow(event: PointerEvent<HTMLDivElement>) {
  const bounds = event.currentTarget.getBoundingClientRect();

  event.currentTarget.style.setProperty(
    "--pointer-x",
    `${event.clientX - bounds.left}px`
  );
  event.currentTarget.style.setProperty(
    "--pointer-y",
    `${event.clientY - bounds.top}px`
  );
}

function moveControlTowardPointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === "touch") return;

  const bounds = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - bounds.left - bounds.width / 2) / bounds.width;
  const y = (event.clientY - bounds.top - bounds.height / 2) / bounds.height;

  event.currentTarget.style.setProperty("--magnetic-x", `${x * 5}px`);
  event.currentTarget.style.setProperty("--magnetic-y", `${y * 5}px`);
  event.currentTarget.style.setProperty("--magnetic-rotation", `${x * 3}deg`);
}

function resetControlPosition(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty("--magnetic-x");
  event.currentTarget.style.removeProperty("--magnetic-y");
  event.currentTarget.style.removeProperty("--magnetic-rotation");
}

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [dialogOpen, setDialogOpen] = useState(false);

  const technologies = project.shortDescription
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  const visibleTech = technologies.slice(0, 3);
  const extraCount = Math.max(0, technologies.length - visibleTech.length);

  return (
    <>
      <div
        data-cursor="view"
        onClick={() => setDialogOpen(true)}
        className="project-card group relative isolate flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-border bg-card transform-gpu transition-[border-color,box-shadow] duration-200 hover:border-brand-400/70 hover:shadow-[0_18px_40px_-18px_var(--shadow-strong)]"
        onPointerMove={updateCursorGlow}
      >
        <div className="flex items-center justify-between gap-2 border-b border-border/80 px-4 py-2.5">
          <span className="inline-flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase transition-colors duration-200 group-hover:text-brand-400">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" />
            {project.category.replace(/-/g, " ")}
          </span>
          <a
            href={project.previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title}`}
            onClick={(e) => e.stopPropagation()}
            className="project-card__magnetic-control relative z-20 inline-flex h-7 w-7 items-center justify-center rounded-full border border-transparent text-muted-foreground transition-all duration-200 hover:border-border hover:bg-muted hover:text-brand-400"
            onPointerMove={moveControlTowardPointer}
            onPointerLeave={resetControlPosition}
          >
            <LaunchIcon sx={{ fontSize: 14 }} />
          </a>
        </div>

        <div className="relative aspect-16/10 w-full overflow-hidden border-b border-border/80 bg-card transform-gpu">
          <LazyImage
            src={project.image}
            alt={project.title}
            fill
            className="scale-[1.002] object-cover object-top will-change-transform transition-[transform,opacity] duration-500 ease-out group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-x-px -bottom-0.5 h-16 bg-gradient-to-t from-card via-card/30 to-transparent"
          />
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-serif text-xl font-medium text-foreground transition-colors duration-200 group-hover:text-brand-400 line-clamp-1">
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-[0.6875rem] tracking-[0.12em] text-muted-foreground uppercase">
            {project.role}
          </p>
          <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground line-clamp-3">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {visibleTech.map((tech) => (
              <span key={tech} className="tag">
                {tech}
              </span>
            ))}
            {extraCount > 0 && <span className="tag">+{extraCount}</span>}
          </div>

          <div className="mt-5 flex items-center justify-between gap-3 border-t border-border/80 pt-4">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setDialogOpen(true);
              }}
              className="project-card__magnetic-control relative z-20 inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-foreground transition-all duration-200 hover:text-brand-400"
              onPointerMove={moveControlTowardPointer}
              onPointerLeave={resetControlPosition}
            >
              <span>View Details</span>
              <ArrowOutwardIcon sx={{ fontSize: 15 }} />
            </button>
            <a
              href={project.previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="project-card__magnetic-control relative z-20 inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-muted/60 px-3 py-1 font-mono text-[0.6875rem] font-medium text-foreground/90 transition-colors duration-200 hover:border-brand-400/70 hover:bg-muted hover:text-brand-400"
              onPointerMove={moveControlTowardPointer}
              onPointerLeave={resetControlPosition}
            >
              <span>Live Demo</span>
              <LaunchIcon sx={{ fontSize: 12 }} />
            </a>
          </div>
        </div>

        <span
          aria-hidden="true"
          className="project-card__cursor-glow pointer-events-none absolute inset-0 z-10"
        />
      </div>

      <ProjectDetailDialog
        project={project}
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
      />
    </>
  );
}
