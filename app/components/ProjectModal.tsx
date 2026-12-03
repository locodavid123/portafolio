'use client';

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";
import type { ProjectItem } from "@/app/data";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050816]/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            key={project.id}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="bento-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-blue-400/25 shadow-[0_32px_90px_-20px_rgba(2,6,23,0.96)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Cerrar detalle del proyecto"
              className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#050816]/75 text-slate-200 backdrop-blur-md transition-colors duration-200 hover:border-blue-400/45 hover:text-white focus:ring-2 focus:ring-blue-400/50 focus:outline-none"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.8}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="relative h-56 w-full overflow-hidden bg-[#050816] sm:h-64">
              <Image
                src={project.imageSrc}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#0B1120] via-[#0B1120]/45 to-transparent" />
              <div className="absolute bottom-5 left-7 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-cyan-400/30 bg-[#050816]/75 px-3 py-1 text-xs font-medium text-cyan-200 backdrop-blur-md">
                  {project.category}
                </span>
                <span className="rounded-full border border-white/10 bg-[#050816]/65 px-3 py-1 text-xs text-slate-300 backdrop-blur-md">
                  {project.status}
                </span>
              </div>
            </div>

            <div className="space-y-7 p-7 sm:p-9">
              <div>
                <h3
                  id="project-modal-title"
                  className="text-2xl font-semibold tracking-tight text-white sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {project.description}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-[11px] font-medium tracking-widest text-cyan-400/90 uppercase">
                  Puntos clave
                </h4>
                <ul className="mt-3.5 space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-slate-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-[11px] font-medium tracking-widest text-cyan-400/90 uppercase">
                  Tecnologías
                </h4>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-slate-800 bg-[#050816]/75 px-3 py-1 text-xs font-medium text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-800/80 pt-6">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 transition-colors duration-200 hover:border-slate-500 hover:text-white"
                >
                  Cerrar
                </button>
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-5 py-2 text-xs font-medium text-cyan-200 transition-all duration-200 hover:bg-cyan-500/20"
                  >
                    <span>Ver demo</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-premium-gradient inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold"
                  >
                    <span>Ver en GitHub</span>
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
