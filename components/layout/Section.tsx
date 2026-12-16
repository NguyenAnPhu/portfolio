"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type ComponentPropsWithoutRef, useRef } from "react";

import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface SectionProps extends ComponentPropsWithoutRef<"section"> {
  children: React.ReactNode;
  id?: string;
  chapter?: string;
  sectionNumber?: string;
  title?: string;
  subtitle?: string;
}

export function Section({
  children,
  id,
  chapter,
  sectionNumber,
  title,
  subtitle,
  className,
  ...props
}: SectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const seamRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLSpanElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (seamRef.current) {
          gsap.fromTo(
            seamRef.current,
            { scaleX: 0, opacity: 0.2, transformOrigin: "center center" },
            {
              scaleX: 1,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 95%",
                end: "top 45%",
                scrub: 0.35,
              },
            }
          );
        }

        if (watermarkRef.current) {
          gsap.fromTo(
            watermarkRef.current,
            { y: 32, opacity: 0.025 },
            {
              y: -36,
              opacity: 0.075,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.45,
              },
            }
          );
        }

        if (headerRef.current) {
          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 82%",
              toggleActions: "play none none none",
            },
          });

          if (eyebrowRef.current) {
            tl.fromTo(
              eyebrowRef.current,
              { x: -16, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.45 }
            );
          }

          if (titleRef.current) {
            tl.fromTo(
              titleRef.current,
              { clipPath: "inset(0 0 100% 0)", y: 28, opacity: 0 },
              { clipPath: "inset(0 0 0% 0)", y: 0, opacity: 1, duration: 0.72 },
              "-=0.25"
            );
          }

          if (subtitleRef.current) {
            tl.fromTo(
              subtitleRef.current,
              { y: 14, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.55 },
              "-=0.45"
            );
          }

          if (dividerRef.current) {
            tl.fromTo(
              dividerRef.current,
              { scaleX: 0, transformOrigin: "left center" },
              { scaleX: 1, duration: 0.75, ease: "power2.out" },
              "-=0.4"
            );
          }
        }

        if (bodyRef.current) {
          gsap.fromTo(
            bodyRef.current,
            { y: 42, opacity: 0, scale: 0.975 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.75,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: bodyRef.current,
                start: "top 86%",
                toggleActions: "play none none none",
              },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const eyebrow = chapter ?? (id ? `/${id}` : undefined);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={cn("relative py-20 md:py-28", className)}
      {...props}
    >
      {/* Scroll-scrubbed horizon seam marking each chapter transition */}
      <div
        ref={seamRef}
        aria-hidden
        className="pointer-events-none mx-auto mb-12 h-px w-full max-w-(--spacing-container) bg-gradient-to-r from-transparent via-brand-400/45 to-transparent"
      />

      {(title || subtitle) && (
        <div
          ref={headerRef}
          className="relative mx-auto mb-12 w-full max-w-(--spacing-container) px-4 sm:px-6 lg:px-8"
        >
          {sectionNumber && (
            <span
              ref={watermarkRef}
              aria-hidden
              className="pointer-events-none absolute -top-8 left-4 select-none font-serif text-[5.5rem] leading-none font-medium text-foreground/[0.05] sm:left-6 sm:text-[7.5rem] lg:left-8"
            >
              {sectionNumber}
            </span>
          )}

          <div className="relative flex flex-col gap-4 pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              {eyebrow && (
                <p ref={eyebrowRef} className="mono-label mb-2.5 flex items-center gap-2.5">
                  <span className="inline-block size-1.5 rounded-full bg-signal" />
                  {eyebrow}
                </p>
              )}
              {title && (
                <h2
                  ref={titleRef}
                  className="font-serif text-3xl font-medium tracking-tight text-foreground md:text-[2.5rem]"
                >
                  {title}
                </h2>
              )}
            </div>
            {subtitle && (
              <p
                ref={subtitleRef}
                className="max-w-md text-sm leading-6 text-muted-foreground md:text-right"
              >
                {subtitle}
              </p>
            )}
          </div>
          <div
            ref={dividerRef}
            className="h-px w-full bg-gradient-to-r from-brand-500/60 via-border to-transparent"
          />
        </div>
      )}
      <div ref={bodyRef}>{children}</div>
    </section>
  );
}
