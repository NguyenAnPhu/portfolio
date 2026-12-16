"use client";

import { useGSAP } from "@gsap/react";
import EmailIcon from "@mui/icons-material/Email";
import GitHubIcon from "@mui/icons-material/GitHub";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

import { siteConfig } from "@/config/site";

import { Container } from "./Container";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function EpilogueSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".epilogue-reveal", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 84%",
            toggleActions: "play none none none",
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="relative z-10 mt-8 border-t border-border/80 py-20 text-foreground lg:py-24"
    >
      <Container className="relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="epilogue-reveal mono-label inline-flex items-center gap-2 text-brand-400">
            <span className="inline-block size-1.5 rounded-full bg-signal" />
            Get in Touch
          </p>
          <h2 className="epilogue-reveal mt-4 font-serif text-3xl leading-tight font-medium tracking-tight sm:text-4xl lg:text-5xl">
            Let’s build something great together.
          </h2>
          <p className="epilogue-reveal mx-auto mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
            Whether you need someone to bridge product thinking and full-stack execution—or just want to connect—I’m always open to a conversation.
          </p>

          <div className="epilogue-reveal mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={siteConfig.links.email}
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-brand-700"
            >
              <EmailIcon sx={{ fontSize: 18 }} />
              <span>Start a Conversation</span>
            </a>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors duration-200 hover:border-brand-400 hover:text-brand-400"
            >
              <GitHubIcon sx={{ fontSize: 18 }} />
              <span>Explore GitHub</span>
            </a>
          </div>

          <p className="epilogue-reveal mt-14 border-t border-border/80 pt-6 font-mono text-xs text-muted-foreground">
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
        </div>
      </Container>
    </footer>
  );
}
