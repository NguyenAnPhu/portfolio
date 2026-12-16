"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

import { experiences } from "@/data/experience";

import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import { ExperienceItem } from "./ExperienceItem";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const WORK_PILLARS = [
  {
    label: "Discovery & Feasibility",
    detail: "Turning client goals, BA specs, and UI reviews into clear plans.",
  },
  {
    label: "Cross-Platform Delivery",
    detail: "Shipping cohesive Web, Zalo Mini App, and Android products.",
  },
  {
    label: "Docs & Client Handover",
    detail: "Writing technical docs, user guides, and smooth launch walkthroughs.",
  },
];

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const spineProgressRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!timelineRef.current || !spineProgressRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          spineProgressRef.current,
          { scaleY: 0, transformOrigin: "top center" },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timelineRef.current,
              start: "top 75%",
              end: "bottom 70%",
              scrub: 0.3,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: timelineRef }
  );

  return (
    <Section
      id="experience"
      chapter="02 · Experience"
      sectionNumber="02"
      title="Work Experience"
      subtitle="How I collaborate with clients, designers, and teams to turn business ideas into shipped products."
    >
      <Container>
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.78fr_1.52fr] lg:items-start lg:gap-14">
          {/* Compact sticky editorial summary */}
          <aside className="rounded-2xl border border-border/80 bg-card/65 p-6 backdrop-blur-sm lg:sticky lg:top-24">
            <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-signal uppercase">
              2+ Years · Full-Stack Ownership
            </p>

            <blockquote className="mt-3 font-serif text-xl leading-snug text-foreground italic sm:text-[1.375rem]">
              “Great software rarely fails from syntax—it fails when business intent and user experience drift apart.”
            </blockquote>

            <p className="mt-3 text-xs leading-6 text-muted-foreground sm:text-sm">
              I bridge client conversations, UI/UX feasibility, and full-stack delivery from kickoff to handover.
            </p>

            <div className="mt-5 divide-y divide-border/70 border-t border-border/80">
              {WORK_PILLARS.map((pillar) => (
                <div key={pillar.label} className="flex items-start gap-2.5 py-3 last:pb-0">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                  <div>
                    <p className="text-xs font-semibold text-foreground sm:text-[0.8125rem]">
                      {pillar.label}
                    </p>
                    <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* Scrolling story timeline */}
          <div ref={timelineRef} className="relative">
            <div
              aria-hidden
              className="pointer-events-none absolute top-6 bottom-6 left-[15px] w-px bg-border/70"
            >
              <div
                ref={spineProgressRef}
                className="h-full w-full origin-top bg-gradient-to-b from-brand-500 via-brand-400 to-signal"
              />
            </div>

            <div className="flex flex-col space-y-2">
              {experiences.map((experience) => (
                <ExperienceItem key={experience.id} experience={experience} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
