"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

import { skillGroups } from "@/data/skills";

import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import { SkillGroup } from "./SkillGroup";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function SkillsSection() {
  const listRef = useRef<HTMLDivElement>(null);
  const totalSkills = skillGroups.reduce((total, group) => total + group.skills.length, 0);

  useGSAP(
    () => {
      const rows = listRef.current?.querySelectorAll(".skill-row");
      if (!rows || rows.length === 0) return;

      gsap.fromTo(
        rows,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.06,
          ease: "power2.out",
          scrollTrigger: {
            trigger: listRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    },
    { scope: listRef }
  );

  return (
    <Section
      id="skills"
      title="Technical Skills"
      subtitle="The languages, frameworks and tools I work in day to day."
    >
      <Container>
        <div className="mx-auto max-w-5xl">
          <div className="flex items-center justify-between gap-4 pb-3">
            <p className="mono-label">stack</p>
            <p className="font-mono text-[0.6875rem] text-muted-foreground">
              {String(totalSkills).padStart(2, "0")} tools · {String(skillGroups.length).padStart(2, "0")} groups
            </p>
          </div>

          <div ref={listRef} className="border-t border-border">
            {skillGroups.map((group) => (
              <SkillGroup key={group.title} group={group} />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
