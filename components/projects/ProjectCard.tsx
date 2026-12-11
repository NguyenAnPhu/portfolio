"use client";

import LaunchIcon from "@mui/icons-material/Launch";
import { useState } from "react";

import { LazyImage } from "@/components/common/LazyImage";
import { Project } from "@/types";

import { ProjectDetailDialog } from "./ProjectDetailDialog";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [dialogOpen, setDialogOpen] = useState(false);

  const technologies = project.shortDescription.split(",").map((item) => item.trim());
  const [firstTech, ...restTech] = technologies;

  return (
    <>
      <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-400/60 hover:shadow-[0_12px_32px_-16px_var(--shadow-strong)]">
        <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-2">
          <span className="mono-label truncate transition-colors duration-200 group-hover:text-brand-500">
            {project.category.replace(/-/g, " ")}
          </span>
          <a
            href={project.previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title}`}
            className="text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:text-brand-500"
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
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors duration-200 hover:text-brand-500 cursor-pointer"
            >
              View Details
            </button>
            <span className="max-w-[60%] truncate text-right font-mono text-[0.6875rem] text-muted-foreground">
              {firstTech}
              {restTech.length > 0 && ` +${restTech.length}`}
            </span>
          </div>
        </div>
      </div>

      <ProjectDetailDialog
        project={project}
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
      />
    </>
  );
}
