'use client';

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const PARTICLES = [
  { left: "12%", top: "18%", size: 2, opacity: 0.14, duration: 16 },
  { left: "24%", top: "68%", size: 1.5, opacity: 0.1, duration: 20 },
  { left: "38%", top: "28%", size: 2, opacity: 0.12, duration: 18 },
  { left: "52%", top: "14%", size: 1.5, opacity: 0.13, duration: 22 },
  { left: "66%", top: "54%", size: 2, opacity: 0.09, duration: 19 },
  { left: "78%", top: "24%", size: 1.5, opacity: 0.14, duration: 21 },
  { left: "86%", top: "74%", size: 2, opacity: 0.11, duration: 17 },
  { left: "18%", top: "84%", size: 1.5, opacity: 0.08, duration: 23 },
  { left: "58%", top: "82%", size: 2, opacity: 0.1, duration: 20 },
  { left: "92%", top: "42%", size: 1.5, opacity: 0.12, duration: 24 },
];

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
      {/* Degradado base profundo entre #050816, #0B1120 y #111827 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_-10%,rgba(17,24,39,0.9),rgba(11,17,32,0.75)_45%,rgba(5,8,22,1)_85%)]" />

      {/* Aurora superior suave que reacciona al scroll */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: topAuroraY }}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                opacity: [0.08, 0.13, 0.08],
                scale: [1, 1.04, 1],
              }
        }
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-44 left-1/2 h-[34rem] w-[min(96vw,78rem)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.95)_0%,rgba(6,182,212,0.55)_42%,transparent_75%)] opacity-10 blur-3xl will-change-transform"
      />

      {/* Blob 1: Resplandor violeta suave detrás del Hero */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: violetGlowY }}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 26, -16, 0],
                opacity: [0.07, 0.12, 0.08, 0.07],
              }
        }
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[6%] left-[18%] h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.85),transparent_70%)] opacity-10 blur-3xl will-change-transform"
      />

      {/* Blob 2: Esquina superior izquierda azul eléctrico tenue */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, -18, 12, 0],
                y: [0, 22, -10, 0],
                opacity: [0.06, 0.11, 0.07, 0.06],
              }
        }
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-24 -left-28 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.85),transparent_70%)] opacity-8 blur-3xl will-change-transform"
      />

      {/* Blob 3: Esquina inferior derecha cian / azul tenue */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: cornerGlowY }}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, -24, 14, 0],
                opacity: [0.06, 0.11, 0.06],
              }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-24 -bottom-24 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.8)_0%,rgba(59,130,246,0.45)_45%,transparent_72%)] opacity-9 blur-3xl will-change-transform"
      />

      {/* Partículas muy discretas */}
      {PARTICLES.map((particle, idx) => (
        <motion.span
          key={idx}
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            opacity: particle.opacity,
          }}
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [0, -14, 0],
                  opacity: [
                    particle.opacity * 0.7,
                    particle.opacity,
                    particle.opacity * 0.7,
                  ],
                }
          }
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute rounded-full bg-sky-200"
        />
      ))}

      {/* Línea superior hairline con acento azul-cian-violeta tenue */}
      <div className="absolute top-0 left-1/2 h-px w-[min(92vw,72rem)] -translate-x-1/2 bg-linear-to-r from-transparent via-blue-400/25 to-transparent" />

      {/* Rejilla de puntos difuminada */}
      <div className="absolute inset-0 bg-[url('/dot-pattern.svg')] opacity-25 mask-[radial-gradient(88%_72%_at_50%_15%,white,transparent)]" />
    </div>
  );
}
