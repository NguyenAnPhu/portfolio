"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

import { certificates } from "@/data/certificates";

import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import { CertificateCard } from "./CertificateCard";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function CertificatesSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    const items = containerRef.current.querySelectorAll(".cert-card-item");

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        items,
        { opacity: 0, y: 32, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.12,
          duration: 0.75,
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
  }, { scope: containerRef });

  return (
    <Section
      id="certificates"
      chapter="05 · Certificates"
      title="Certificates"
      subtitle="Courses, exams, and credentials completed along the way."
      className="relative z-10 bg-transparent"
    >
      <Container>
        <div ref={containerRef} className="mx-auto max-w-5xl">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((certificate) => (
              <div key={certificate.id} className="scroll-scale-in cert-card-item">
                <CertificateCard certificate={certificate} />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
