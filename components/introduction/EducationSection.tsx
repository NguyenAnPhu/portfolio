"use client";

import { useGSAP } from "@gsap/react";
import SchoolIcon from "@mui/icons-material/School";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

import { Container } from "../layout/Container";
import { Section } from "../layout/Section";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function EducationSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!cardRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 32, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    return () => mm.revert();
  }, { scope: containerRef });

  return (
    <Section
      id="education"
      chapter="05 · Education"
      sectionNumber="05"
      title="Education"
      subtitle="Academic foundation before stepping into production product teams."
      className="bg-transparent relative z-10"
    >
      <Container>
        <div ref={containerRef} className="mx-auto max-w-3xl">
          <article
            ref={cardRef}
            className="scroll-fade-up relative flex cursor-default flex-col gap-6 rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-brand-400/50 sm:flex-row sm:p-8"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-muted text-brand-500">
              <SchoolIcon sx={{ fontSize: 20 }} />
            </div>
            <div className="flex-1">
              <div className="mb-2 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-lg font-semibold text-foreground">
                  Industrial University of Ho Chi Minh City
                </h3>
                <span className="font-mono text-xs whitespace-nowrap text-signal">
                  2019 – 2023
                </span>
              </div>
              <p className="mb-4 font-mono text-[0.6875rem] tracking-[0.12em] text-muted-foreground uppercase">
                Faculty of Information Technology
              </p>
              <p className="text-sm leading-7 text-muted-foreground">
                Built a solid foundation in Web Development, Internet of Things (IoT), and Computer Networking. Gained hands-on experience through coursework and engineering projects spanning application development, embedded device connectivity, and network infrastructure configuration.
              </p>
            </div>
          </article>
        </div>
      </Container>
    </Section>
  );
}
