"use client";

import { useGSAP } from "@gsap/react";
import DownloadIcon from "@mui/icons-material/Download";
import VisibilityIcon from "@mui/icons-material/Visibility";
import gsap from "gsap";
import Image from "next/image";
import { useRef } from "react";

import IMAGES from "@/assets/images";
import { useMagneticHover } from "@/components/common/useMagneticHover";

import { Container } from "../layout/Container";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

const BIO = [
  "As a Full-Stack Developer with two years of hands-on experience, I specialize in building and deploying production web applications and Zalo Mini Apps, alongside cross-platform mobile development with React Native. My core strengths lie in crafting responsive user interfaces and integrating APIs using TypeScript, React, Redux Toolkit, and RTK Query, complemented by backend development in PHP.",
  "I prioritize semantic, SEO-friendly markup, Core Web Vitals and page-load performance optimization, and clean, modular codebases engineered for long-term maintainability and scalability. To maximize engineering velocity, I also leverage AI coding assistants (GitHub Copilot, Gemini) for implementation, debugging, and solution analysis.",
  "Beyond technical execution, I proactively organize workflows, translate cross-functional business requirements into technical specifications, and manage timelines to ensure reliable delivery. My objective is to continuously deepen my architectural expertise and grow into a well-rounded Full-Stack Developer.",
];

export function IntroductionSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const avatarCardRef = useRef<HTMLDivElement>(null);
  const avatarImageRef = useRef<HTMLDivElement>(null);
  const [downloadResumeRef, onDownloadResumePointerMove, onDownloadResumePointerLeave] =
    useMagneticHover<HTMLAnchorElement>();
  const [viewResumeRef, onViewResumePointerMove, onViewResumePointerLeave] =
    useMagneticHover<HTMLAnchorElement>();

  useGSAP(
    (context, contextSafe) => {
      gsap.to(avatarImageRef.current, {
        y: -8,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      if (!avatarCardRef.current || !contextSafe) return;

      const xTo = gsap.quickTo(avatarCardRef.current, "x", { duration: 0.4, ease: "power2.out" });
      const yTo = gsap.quickTo(avatarCardRef.current, "y", { duration: 0.4, ease: "power2.out" });
      const rotateXTo = gsap.quickTo(avatarCardRef.current, "rotationX", { duration: 0.4, ease: "power2.out" });
      const rotateYTo = gsap.quickTo(avatarCardRef.current, "rotationY", { duration: 0.4, ease: "power2.out" });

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
        cardEl.removeEventListener("mousemove", handleMouseMove);
        cardEl.removeEventListener("mouseleave", handleMouseLeave);
      };
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} id="about" className="relative pt-24 pb-16 lg:pt-32 lg:pb-24">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-20">
          <div>
            <p className="mono-label mb-6 flex items-center gap-3">
              <span className="inline-block size-1.5 bg-signal" />
              / about
            </p>

            <h1 className="text-4xl leading-[1.05] font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Nguyễn An Phú
            </h1>

            <p className="mt-5 font-mono text-sm text-brand-500 sm:text-base">
              Full-Stack Developer · Web · Zalo Mini App · Mobile
            </p>

            <div className="mt-10 max-w-[62ch] space-y-4 border-l border-border pl-6">
              {BIO.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="text-[0.9375rem] leading-7 text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                ref={downloadResumeRef}
                onPointerMove={onDownloadResumePointerMove}
                onPointerLeave={onDownloadResumePointerLeave}
                href="/assets/NguyenAnPhu_FullstackDeveloper.pdf"
                download="NguyenAnPhu_FullstackDeveloper.pdf"
                className="magnetic-button magnetic-button--download group inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-brand-700"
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
                className="magnetic-button magnetic-button--resume group inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-medium text-foreground transition-all duration-200 hover:border-brand-400/60 hover:text-brand-500"
              >
                <span className="magnetic-button__content inline-flex items-center gap-2">
                  <VisibilityIcon className="magnetic-button__icon" sx={{ fontSize: 18 }} />
                  <span>View Resume</span>
                </span>
              </a>
            </div>
          </div>

          <div className="mx-auto w-full max-w-xs sm:max-w-sm lg:mx-0 lg:ml-auto [perspective:1200px]">
            <div
              ref={avatarCardRef}
              className="relative"
              style={{ transformStyle: "preserve-3d" }}
            >
              <span className="absolute -top-px -left-px z-10 h-3 w-3 border-t border-l border-brand-500/70" />
              <span className="absolute -top-px -right-px z-10 h-3 w-3 border-t border-r border-brand-500/70" />
              <span className="absolute -bottom-px -left-px z-10 h-3 w-3 border-b border-l border-brand-500/70" />
              <span className="absolute -right-px -bottom-px z-10 h-3 w-3 border-r border-b border-brand-500/70" />

              <div
                ref={avatarImageRef}
                className="relative aspect-square overflow-hidden rounded-lg border border-border bg-card"
              >
                <Image
                  src={IMAGES.avatar}
                  alt="Nguyễn An Phú Avatar"
                  className="object-cover"
                  fill
                  priority
                  sizes="(max-width: 768px) 320px, 384px"
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
