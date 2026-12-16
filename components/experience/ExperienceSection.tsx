"use client";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

import { useMagneticHover } from "@/components/common/useMagneticHover";
import { experiences } from "@/data/experience";

import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import { ExperienceItem } from "./ExperienceItem";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function ExperienceSection() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [contentHeight, setContentHeight] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const [viewMoreRef, onViewMorePointerMove, onViewMorePointerLeave] =
    useMagneticHover<HTMLButtonElement>();

  useEffect(() => {
    const content = contentRef.current;

    if (!content) {
      return;
    }

    const updateContentHeight = () => {
      setContentHeight(content.scrollHeight);
      ScrollTrigger.refresh();
    };
    updateContentHeight();

    const resizeObserver = new ResizeObserver(updateContentHeight);
    resizeObserver.observe(content);

    return () => resizeObserver.disconnect();
  }, [isExpanded]);

  return (
    <Section
      id="experience"
      title="Work Experience"
      subtitle="Teams, products and the parts of the work I owned."
    >
      <Container>
        <div className="mx-auto max-w-4xl relative">
          <div className="relative">
            <div
              ref={contentRef}
              id="experience-content"
              className="overflow-hidden transition-[max-height] duration-700 ease-in-out"
              style={{
                maxHeight: contentHeight
                  ? `${isExpanded ? contentHeight : contentHeight / 2}px`
                  : undefined,
              }}
            >
              <div className="flex flex-col space-y-2">
                {experiences.map((experience) => (
                  <ExperienceItem key={experience.id} experience={experience} />
                ))}
              </div>
            </div>

            {/* Sleek bottom gradient collapse overlay */}
            <div
              className={`absolute inset-x-0 bottom-0 flex flex-col items-center justify-end pb-2 pt-28 transition-all duration-500 ${
                isExpanded ? "pointer-events-none opacity-0" : "opacity-100"
              }`}
              aria-hidden={isExpanded}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-transparent pointer-events-none rounded-b-2xl" />
              <button
                ref={viewMoreRef}
                onPointerMove={onViewMorePointerMove}
                onPointerLeave={onViewMorePointerLeave}
                type="button"
                onClick={() => setIsExpanded(true)}
                aria-controls="experience-content"
                aria-expanded={isExpanded}
                className="magnetic-button magnetic-button--expand group relative z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-brand-500/40 bg-card px-5 py-2.5 text-sm font-medium text-brand-500 transition-colors duration-200 hover:border-brand-500 hover:bg-muted"
              >
                <span className="magnetic-button__content inline-flex items-center gap-1.5">
                  View more
                  <KeyboardArrowDownIcon className="magnetic-button__icon" fontSize="small" />
                </span>
              </button>
            </div>

            {isExpanded && (
              <div className="flex justify-center pt-8">
                <button
                  type="button"
                  onClick={() => setIsExpanded(false)}
                  aria-controls="experience-content"
                  aria-expanded={isExpanded}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-brand-400/60 hover:text-brand-500"
                >
                  Show less
                  <KeyboardArrowUpIcon fontSize="small" />
                </button>
              </div>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
