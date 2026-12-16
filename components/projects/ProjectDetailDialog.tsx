"use client";

import CloseIcon from "@mui/icons-material/Close";
import LaunchIcon from "@mui/icons-material/Launch";
import { Dialog, DialogContent, DialogTitle, IconButton } from "@mui/material";

import { Project } from "@/types";

interface ProjectDetailDialogProps {
  project: Project | null;
  open: boolean;
  onClose: () => void;
}

interface DetailSectionProps {
  title: string;
  items: string[];
}

function DetailSection({ title, items }: DetailSectionProps) {
  if (items.length === 0) return null;

  return (
    <div className="border-t border-border py-6 first:border-t-0">
      <h3 className="mono-label mb-4">{title}</h3>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground">
            <span className="mt-2.5 h-px w-3 shrink-0 bg-brand-500/70" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProjectDetailDialog({ project, open, onClose }: ProjectDetailDialogProps) {
  if (!project) return null;

  const technologies = project.shortDescription.split(",").map((item) => item.trim());

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: "0.75rem",
          border: "1px solid var(--border)",
          backgroundColor: "var(--card)",
          backgroundImage: "none",
        },
      }}
    >
      <DialogTitle className="flex items-start justify-between gap-4 border-b border-border px-6 py-5">
        <div>
          <p className="mono-label mb-2">{project.category.replace(/-/g, " ")}</p>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">{project.title}</h2>
          <p className="mt-1 font-mono text-xs text-brand-500">{project.role}</p>
        </div>
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            color: "var(--muted-foreground)",
            "&:hover": { color: "var(--foreground)", backgroundColor: "var(--muted)" },
            transition: "all 0.2s ease-in-out",
            cursor: "pointer",
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent className="px-6 py-0">
        <div className="flex flex-wrap items-center gap-3 border-b border-border py-5">
          <a
            href={project.previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700 active:translate-y-0"
          >
            <LaunchIcon sx={{ fontSize: 16 }} />
            View Project
          </a>
        </div>

        <div className="border-b border-border py-6">
          <p className="text-sm leading-6 text-muted-foreground">{project.description}</p>
        </div>

        <div className="border-b border-border py-6">
          <h3 className="mono-label mb-3">Tech Stack</h3>
          <div className="flex flex-wrap gap-1.5">
            {technologies.map((tech) => (
              <span key={tech} className="tag">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <DetailSection title="Responsibilities & Achievements" items={project.responsibilities} />
        <DetailSection title="Key Features" items={project.features ?? []} />
        <DetailSection title="Frontend Highlights" items={project.frontendHighlights ?? []} />
      </DialogContent>
    </Dialog>
  );
}
