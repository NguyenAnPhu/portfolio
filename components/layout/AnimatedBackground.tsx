"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const SECTION_SCENES: Array<{ id: string; bg: string; glowOpacity: number }> = [
  { id: "about", bg: "#0D1412", glowOpacity: 1 },
  { id: "experience", bg: "#101916", glowOpacity: 0.85 },
  { id: "projects", bg: "#131C19", glowOpacity: 0.95 },
  { id: "skills", bg: "#0E1714", glowOpacity: 0.8 },
  { id: "education", bg: "#111B18", glowOpacity: 0.88 },
  { id: "certificates", bg: "#141A16", glowOpacity: 0.9 },
  { id: "contact", bg: "#0A100E", glowOpacity: 1 },
];

export const AnimatedBackground = () => {
  const canvasRef = useRef<HTMLDivElement>(null);
  const farOrbRef = useRef<HTMLDivElement>(null);
  const prismRef = useRef<HTMLDivElement>(null);
  const dotMatrixRef = useRef<HTMLDivElement>(null);
  const pointerLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const farOrb = farOrbRef.current;
    const prism = prismRef.current;
    const dotMatrix = dotMatrixRef.current;
    const pointerLayer = pointerLayerRef.current;
    if (!canvas || !farOrb || !prism || !dotMatrix || !pointerLayer) return;

    const mm = gsap.matchMedia();
    let removePointerListener: (() => void) | undefined;

    mm.add(
      {
        reduceMotion: "(prefers-reduced-motion: reduce)",
        noMotion: "(prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const reduceMotion = context.conditions?.reduceMotion;

        SECTION_SCENES.forEach((scene) => {
          const el = document.getElementById(scene.id);
          if (!el) return;

          const applyScene = () => {
            if (reduceMotion) {
              gsap.set(canvas, { backgroundColor: scene.bg });
              gsap.set(farOrb, { opacity: scene.glowOpacity });
              return;
            }
            gsap.to(canvas, {
              backgroundColor: scene.bg,
              duration: 0.75,
              ease: "power2.out",
              overwrite: "auto",
            });
            gsap.to(farOrb, {
              opacity: scene.glowOpacity,
              duration: 0.75,
              ease: "power2.out",
              overwrite: "auto",
            });
          };

          ScrollTrigger.create({
            trigger: el,
            start: "top 55%",
            end: "bottom 55%",
            onEnter: applyScene,
            onEnterBack: applyScene,
          });
        });

        if (!reduceMotion) {
          // Far hologram ribbon scroll parallax + gentle rotation
          gsap.to(farOrb, {
            yPercent: -22,
            rotation: 14,
            ease: "none",
            scrollTrigger: {
              trigger: document.documentElement,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.65,
            },
          });

          // Mid-depth iridescent prism sweep across scroll
          gsap.fromTo(
            prism,
            { xPercent: -10, yPercent: 6 },
            {
              xPercent: 10,
              yPercent: -18,
              ease: "none",
              scrollTrigger: {
                trigger: document.documentElement,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.5,
              },
            }
          );

          // Near holographic micro-dot matrix slower parallax
          gsap.to(dotMatrix, {
            yPercent: -9,
            ease: "none",
            scrollTrigger: {
              trigger: document.documentElement,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.4,
            },
          });

          // Organic breathing glow
          gsap.to(farOrb, {
            scale: 1.06,
            duration: 7,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });

          // Interactive pointer depth parallax on desktop
          if (window.matchMedia("(pointer: fine)").matches) {
            const xOrbTo = gsap.quickTo(pointerLayer, "x", {
              duration: 0.7,
              ease: "power2.out",
            });
            const yOrbTo = gsap.quickTo(pointerLayer, "y", {
              duration: 0.7,
              ease: "power2.out",
            });
            const xDotTo = gsap.quickTo(dotMatrix, "x", {
              duration: 0.9,
              ease: "power2.out",
            });

            const onPointerMove = (e: PointerEvent) => {
              const nx = e.clientX / window.innerWidth - 0.5;
              const ny = e.clientY / window.innerHeight - 0.5;
              xOrbTo(nx * -28);
              yOrbTo(ny * -22);
              xDotTo(nx * 10);
            };

            window.addEventListener("pointermove", onPointerMove, { passive: true });
            removePointerListener = () =>
              window.removeEventListener("pointermove", onPointerMove);
          }
        }
      }
    );

    return () => {
      removePointerListener?.();
      mm.revert();
    };
  }, []);

  return (
    <div
      ref={canvasRef}
      aria-hidden
      suppressHydrationWarning
      className="pointer-events-none fixed inset-0 z-0 h-full w-full overflow-hidden bg-[#0D1412]"
    >
      {/* Interactive pointer-parallax wrapper */}
      <div ref={pointerLayerRef} className="absolute -inset-16 will-change-transform">
        {/* Layer 1: Holographic Jade & Champagne-Gold Iridescent Aurora */}
        <div
          ref={farOrbRef}
          className="absolute inset-0 will-change-transform"
          style={{
            background:
              "radial-gradient(48rem 32rem at 18% 22%, rgba(51, 179, 155, 0.16) 0%, transparent 65%), radial-gradient(42rem 28rem at 82% 38%, rgba(223, 171, 84, 0.12) 0%, transparent 62%), radial-gradient(50rem 30rem at 52% 86%, rgba(123, 220, 201, 0.10) 0%, transparent 66%)",
          }}
        />

        {/* Layer 2: Holographic diagonal prism refraction */}
        <div
          ref={prismRef}
          className="absolute -inset-24 opacity-80 will-change-transform"
          style={{
            background:
              "linear-gradient(122deg, transparent 30%, rgba(51, 179, 155, 0.08) 46%, rgba(223, 171, 84, 0.07) 53%, rgba(123, 220, 201, 0.05) 60%, transparent 74%)",
          }}
        />
      </div>

      {/* Layer 3: Subtle holographic micro-dot depth plane */}
      <div
        ref={dotMatrixRef}
        className="absolute -inset-x-10 -top-10 -bottom-32 will-change-transform"
        style={{
          backgroundImage:
            "radial-gradient(rgba(123, 220, 201, 0.14) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 45%, black 20%, transparent 82%)",
        }}
      />
    </div>
  );
};
