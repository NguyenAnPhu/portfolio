import { LazyImage } from "@/components/common/LazyImage";
import { Skill } from "@/types";

interface SkillItemProps {
  skill: Skill;
}

export function SkillItem({ skill }: SkillItemProps) {
  return (
    <div className="skill-card group relative isolate flex items-center gap-2 overflow-hidden rounded-md border border-border bg-card px-2.5 py-1.5 hover:border-brand-400/60 hover:bg-muted/60">
      <span aria-hidden="true" className="skill-card__shine pointer-events-none absolute inset-0 z-0 rounded-[inherit]" />
      <span className="relative z-10 h-4 w-4 shrink-0 overflow-hidden opacity-60 grayscale transition-all duration-200 group-hover:-rotate-6 group-hover:scale-110 group-hover:opacity-100 group-hover:grayscale-0">
        <LazyImage src={skill.icon} alt="" fill className="object-contain" />
      </span>
      <span className="relative z-10 text-[0.8125rem] font-medium text-foreground/90 transition-colors duration-200 group-hover:text-foreground">
        {skill.name}
      </span>
    </div>
  );
}
