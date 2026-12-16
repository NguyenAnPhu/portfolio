import { LazyImage } from "@/components/common/LazyImage";
import { Skill } from "@/types";

interface SkillItemProps {
  skill: Skill;
}

export function SkillItem({ skill }: SkillItemProps) {
  return (
    <div className="skill-card group relative isolate flex items-center gap-2.5 overflow-hidden rounded-lg border border-border/80 bg-muted/70 px-3 py-2 transition-colors duration-200 hover:border-brand-400/70 hover:bg-muted">
      <span
        aria-hidden="true"
        className="skill-card__shine pointer-events-none absolute inset-0 z-0 rounded-[inherit]"
      />
      <span className="relative z-10 h-4 w-4 shrink-0 overflow-hidden transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110">
        <LazyImage src={skill.icon} alt="" fill className="object-contain" />
      </span>
      <span className="relative z-10 text-[0.8125rem] font-medium text-foreground/90 transition-colors duration-200 group-hover:text-brand-300">
        {skill.name}
      </span>
    </div>
  );
}
