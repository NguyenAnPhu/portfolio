"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useRef } from "react";

import { Experience, ResponsibilityGroup } from "@/types";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface ExperienceItemProps {
  experience: Experience;
}

export function ExperienceItem({ experience }: ExperienceItemProps) {
  const itemRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!cardRef.current || !dotRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          dotRef.current,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.35,
            ease: "power2.out",
            scrollTrigger: {
              trigger: itemRef.current,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );

        gsap.fromTo(
          cardRef.current,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power2.out",
            scrollTrigger: {
              trigger: itemRef.current,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: itemRef }
  );

  const renderResponsibilityGroup = (group: ResponsibilityGroup, isSubGroup = false) => {
    return (
      <div key={group.title} className={isSubGroup ? "mt-5" : "py-5"}>
        <h4
          className={
            isSubGroup
              ? "font-mono text-[0.6875rem] tracking-[0.12em] text-muted-foreground uppercase"
              : "text-sm font-semibold text-foreground"
          }
        >
          {group.title}
        </h4>
        {group.items && group.items.length > 0 && (
          <ul className="mt-2.5 space-y-1.5">
            {group.items.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm leading-6 text-muted-foreground">
                <span className="mt-2.5 h-px w-2.5 shrink-0 bg-border" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
        {group.subGroups && group.subGroups.length > 0 && (
          <div className="mt-1 border-l border-border pl-4">
            {group.subGroups.map((subGroup) => renderResponsibilityGroup(subGroup, true))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div ref={itemRef} className="group relative py-4 pl-8 sm:pl-12">
      {/* Timeline rail and square marker */}
      <div className="absolute top-4 left-0 flex h-full w-8 flex-col items-center">
        <div
          ref={dotRef}
          className="relative z-10 h-3 w-3 rounded-full border-2 border-brand-500 bg-background transition-all duration-200 group-hover:scale-125 group-hover:bg-brand-500"
        />
        <div className="group-last:hidden -mt-1 h-full w-px bg-border" />
      </div>

      <div
        ref={cardRef}
        className="rounded-xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-px hover:border-brand-400/60"
      >
        <div className="flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="text-lg leading-snug font-semibold text-foreground">
              {experience.position}
            </h3>
            <p className="mt-1.5 font-mono text-[0.6875rem] tracking-[0.12em] text-muted-foreground uppercase transition-colors duration-200 group-hover:text-brand-500">
              {experience.company}
            </p>
          </div>
          <span className="shrink-0 font-mono text-xs text-signal">{experience.period}</span>
        </div>

        <div className="divide-y divide-border">
          {experience.responsibilityGroups.map((group, index) => (
            <React.Fragment key={index}>{renderResponsibilityGroup(group)}</React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
