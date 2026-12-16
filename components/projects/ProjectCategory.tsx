"use client";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import "swiper/css/grid";

import { useGSAP } from "@gsap/react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { Autoplay, Grid, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { Project, ProjectCategory as CategoryType } from "@/types";

import { ProjectCard } from "./ProjectCard";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface ProjectCategoryProps {
  title: string;
  category: CategoryType;
  projects: Project[];
}

export function ProjectCategory({ title, category, projects }: ProjectCategoryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const swiperWrapperRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<SwiperInstance | null>(null);

  const categoryProjects = projects.filter((p) => p.category === category);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          titleRef.current,
          { opacity: 0, x: -24 },
          {
            opacity: 1,
            x: 0,
            duration: 0.55,
            ease: "power2.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );

        gsap.fromTo(
          swiperWrapperRef.current,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  if (categoryProjects.length === 0) return null;

  return (
    <div ref={containerRef} className="mb-16 last:mb-0">
      <div className="mb-6 flex items-center justify-between gap-4 border-b border-border pb-3">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-[0.6875rem] tracking-[0.16em] text-signal uppercase">
            {categoryProjects.length} {categoryProjects.length === 1 ? "project" : "projects"}
          </span>
          <h3 ref={titleRef} className="scroll-title font-serif text-2xl font-medium text-foreground">
            {title}
          </h3>
        </div>

        {categoryProjects.length > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={`Previous ${title} projects`}
              onClick={() => swiperRef.current?.slidePrev()}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-brand-400 hover:text-brand-400"
            >
              <ArrowBackIcon sx={{ fontSize: 15 }} />
            </button>
            <button
              type="button"
              aria-label={`Next ${title} projects`}
              onClick={() => swiperRef.current?.slideNext()}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-brand-400 hover:text-brand-400"
            >
              <ArrowForwardIcon sx={{ fontSize: 15 }} />
            </button>
          </div>
        )}
      </div>

      <div ref={swiperWrapperRef} className="scroll-fade-up w-full min-w-0">
        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          grid={{
            rows: category === "website" ? 2 : 1,
            fill: "row",
          }}
          modules={[Grid, Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
              spaceBetween: 24,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 24,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 24,
            },
          }}
          className="project-swiper w-full min-w-0 pb-12! pt-4!"
        >
          {categoryProjects.map((project) => (
            <SwiperSlide key={project.id} className="h-auto!">
              <ProjectCard project={project} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
