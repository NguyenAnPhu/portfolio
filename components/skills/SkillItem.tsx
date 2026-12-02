import { LazyImage } from "@/components/common/LazyImage";
import { Skill } from "@/types";

interface SkillItemProps {
  skill: Skill;
}

export function SkillItem({ skill }: SkillItemProps) {
  return (
    <div className="group flex items-center gap-2 rounded-md border border-border bg-card px-2.5 py-1.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-400/60 hover:bg-muted/60 hover:shadow-sm">
      <span className="relative h-4 w-4 shrink-0 overflow-hidden opacity-60 grayscale transition-all duration-200 group-hover:opacity-100 group-hover:grayscale-0">
        <LazyImage src={skill.icon} alt="" fill className="object-contain" />
      </span>
      <span className="text-[0.8125rem] font-medium text-foreground/90 transition-colors duration-200 group-hover:text-foreground">
        {skill.name}
      </span>
    </div>
  );
}
