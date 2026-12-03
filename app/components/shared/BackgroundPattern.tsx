'use client';

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { StarfieldCanvas } from "./StarfieldCanvas";

export function BackgroundPattern() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 45,
    damping: 22,
    mass: 0.5,
  });

  const topAuroraY = useTransform(smoothProgress, [0, 1], [0, -56]);
  const violetGlowY = useTransform(smoothProgress, [0, 1], [0, 48]);
  const cornerGlowY = useTransform(smoothProgress, [0, 1], [0, -36]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#050816]"
    >
      {/* Cielo nocturno profundo entre #050816, #0B1120 y #111827 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_95%_65%_at_50%_-10%,rgba(17,24,39,0.88),rgba(11,17,32,0.78)_48%,rgba(5,8,22,1)_88%)]" />

      {/* Campo estelar ligero en Canvas con profundidad y parpadeo suave */}
      <StarfieldCanvas />

      {/* Aurora superior tipo nebulosa suave reactiva al scroll */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: topAuroraY }}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                opacity: [0.07, 0.12, 0.07],
                scale: [1, 1.04, 1],
              }
        }
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-44 left-1/2 h-[34rem] w-[min(96vw,78rem)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.9)_0%,rgba(6,182,212,0.5)_42%,transparent_75%)] opacity-9 blur-3xl will-change-transform"
      />

      {/* Resplandor violeta suave detrás del Hero */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: violetGlowY }}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 26, -16, 0],
                opacity: [0.06, 0.11, 0.07, 0.06],
              }
        }
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[6%] left-[18%] h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.85),transparent_70%)] opacity-9 blur-3xl will-change-transform"
      />

      {/* Esquina superior izquierda azul eléctrico tenue */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, -18, 12, 0],
                y: [0, 22, -10, 0],
                opacity: [0.05, 0.1, 0.06, 0.05],
              }
        }
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-24 -left-28 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.8),transparent_70%)] opacity-7 blur-3xl will-change-transform"
      />

      {/* Esquina inferior derecha cian / azul tenue */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: cornerGlowY }}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, -24, 14, 0],
                opacity: [0.05, 0.1, 0.05],
              }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-24 -bottom-24 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.75)_0%,rgba(59,130,246,0.4)_45%,transparent_72%)] opacity-8 blur-3xl will-change-transform"
      />

      {/* Línea superior hairline */}
      <div className="absolute top-0 left-1/2 h-px w-[min(92vw,72rem)] -translate-x-1/2 bg-linear-to-r from-transparent via-blue-400/25 to-transparent" />
    </div>
  );
}
