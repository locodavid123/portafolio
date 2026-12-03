'use client';

import { useReducedMotion } from "framer-motion";
import { useEffect } from "react";

export function BentoSpotlight() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    let frameId = 0;
    let activeCard: HTMLElement | null = null;
    let clientX = 0;
    let clientY = 0;

    const updateSpotlight = () => {
      frameId = 0;
      if (!activeCard) return;
      const rect = activeCard.getBoundingClientRect();
      activeCard.style.setProperty("--spot-x", `${clientX - rect.left}px`);
      activeCard.style.setProperty("--spot-y", `${clientY - rect.top}px`);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = e.target as HTMLElement | null;
      const card = target?.closest<HTMLElement>(".bento-card") ?? null;

      if (!card) {
        activeCard = null;
        return;
      }

      activeCard = card;
      clientX = e.clientX;
      clientY = e.clientY;

      if (!frameId) {
        frameId = window.requestAnimationFrame(updateSpotlight);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [prefersReducedMotion]);

  return null;
}
