import { SkillGroup as SkillGroupType } from "@/types";

import { SkillItem } from "./SkillItem";

interface SkillGroupProps {
  group: SkillGroupType;
  index: number;
  summary: string;
}

export function SkillGroup({ group, index, summary }: SkillGroupProps) {
  return (
    <article className="skill-bento-card group/card relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-200 hover:border-brand-400/60 hover:shadow-[0_18px_40px_-20px_var(--shadow-strong)]">
      <div>
        <div className="flex items-start justify-between gap-4 border-b border-border/80 pb-4">
          <div>
            <span className="font-mono text-[0.6875rem] tracking-[0.16em] text-signal uppercase">
              {String(index + 1).padStart(2, "0")} · Capability
            </span>
            <h3 className="mt-1.5 font-serif text-xl font-medium text-foreground transition-colors duration-200 group-hover/card:text-brand-400">
              {group.title}
            </h3>
          </div>
          <span className="shrink-0 rounded-full border border-border bg-muted/60 px-2.5 py-1 font-mono text-[0.6875rem] text-muted-foreground">
            {String(group.skills.length).padStart(2, "0")} tools
          </span>
        </div>

        <p className="mt-3 text-xs leading-5 text-muted-foreground sm:text-sm sm:leading-6">
          {summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {group.skills.map((skill) => (
            <SkillItem key={skill.name} skill={skill} />
          ))}
        </div>
      </div>
    </article>
  );
}
