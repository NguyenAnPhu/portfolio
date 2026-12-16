import { SkillGroup as SkillGroupType } from "@/types";

import { SkillItem } from "./SkillItem";

interface SkillGroupProps {
  group: SkillGroupType;
}

export function SkillGroup({ group }: SkillGroupProps) {
  return (
    <div className="skill-row group/row grid gap-3 border-b border-border py-5 transition-colors duration-200 hover:bg-muted/20 md:grid-cols-[13rem_1fr] md:items-start md:gap-8 md:py-6">
      <div className="flex items-baseline justify-between gap-3 md:block">
        <h3 className="font-mono text-xs font-semibold tracking-[0.16em] text-brand-500 uppercase transition-colors duration-200 group-hover/row:text-foreground">
          {group.title}
        </h3>
        <span className="font-mono text-[0.6875rem] text-muted-foreground md:mt-1.5 md:block">
          {String(group.skills.length).padStart(2, "0")} tools
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {group.skills.map((skill) => (
          <SkillItem key={skill.name} skill={skill} />
        ))}
      </div>
    </div>
  );
}
