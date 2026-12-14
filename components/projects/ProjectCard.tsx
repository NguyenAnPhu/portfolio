"use client";

import LaunchIcon from "@mui/icons-material/Launch";
import { type PointerEvent, useState } from "react";

import { LazyImage } from "@/components/common/LazyImage";
import { Project } from "@/types";

import { ProjectDetailDialog } from "./ProjectDetailDialog";

function updateCursorGlow(event: PointerEvent<HTMLDivElement>) {
  const bounds = event.currentTarget.getBoundingClientRect();

  event.currentTarget.style.setProperty(
    "--pointer-x",
    `${event.clientX - bounds.left}px`,
  );
  event.currentTarget.style.setProperty(
    "--pointer-y",
    `${event.clientY - bounds.top}px`,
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

  const technologies = project.shortDescription.split(",").map((item) => item.trim());
  const [firstTech, ...restTech] = technologies;

  return (
    <>
      <div
        className="project-card group relative isolate flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-400/60 hover:shadow-[0_12px_32px_-16px_var(--shadow-strong)]"
        onPointerMove={updateCursorGlow}
      >
        <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-2">
          <span className="mono-label truncate transition-colors duration-200 group-hover:text-brand-500">
            {project.category.replace(/-/g, " ")}
          </span>
          <a
            href={project.previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title}`}
            className="project-card__magnetic-control relative z-20 text-muted-foreground transition-all duration-200 hover:text-brand-500"
            onPointerMove={moveControlTowardPointer}
            onPointerLeave={resetControlPosition}
          >
            <LaunchIcon sx={{ fontSize: 14 }} />
          </a>
        </div>

        <div className="relative aspect-16/10 w-full overflow-hidden border-b border-border bg-muted/30">
          <LazyImage
            src={project.image}
            alt={project.title}
            fill
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] bg-white"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-lg font-semibold text-foreground transition-colors duration-200 group-hover:text-brand-500 line-clamp-1">
            {project.title}
          </h3>
          <p className="mt-1.5 font-mono text-[0.6875rem] tracking-[0.12em] text-muted-foreground uppercase">
            {project.role}
          </p>
          <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground line-clamp-3">
            {project.description}
          </p>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4 mt-auto">
            <button
              type="button"
              onClick={() => setDialogOpen(true)}
              className="project-card__magnetic-control relative z-20 inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-foreground transition-all duration-200 hover:text-brand-500"
              onPointerMove={moveControlTowardPointer}
              onPointerLeave={resetControlPosition}
            >
              View Details
            </button>
            <span className="max-w-[60%] truncate text-right font-mono text-[0.6875rem] text-muted-foreground">
              {firstTech}
              {restTech.length > 0 && ` +${restTech.length}`}
            </span>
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
