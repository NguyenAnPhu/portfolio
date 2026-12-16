"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "interactive" | "view" | "text";

export function CustomCursor() {
  const [mode, setMode] = useState<CursorMode>("default");
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(false);
  const lastModeRef = useRef<CursorMode>("default");

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reduceMotion || !dotRef.current || !ringRef.current) {
      return;
    }

    document.documentElement.classList.add("has-custom-cursor");

    const dot = dotRef.current;
    const ring = ringRef.current;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });

    const xDot = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3.out" });
    const xRing = gsap.quickTo(ring, "x", { duration: 0.28, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.28, ease: "power3.out" });

    const resolveMode = (target: EventTarget | null): CursorMode => {
      if (!(target instanceof Element)) return "default";
      if (target.closest("input, textarea, [contenteditable='true']")) {
        return "text";
      }
      if (
        target.closest("a, button, [role='button'], [role='tab'], summary, label[for]")
      ) {
        return "interactive";
      }
      if (target.closest("[data-cursor='view']")) {
        return "view";
      }
      if (target.closest(".cursor-pointer")) {
        return "interactive";
      }
      return "default";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse") return;

      if (!visibleRef.current) {
        visibleRef.current = true;
        gsap.set([dot, ring], { x: e.clientX, y: e.clientY });
        gsap.to([dot, ring], { opacity: 1, duration: 0.2 });
      }

      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);

      const nextMode = resolveMode(e.target);
      if (nextMode !== lastModeRef.current) {
        lastModeRef.current = nextMode;
        setMode(nextMode);
      }
    };

    const onPointerDown = () => {
      gsap.to(ring, { scale: 0.85, duration: 0.12, ease: "power2.out" });
      gsap.to(dot, { scale: 1.4, duration: 0.12, ease: "power2.out" });
    };

    const onPointerUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.22, ease: "power2.out" });
      gsap.to(dot, { scale: 1, duration: 0.22, ease: "power2.out" });
    };

    const onMouseLeave = () => {
      visibleRef.current = false;
      gsap.to([dot, ring], { opacity: 0, duration: 0.2 });
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <>
      {/* Trailing editorial ring / context pill */}
      <div
        ref={ringRef}
        aria-hidden
        className={`pointer-events-none fixed top-0 left-0 z-[9998] flex items-center justify-center rounded-full opacity-0 transition-[width,height,border-color,background-color] duration-200 ease-out will-change-transform ${
          mode === "view"
            ? "h-7 w-16 border border-brand-400/80 bg-[#0D1412]/90 shadow-[0_0_20px_rgba(51,179,155,0.28)] backdrop-blur-sm"
            : mode === "interactive"
              ? "h-12 w-12 border border-brand-400/80 bg-brand-500/12"
              : mode === "text"
                ? "h-6 w-0.5 rounded-sm border border-brand-400 bg-brand-400"
                : "h-9 w-9 border border-signal/70 bg-transparent"
        }`}
      >
        {mode === "view" && (
          <span className="font-mono text-[0.625rem] font-semibold tracking-[0.16em] text-foreground uppercase">
            View
          </span>
        )}
      </div>

      {/* Instant core precision dot */}
      <div
        ref={dotRef}
        aria-hidden
        className={`pointer-events-none fixed top-0 left-0 z-[9999] rounded-full bg-brand-400 opacity-0 shadow-[0_0_12px_rgba(75,197,174,0.85)] transition-[width,height] duration-150 will-change-transform ${
          mode === "view" || mode === "text"
            ? "h-0 w-0"
            : mode === "interactive"
              ? "h-1.5 w-1.5"
              : "h-2 w-2"
        }`}
      />
    </>
  );
}
