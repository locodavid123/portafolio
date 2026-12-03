'use client';

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  depth: number;
  color: string;
  hasHalo: boolean;
}

const STAR_COLORS = [
  "248, 250, 252", // Blanco estelar frío
  "224, 242, 254", // Azul hielo muy tenue
  "186, 230, 253", // Cian pálido
  "221, 214, 254", // Violeta suave
];

function createStars(width: number, height: number): Star[] {
  const area = width * height;
  const count = Math.min(135, Math.max(55, Math.round(area / 14500)));
  const stars: Star[] = [];

  for (let i = 0; i < count; i++) {
    const tier = Math.random();
    const depth = tier < 0.55 ? 0.3 : tier < 0.88 ? 0.65 : 1.0;
    const radius =
      depth === 0.3
        ? 0.55 + Math.random() * 0.4
        : depth === 0.65
          ? 0.85 + Math.random() * 0.5
          : 1.2 + Math.random() * 0.65;

    const baseAlpha =
      depth === 0.3
        ? 0.16 + Math.random() * 0.18
        : depth === 0.65
          ? 0.28 + Math.random() * 0.22
          : 0.45 + Math.random() * 0.28;

    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius,
      baseAlpha,
      twinkleSpeed: 0.35 + Math.random() * 0.65,
      twinklePhase: Math.random() * Math.PI * 2,
      depth,
      color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
      hasHalo: depth === 1.0 && Math.random() > 0.45,
    });
  }

  return stars;
}

export function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let stars = createStars(width, height);
    let animationId = 0;
    let scrollY = window.scrollY;

    const syncSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = createStars(width, height);
    };

    const drawFrame = (timeSeconds: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        const parallaxOffset = (scrollY * 0.045 * star.depth) % height;
        const drawY = (star.y - parallaxOffset + height) % height;

        const twinkle = prefersReducedMotion
          ? 1
          : 0.72 + 0.28 * Math.sin(timeSeconds * star.twinkleSpeed + star.twinklePhase);
        const alpha = Math.min(0.85, star.baseAlpha * twinkle);

        if (star.hasHalo) {
          const haloRadius = star.radius * 3.4;
          const gradient = ctx.createRadialGradient(
            star.x,
            drawY,
            0,
            star.x,
            drawY,
            haloRadius
          );
          gradient.addColorStop(0, `rgba(${star.color}, ${alpha * 0.42})`);
          gradient.addColorStop(1, `rgba(${star.color}, 0)`);
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(star.x, drawY, haloRadius, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${star.color}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(star.x, drawY, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    syncSize();

    const handleScroll = () => {
      scrollY = window.scrollY;
      if (prefersReducedMotion) {
        drawFrame(0);
      }
    };

    const handleResize = () => {
      syncSize();
      if (prefersReducedMotion) {
        drawFrame(0);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    if (prefersReducedMotion) {
      drawFrame(0);
      return () => {
        window.removeEventListener("scroll", handleScroll);
        window.removeEventListener("resize", handleResize);
      };
    }

    const startTime = performance.now();

    const render = (now: number) => {
      if (!document.hidden) {
        const elapsed = (now - startTime) / 1000;
        drawFrame(elapsed);
      }
      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  );
}
