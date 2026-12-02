"use client";

import { useGSAP } from "@gsap/react";
import DownloadIcon from "@mui/icons-material/Download";
import VisibilityIcon from "@mui/icons-material/Visibility";
import gsap from "gsap";
import Image from "next/image";
import { useRef } from "react";

import IMAGES from "@/assets/images";

import { Container } from "../layout/Container";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

const BIO = [
  "As a software developer with 2 years of hands-on experience, I focus on developing and deploying Website and Zalo Mini App solutions, alongside experience in Native App development. My technical strengths lie in building user interfaces and integrating APIs using TypeScript, ReactJS, Redux Toolkit, RTK Query, complemented by backend development using PHP.",
  "I consistently prioritize SEO-standard structures, page load performance optimization, and writing clean, maintainable code designed for easy structural upgrades and future scalability. To maximize efficiency, I actively leverage AI tools (GitHub Copilot, Gemini) for coding, debugging, and solution analysis.",
  "Beyond technical capabilities, I am proactive in organizing tasks, bridging business requirements across departments, and managing time to meet project deadlines. My goal is to continuously refine my expertise and evolve into a well-rounded Fullstack Developer.",
];

export function IntroductionSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const avatarCardRef = useRef<HTMLDivElement>(null);
  const avatarImageRef = useRef<HTMLDivElement>(null);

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
              Fullstack Developer · Web · Zalo Mini App · Mobile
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
                href="/assets/NguyenAnPhu_FullstackDeveloper.pdf"
                download="NguyenAnPhu_FullstackDeveloper.pdf"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700 active:translate-y-0"
              >
                <DownloadIcon sx={{ fontSize: 18 }} />
                <span>Tải hồ sơ (CV)</span>
              </a>
              <a
                href="/assets/NguyenAnPhu_FullstackDeveloper.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-400/60 hover:text-brand-500 active:translate-y-0"
              >
                <VisibilityIcon sx={{ fontSize: 18 }} />
                <span>Xem hồ sơ</span>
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

            <p className="mt-4 font-mono text-[0.6875rem] tracking-[0.16em] text-muted-foreground uppercase">
              avatar.png
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
