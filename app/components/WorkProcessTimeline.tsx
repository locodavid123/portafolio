'use client';

import { motion } from "framer-motion";
import { useState } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  icon: "discovery" | "architecture" | "development" | "deploy" | "optimize";
}

const STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Descubrimiento",
    summary:
      "Comprensión del problema, objetivos de negocio, usuarios clave y alcance real del producto.",
    icon: "discovery",
  },
  {
    number: "02",
    title: "Diseño técnico",
    summary:
      "Definición de arquitectura modular, modelado de datos, contratos de API y flujos de interfaz.",
    icon: "architecture",
  },
  {
    number: "03",
    title: "Desarrollo",
    summary:
      "Implementación iterativa con código limpio, tipado estricto, validación robusta y pruebas.",
    icon: "development",
  },
  {
    number: "04",
    title: "Despliegue",
    summary:
      "Publicación segura con contenedores o edge hosting, variables protegidas y monitoreo inicial.",
    icon: "deploy",
  },
  {
    number: "05",
    title: "Optimización continua",
    summary:
      "Medición de rendimiento, refinamiento de experiencia de usuario y evolución ordenada.",
    icon: "optimize",
  },
];

function StepIcon({ icon }: { icon: ProcessStep["icon"] }) {
  const cls = "h-4.5 w-4.5";
  switch (icon) {
    case "discovery":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15z" />
        </svg>
      );
    case "architecture":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l8 4.5-8 4.5-8-4.5L12 3zM4 12l8 4.5 8-4.5M4 16.5l8 4.5 8-4.5" />
        </svg>
      );
    case "development":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      );
    case "deploy":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 16V4m0 0l-4 4m4-4l4 4M4 17v1a2 2 0 002 2h12a2 2 0 002-2v-1" />
        </svg>
      );
    case "optimize":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h4l3-7 4 14 3-7h4" />
        </svg>
      );
  }
}

export default function WorkProcessTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section aria-labelledby="work-process-heading" className="scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
      >
        <div>
          <span className="font-mono text-[11px] font-medium tracking-widest text-cyan-400/90 uppercase">
            Metodología
          </span>
          <h2
            id="work-process-heading"
            className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-[2.5rem]"
          >
            Mi proceso de trabajo
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-slate-400">
          Flujo estructurado de ingeniería para llevar cada producto desde la
          definición inicial hasta una operación confiable.
        </p>
      </motion.div>

      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[3.35rem] right-10 left-10 hidden h-px bg-linear-to-r from-blue-500/10 via-cyan-400/35 to-violet-500/10 lg:block"
        />

        <ol className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((step, index) => {
            const isActive = activeIndex === index;

            return (
              <motion.li
                key={step.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.07,
                  ease: EASE,
                }}
                whileHover={{ y: -3 }}
                onMouseEnter={() => setActiveIndex(index)}
                className="relative"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`bento-card flex h-full w-full flex-col justify-between p-6 text-left transition-all duration-300 ${
                    isActive
                      ? "border-blue-400/40 bg-[#111827]/95 shadow-[inset_0_1px_0_rgba(191,219,254,0.18),0_20px_48px_-24px_rgba(59,130,246,0.32)]"
                      : "hover:border-slate-700"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-2xl border transition-all duration-300 ${
                          isActive
                            ? "border-blue-400/50 bg-linear-to-br from-blue-500 to-violet-500 text-white shadow-[0_0_24px_-6px_rgba(59,130,246,0.65)]"
                            : "border-slate-800 bg-[#050816] text-slate-300"
                        }`}
                      >
                        <StepIcon icon={step.icon} />
                      </span>
                      <span className="font-mono text-xs font-medium tracking-widest text-slate-500">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="mt-6 text-base font-semibold tracking-tight text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-[13px]">
                      {step.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 pt-3">
                    <span
                      className={`h-1 rounded-full transition-all duration-300 ${
                        isActive
                          ? "w-8 bg-linear-to-r from-blue-400 via-cyan-400 to-violet-400"
                          : "w-3 bg-slate-700"
                      }`}
                    />
                  </div>
                </button>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
