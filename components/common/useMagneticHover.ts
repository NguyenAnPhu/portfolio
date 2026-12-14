"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { type PointerEvent,useCallback, useRef } from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

export function useMagneticHover<T extends HTMLElement>() {
  const elementRef = useRef<T>(null);
  const pointerMoveHandler = useRef<(event: PointerEvent<T>) => void>(() => {});
  const pointerLeaveHandler = useRef<() => void>(() => {});

  useGSAP(
    (_, contextSafe) => {
      const element = elementRef.current;

      if (!element || !contextSafe) return;

      const moveX = gsap.quickTo(element, "x", { duration: 0.32, ease: "power3.out" });
      const moveY = gsap.quickTo(element, "y", { duration: 0.32, ease: "power3.out" });
      const rotate = gsap.quickTo(element, "rotation", { duration: 0.32, ease: "power3.out" });
      const scaleX = gsap.quickTo(element, "scaleX", { duration: 0.28, ease: "back.out(1.6)" });
      const scaleY = gsap.quickTo(element, "scaleY", { duration: 0.28, ease: "back.out(1.6)" });

      pointerMoveHandler.current = contextSafe((event: PointerEvent<T>) => {
        if (
          event.pointerType === "touch" ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          return;
        }

        const bounds = element.getBoundingClientRect();

        if (!bounds.width || !bounds.height) return;

        const x = (event.clientX - bounds.left - bounds.width / 2) / (bounds.width / 2);
        const y = (event.clientY - bounds.top - bounds.height / 2) / (bounds.height / 2);

        element.style.setProperty(
          "--magnetic-pointer-x",
          `${((event.clientX - bounds.left) / bounds.width) * 100}%`,
        );
        element.style.setProperty(
          "--magnetic-pointer-y",
          `${((event.clientY - bounds.top) / bounds.height) * 100}%`,
        );

        moveX(gsap.utils.clamp(-7, 7, x * 7));
        moveY(gsap.utils.clamp(-5, 5, y * 5));
        rotate(gsap.utils.clamp(-2, 2, x * 1.8));
        scaleX(1.035);
        scaleY(1.035);
      });

      pointerLeaveHandler.current = contextSafe(() => {
        element.style.removeProperty("--magnetic-pointer-x");
        element.style.removeProperty("--magnetic-pointer-y");

        gsap.to(element, {
          x: 0,
          y: 0,
          rotation: 0,
          scaleX: 1,
          scaleY: 1,
          duration: 0.55,
          ease: "elastic.out(1, 0.45)",
          overwrite: "auto",
        });
      });

      return () => {
        pointerMoveHandler.current = () => {};
        pointerLeaveHandler.current = () => {};
      };
    },
    { scope: elementRef },
  );

  const onPointerMove = useCallback(
    (event: PointerEvent<T>) => pointerMoveHandler.current(event),
    [],
  );
  const onPointerLeave = useCallback(() => pointerLeaveHandler.current(), []);

  return [elementRef, onPointerMove, onPointerLeave] as const;
}
