"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Chapter {
  number: string;
  label: string;
  targetId: string;
  matchIds: string[];
}

const CHAPTERS: Chapter[] = [
  { number: "01", label: "About", targetId: "about", matchIds: ["about"] },
  { number: "02", label: "Experience", targetId: "experience", matchIds: ["experience"] },
  { number: "03", label: "Projects", targetId: "projects", matchIds: ["projects"] },
  { number: "04", label: "Skills", targetId: "skills", matchIds: ["skills"] },
  {
    number: "05",
    label: "Education",
    targetId: "education",
    matchIds: ["education", "certificates"],
  },
];

export function StoryProgressRail() {
  const [activeChapter, setActiveChapter] = useState<string>("01");
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = progressBarRef.current;
    if (!bar) return;

    const mm = gsap.matchMedia();
    mm.add(
      {
        reduceMotion: "(prefers-reduced-motion: reduce)",
        noMotion: "(prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const reduceMotion = context.conditions?.reduceMotion;
        gsap.set(bar, { scaleX: 0, transformOrigin: "left center" });

        ScrollTrigger.create({
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: reduceMotion ? false : 0.2,
          onUpdate: (self) => {
            gsap.set(bar, { scaleX: self.progress });
          },
        });
      }
    );

    const updateActiveChapter = () => {
      const triggerY = window.innerHeight * 0.38;
      let current = CHAPTERS[0].number;

      for (const chapter of CHAPTERS) {
        for (const id of chapter.matchIds) {
          const el = document.getElementById(id);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerY) {
            current = chapter.number;
          }
        }
      }

      setActiveChapter(current);
    };

    updateActiveChapter();
    window.addEventListener("scroll", updateActiveChapter, { passive: true });
    window.addEventListener("resize", updateActiveChapter);

    return () => {
      mm.revert();
      window.removeEventListener("scroll", updateActiveChapter);
      window.removeEventListener("resize", updateActiveChapter);
    };
  }, []);

  const handleJump = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
  };

  return (
    <>
      {/* Top reading progress hairline across all viewports */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-border/30"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-gradient-to-r from-brand-500 via-brand-400 to-signal"
        />
      </div>

      {/* Left-edge chapter rail: compact ticks on xl, full labels on 2xl */}
      <nav
        aria-label="Story chapters"
        className="fixed top-1/2 left-4 z-40 hidden -translate-y-1/2 flex-col gap-3 xl:flex 2xl:left-5"
      >
        {CHAPTERS.map((chapter) => {
          const isActive = activeChapter === chapter.number;
          return (
            <button
              key={chapter.number}
              type="button"
              onClick={() => handleJump(chapter.targetId)}
              aria-current={isActive ? "step" : undefined}
              aria-label={`${chapter.number} · ${chapter.label}`}
              className={cn(
                "group flex cursor-pointer items-center gap-2.5 text-left transition-all duration-200",
                isActive ? "opacity-100" : "opacity-55 hover:opacity-95"
              )}
            >
              <span
                className={cn(
                  "h-px shrink-0 transition-all duration-300",
                  isActive
                    ? "w-6 bg-brand-400"
                    : "w-3 bg-border group-hover:w-5 group-hover:bg-muted-foreground"
                )}
              />
              <span
                className={cn(
                  "pointer-events-none rounded-md px-2 py-0.5 font-mono text-[0.6875rem] tracking-[0.12em] whitespace-nowrap uppercase transition-all duration-200 xl:opacity-0 xl:group-hover:bg-card/95 xl:group-hover:opacity-100 xl:group-hover:shadow-md 2xl:pointer-events-auto 2xl:bg-transparent 2xl:px-0 2xl:py-0 2xl:opacity-100 2xl:shadow-none",
                  isActive ? "font-semibold text-brand-400" : "text-muted-foreground"
                )}
              >
                {chapter.number} · {chapter.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
