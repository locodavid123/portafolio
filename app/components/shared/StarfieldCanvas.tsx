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
  vx: number;
  vy: number;
  color: string;
  hasHalo: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  age: number;
  duration: number;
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
        ? 0.9 + Math.random() * 0.55
        : depth === 0.65
          ? 1.35 + Math.random() * 0.65
          : 1.9 + Math.random() * 0.85;

    const baseAlpha =
      depth === 0.3
        ? 0.22 + Math.random() * 0.18
        : depth === 0.65
          ? 0.35 + Math.random() * 0.23
          : 0.52 + Math.random() * 0.3;

    const driftSpeed = 2.2 + depth * 4.2;

    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius,
      baseAlpha,
      twinkleSpeed: 0.35 + Math.random() * 0.65,
      twinklePhase: Math.random() * Math.PI * 2,
      depth,
      vx: driftSpeed * 0.65,
      vy: -driftSpeed * 0.45,
      color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
      hasHalo: depth === 1.0 && Math.random() > 0.45,
    });
  }

  return stars;
}

function createShootingStar(width: number, height: number): ShootingStar {
  const startFromLeft = Math.random() > 0.35;
  const x = startFromLeft
    ? width * (0.1 + Math.random() * 0.45)
    : width * (0.55 + Math.random() * 0.35);
  const y = height * (0.04 + Math.random() * 0.28);
  const angle = startFromLeft
    ? (22 + Math.random() * 14) * (Math.PI / 180)
    : (144 + Math.random() * 14) * (Math.PI / 180);
  const speed = 520 + Math.random() * 220;

  return {
    x,
    y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    length: 95 + Math.random() * 55,
    age: 0,
    duration: 0.85 + Math.random() * 0.35,
  };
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
    let pointer: { x: number; y: number; active: boolean } = {
      x: 0,
      y: 0,
      active: false,
    };

    const isHoverDevice = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let shootingStar: ShootingStar | null = null;
    let nextShootingDelay = 3.5 + Math.random() * 3.5;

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

    const drawFrame = (timeSeconds: number, dt: number) => {
      ctx.clearRect(0, 0, width, height);

      const nearCursor: Array<{ x: number; y: number; dist: number }> = [];

      for (const star of stars) {
        if (!prefersReducedMotion && dt > 0) {
          star.x = (star.x + star.vx * dt + width) % width;
          star.y = (star.y + star.vy * dt + height) % height;
        }

        const parallaxOffset = (scrollY * 0.045 * star.depth) % height;
        const drawY = (star.y - parallaxOffset + height) % height;

        const twinkle = prefersReducedMotion
          ? 1
          : 0.72 + 0.28 * Math.sin(timeSeconds * star.twinkleSpeed + star.twinklePhase);

        let pointerBoost = 0;
        if (pointer.active && isHoverDevice && !prefersReducedMotion) {
          const dx = star.x - pointer.x;
          const dy = drawY - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            pointerBoost = (1 - dist / 135) * 0.28;
            if (star.depth >= 0.65 && nearCursor.length < 7) {
              nearCursor.push({ x: star.x, y: drawY, dist });
            }
          }
        }

        const alpha = Math.min(0.9, star.baseAlpha * twinkle + pointerBoost);

        if (star.hasHalo || pointerBoost > 0.1) {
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

      // Micro-constelaciones muy tenues alrededor del cursor en escritorio
      if (nearCursor.length >= 2 && !prefersReducedMotion) {
        for (let i = 0; i < nearCursor.length; i++) {
          for (let j = i + 1; j < nearCursor.length; j++) {
            const a = nearCursor[i];
            const b = nearCursor[j];
            const pairDist = Math.hypot(a.x - b.x, a.y - b.y);
            if (pairDist < 105) {
              const lineAlpha = (1 - pairDist / 105) * 0.14;
              ctx.strokeStyle = `rgba(147, 197, 253, ${lineAlpha})`;
              ctx.lineWidth = 0.7;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }

      // Estrellas fugaces esporádicas (1 cada 8–14 segundos)
      if (!prefersReducedMotion && dt > 0) {
        if (!shootingStar) {
          nextShootingDelay -= dt;
          if (nextShootingDelay <= 0) {
            shootingStar = createShootingStar(width, height);
            nextShootingDelay = 8 + Math.random() * 6;
          }
        } else {
          shootingStar.age += dt;
          shootingStar.x += shootingStar.vx * dt;
          shootingStar.y += shootingStar.vy * dt;

          const progress = shootingStar.age / shootingStar.duration;
          if (progress >= 1) {
            shootingStar = null;
          } else {
            const envelope = Math.sin(progress * Math.PI);
            const speed = Math.hypot(shootingStar.vx, shootingStar.vy);
            const dirX = shootingStar.vx / speed;
            const dirY = shootingStar.vy / speed;
            const tailX = shootingStar.x - dirX * shootingStar.length;
            const tailY = shootingStar.y - dirY * shootingStar.length;

            const trail = ctx.createLinearGradient(
              tailX,
              tailY,
              shootingStar.x,
              shootingStar.y
            );
            trail.addColorStop(0, "rgba(186, 230, 253, 0)");
            trail.addColorStop(0.7, `rgba(186, 230, 253, ${0.35 * envelope})`);
            trail.addColorStop(1, `rgba(248, 250, 252, ${0.85 * envelope})`);

            ctx.strokeStyle = trail;
            ctx.lineWidth = 1.2;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(tailX, tailY);
            ctx.lineTo(shootingStar.x, shootingStar.y);
            ctx.stroke();

            ctx.fillStyle = `rgba(248, 250, 252, ${0.9 * envelope})`;
            ctx.beginPath();
            ctx.arc(shootingStar.x, shootingStar.y, 1.4, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    };

    syncSize();

    const handleScroll = () => {
      scrollY = window.scrollY;
      if (prefersReducedMotion) {
        drawFrame(0, 0);
      }
    };

    const handleResize = () => {
      syncSize();
      if (prefersReducedMotion) {
        drawFrame(0, 0);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer = { x: e.clientX, y: e.clientY, active: true };
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    if (isHoverDevice) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      document.addEventListener("mouseleave", handlePointerLeave);
    }

    if (prefersReducedMotion) {
      drawFrame(0, 0);
      return () => {
        window.removeEventListener("scroll", handleScroll);
        window.removeEventListener("resize", handleResize);
        window.removeEventListener("pointermove", handlePointerMove);
        document.removeEventListener("mouseleave", handlePointerLeave);
      };
    }

    const startTime = performance.now();
    let lastTime = startTime;

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!document.hidden) {
        const elapsed = (now - startTime) / 1000;
        drawFrame(elapsed, dt);
      }
      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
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
