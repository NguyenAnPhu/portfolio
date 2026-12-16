"use client";

import { useGSAP } from "@gsap/react";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import DownloadIcon from "@mui/icons-material/Download";
import VisibilityIcon from "@mui/icons-material/Visibility";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";

import IMAGES from "@/assets/images";
import { useMagneticHover } from "@/components/common/useMagneticHover";

import { Container } from "../layout/Container";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const BIO = [
  "As a Full-Stack Developer with two years of hands-on experience, I specialize in building and deploying production web applications and Zalo Mini Apps, alongside cross-platform mobile development with React Native. My core strengths lie in crafting responsive user interfaces and integrating APIs using TypeScript, React, Redux Toolkit, and RTK Query, complemented by backend development in PHP.",
  "I prioritize semantic, SEO-friendly markup, Core Web Vitals and page-load performance optimization, and clean, modular codebases engineered for long-term maintainability and scalability. To maximize engineering velocity, I also leverage AI coding assistants (GitHub Copilot, Gemini) for implementation, debugging, and solution analysis.",
  "Beyond technical execution, I proactively organize workflows, translate cross-functional business requirements into technical specifications, and manage timelines to ensure reliable delivery. My objective is to continuously deepen my architectural expertise and grow into a well-rounded Full-Stack Developer.",
];

export function IntroductionSection() {
  const containerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const avatarCardRef = useRef<HTMLDivElement>(null);
  const avatarImageRef = useRef<HTMLDivElement>(null);
  const [downloadResumeRef, onDownloadResumePointerMove, onDownloadResumePointerLeave] =
    useMagneticHover<HTMLAnchorElement>();
  const [viewResumeRef, onViewResumePointerMove, onViewResumePointerLeave] =
    useMagneticHover<HTMLAnchorElement>();

  useGSAP(
    (_context, contextSafe) => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(".hero-eyebrow", { x: -14, opacity: 0, duration: 0.45 })
          .from(
            ".hero-title",
            { clipPath: "inset(0 0 100% 0)", y: 24, opacity: 0, duration: 0.65 },
            "-=0.25"
          )
          .from(".hero-role", { y: 14, opacity: 0, duration: 0.45 }, "-=0.35")
          .from(
            ".hero-story-rail",
            { scaleY: 0, transformOrigin: "top center", duration: 0.65 },
            "-=0.3"
          )
          .from(
            ".hero-paragraph",
            { y: 14, opacity: 0, duration: 0.48, stagger: 0.1 },
            "-=0.45"
          )
          .from(".hero-cta", { y: 12, opacity: 0, duration: 0.45 }, "-=0.25")
          .from(
            ".hero-portrait",
            { scale: 0.94, y: 20, opacity: 0, duration: 0.75 },
            0.2
          )
          .from(".hero-scroll-cue", { y: 10, opacity: 0, duration: 0.45 }, "-=0.2");

        if (avatarImageRef.current) {
          gsap.to(avatarImageRef.current, {
            y: -8,
            duration: 4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }

        gsap.to(".hero-scroll-arrow", {
          y: 4,
          duration: 1.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        if (innerRef.current && containerRef.current) {
          gsap.to(innerRef.current, {
            y: -24,
            opacity: 0.45,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "bottom 75%",
              end: "bottom top",
              scrub: 0.35,
            },
          });
        }
      });

      if (!avatarCardRef.current || !contextSafe) {
        return () => mm.revert();
      }

      const xTo = gsap.quickTo(avatarCardRef.current, "x", { duration: 0.4, ease: "power2.out" });
      const yTo = gsap.quickTo(avatarCardRef.current, "y", { duration: 0.4, ease: "power2.out" });
      const rotateXTo = gsap.quickTo(avatarCardRef.current, "rotationX", {
        duration: 0.4,
        ease: "power2.out",
      });
      const rotateYTo = gsap.quickTo(avatarCardRef.current, "rotationY", {
        duration: 0.4,
        ease: "power2.out",
      });

      const handleMouseMove = contextSafe((e: MouseEvent) => {
        if (!avatarCardRef.current) return;
        const rect = avatarCardRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;

        xTo(mouseX * 0.05);
        yTo(mouseY * 0.05);
        rotateXTo(-mouseY * 0.04);
        rotateYTo(mouseX * 0.04);
      });

      const handleMouseLeave = contextSafe(() => {
        xTo(0);
        yTo(0);
        rotateXTo(0);
        rotateYTo(0);
      });

      const cardEl = avatarCardRef.current;
      cardEl.addEventListener("mousemove", handleMouseMove);
      cardEl.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        mm.revert();
        cardEl.removeEventListener("mousemove", handleMouseMove);
        cardEl.removeEventListener("mouseleave", handleMouseLeave);
      };
    },
    { scope: containerRef }
  );

  const handleScrollToWork = () => {
    const el = document.getElementById("experience");
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
  };

  return (
    <section
      ref={containerRef}
      id="about"
      className="relative pt-24 pb-16 lg:pt-32 lg:pb-24"
    >
      <Container>
        <div ref={innerRef}>
          <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-20">
            <div>
              <p className="hero-eyebrow mono-label mb-6 flex items-center gap-3">
                <span className="inline-block size-2 rounded-full bg-signal" />
                01 · About Me
              </p>

              <h1 className="hero-title font-serif text-4xl leading-[1.05] font-medium tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Nguyễn An Phú
              </h1>

              <p className="hero-role mt-5 font-mono text-sm font-medium text-brand-500 sm:text-base">
                Full-Stack Developer · Web · Zalo Mini App · Mobile
              </p>

              <div className="relative mt-9 max-w-[62ch] space-y-4 pl-6">
                <div
                  aria-hidden
                  className="hero-story-rail absolute top-1 bottom-1 left-0 w-px bg-gradient-to-b from-brand-500 via-signal to-transparent"
                />
                {BIO.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 24)}
                    className="hero-paragraph text-[0.9375rem] leading-7 text-muted-foreground"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="hero-cta mt-10 flex flex-wrap items-center gap-3.5">
                <a
                  ref={downloadResumeRef}
                  onPointerMove={onDownloadResumePointerMove}
                  onPointerLeave={onDownloadResumePointerLeave}
                  href="/assets/NguyenAnPhu_FullstackDeveloper.pdf"
                  download="NguyenAnPhu_FullstackDeveloper.pdf"
                  className="magnetic-button magnetic-button--download group inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-brand-700"
                >
                  <span className="magnetic-button__content inline-flex items-center gap-2">
                    <DownloadIcon className="magnetic-button__icon" sx={{ fontSize: 18 }} />
                    <span>Download Resume</span>
                  </span>
                </a>
                <a
                  ref={viewResumeRef}
                  onPointerMove={onViewResumePointerMove}
                  onPointerLeave={onViewResumePointerLeave}
                  href="/assets/NguyenAnPhu_FullstackDeveloper.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="magnetic-button magnetic-button--resume group inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-6 py-3 text-sm font-medium text-foreground transition-colors duration-200 hover:border-brand-400 hover:text-brand-400"
                >
                  <span className="magnetic-button__content inline-flex items-center gap-2">
                    <VisibilityIcon className="magnetic-button__icon" sx={{ fontSize: 18 }} />
                    <span>View Resume</span>
                  </span>
                </a>
              </div>
            </div>

            <div className="hero-portrait mx-auto w-full max-w-xs sm:max-w-sm lg:mx-0 lg:ml-auto [perspective:1200px]">
              <div
                ref={avatarCardRef}
                className="relative"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div
                  aria-hidden
                  className="absolute -inset-3 rounded-3xl border border-brand-500/20 bg-gradient-to-br from-brand-500/10 via-transparent to-signal/10"
                />
                <div
                  ref={avatarImageRef}
                  className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-card shadow-xl"
                >
                  <Image
                    src={IMAGES.avatar}
                    alt="Nguyễn An Phú Portrait"
                    className="object-cover"
                    fill
                    priority
                    sizes="(max-width: 768px) 320px, 384px"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="hero-scroll-cue mt-14 flex justify-start lg:mt-20">
            <button
              type="button"
              onClick={handleScrollToWork}
              className="group inline-flex cursor-pointer items-center gap-3 font-mono text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase transition-colors hover:text-brand-400"
            >
              <span>Scroll to explore</span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card/70 transition-colors group-hover:border-brand-400">
                <ArrowDownwardIcon className="hero-scroll-arrow" sx={{ fontSize: 15 }} />
              </span>
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
