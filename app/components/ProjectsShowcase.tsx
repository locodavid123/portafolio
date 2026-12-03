'use client';

import { motion } from "framer-motion";
import Image from "next/image";
import { useMemo, useState } from "react";
import type { ProjectItem } from "@/app/data";
import ProjectModal from "./ProjectModal";

interface ProjectsShowcaseProps {
  items: ProjectItem[];
  showSearch?: boolean;
  featuredLayout?: boolean;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const CATEGORIES = [
  "Todos",
  "Full Stack",
  "Móvil & IA",
  "Backend & Datos",
  "Frontend",
] as const;

function formatShortDate(isoDate?: string): string | null {
  if (!isoDate) return null;
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString("es-CO", {
    year: "numeric",
    month: "short",
  });
}

export default function ProjectsShowcase({
  items,
  showSearch = false,
  featuredLayout = false,
}: ProjectsShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");
  const [selectedTech, setSelectedTech] = useState<string>("Todas");
  const [query, setQuery] = useState("");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const technologies = useMemo(() => {
    const unique = new Set<string>();
    items.forEach((p) => p.technologies.forEach((t) => unique.add(t)));
    return ["Todas", ...Array.from(unique)];
  }, [items]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((project) => {
      const matchesCat =
        selectedCategory === "Todos" || project.category === selectedCategory;
      const matchesTech =
        selectedTech === "Todas" || project.technologies.includes(selectedTech);
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        (project.repoName?.toLowerCase().includes(q) ?? false) ||
        project.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesTech && matchesQuery;
    });
  }, [items, selectedCategory, selectedTech, query]);

  const isDefaultFilter =
    selectedCategory === "Todos" && selectedTech === "Todas" && !query.trim();

  return (
    <>
      <div className="mb-9 flex flex-col justify-between gap-4 rounded-[24px] border border-slate-800/80 bg-[#0B1120]/75 p-3 backdrop-blur-2xl lg:flex-row lg:items-center">
        <div
          className="flex flex-wrap gap-1"
          role="group"
          aria-label="Filtrar por categoría"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                  active
                    ? "bg-linear-to-r from-blue-500/20 via-cyan-500/15 to-violet-500/20 text-white ring-1 ring-blue-400/35"
                    : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-100"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {showSearch && (
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar repo o tecnología..."
              aria-label="Buscar proyecto o tecnología"
              className="w-full rounded-full border border-slate-800 bg-[#050816]/85 px-4 py-1.5 text-xs text-slate-100 placeholder-slate-500 outline-none transition-colors duration-200 focus:border-blue-400/50 sm:w-56"
            />
          )}

          <select
            value={selectedTech}
            onChange={(e) => setSelectedTech(e.target.value)}
            aria-label="Filtrar por tecnología"
            className="rounded-full border border-slate-800 bg-[#050816] px-3.5 py-1.5 text-xs text-slate-200 outline-none transition-colors duration-200 focus:border-blue-400/50"
          >
            {technologies.map((tech) => (
              <option key={tech} value={tech}>
                {tech === "Todas" ? "Tecnología: Todas" : tech}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="bento-card p-12 text-center">
          <p className="text-sm font-medium text-slate-300">
            No se encontraron proyectos con ese filtro.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("Todos");
              setSelectedTech("Todas");
              setQuery("");
            }}
            className="mt-4 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-medium text-blue-200 transition-colors duration-200 hover:bg-blue-500/20"
          >
            Restablecer filtros
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const updatedLabel = formatShortDate(project.updatedAt);
            const isSpotlight =
              featuredLayout &&
              isDefaultFilter &&
              index === 0 &&
              filteredProjects.length >= 3;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(index * 0.06, 0.24),
                  ease: EASE,
                }}
                whileHover={{ y: -4 }}
                className={`bento-card bento-card-interactive group relative flex flex-col overflow-hidden ${
                  isSpotlight ? "md:col-span-2 lg:grid lg:grid-cols-12" : ""
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-[#050816] ${
                    isSpotlight
                      ? "h-60 sm:h-72 lg:col-span-7 lg:h-full lg:min-h-[320px]"
                      : "h-48 w-full"
                  }`}
                >
                  <Image
                    src={project.imageSrc}
                    alt={project.title}
                    fill
                    sizes={
                      isSpotlight
                        ? "(max-width: 1024px) 100vw, 58vw"
                        : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    }
                    className="object-cover opacity-85 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045] group-hover:opacity-100"
                  />
                  <div
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      isSpotlight
                        ? "bg-linear-to-t from-[#0B1120] via-[#0B1120]/30 to-transparent lg:bg-linear-to-r lg:from-transparent lg:via-[#0B1120]/40 lg:to-[#0B1120]"
                        : "bg-linear-to-t from-[#0B1120] via-[#0B1120]/35 to-transparent"
                    }`}
                  />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="rounded-full border border-white/15 bg-[#050816]/70 px-3 py-1 text-[11px] font-medium text-slate-100 backdrop-blur-md">
                      {project.category}
                    </span>
                    {isSpotlight && (
                      <span className="rounded-full border border-violet-400/35 bg-violet-500/20 px-3 py-1 text-[11px] font-semibold text-violet-100 backdrop-blur-md">
                        Proyecto Principal
                      </span>
                    )}
                  </div>
                  {project.demoUrl && (
                    <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-[#050816]/75 px-2.5 py-1 text-[11px] font-medium text-cyan-200 backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Demo
                    </span>
                  )}
                </div>

                <div
                  className={`flex flex-1 flex-col justify-between p-7 ${
                    isSpotlight ? "lg:col-span-5 lg:p-9" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                      <span className="font-mono text-cyan-300/80">
                        {project.repoName ? `/${project.repoName}` : project.status}
                      </span>
                      {updatedLabel && <span>{updatedLabel}</span>}
                    </div>

                    <h3
                      className={`mt-2.5 font-semibold tracking-tight text-slate-100 transition-colors group-hover:text-white ${
                        isSpotlight ? "text-2xl sm:text-[1.65rem]" : "text-lg"
                      }`}
                    >
                      {project.title}
                    </h3>
                    <p
                      className={`mt-3 leading-relaxed text-slate-300 ${
                        isSpotlight ? "text-sm sm:text-base" : "text-sm"
                      }`}
                    >
                      {project.summary}
                    </p>

                    {isSpotlight && (
                      <ul className="mt-5 space-y-1.5 text-xs text-slate-400">
                        {project.highlights.slice(0, 2).map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-400" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.technologies
                        .slice(0, isSpotlight ? 6 : 4)
                        .map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-slate-800 bg-[#050816]/70 px-2.5 py-0.5 text-[11px] font-medium text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                    </div>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-slate-800/80 pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300 transition-colors duration-200 hover:text-cyan-200"
                    >
                      <span>Ver detalle</span>
                      <svg
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>

                    <div className="flex items-center gap-3.5 text-xs font-medium">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-200 transition-colors duration-200 hover:text-cyan-300"
                        >
                          Demo ↗
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-400 transition-colors duration-200 hover:text-white"
                        >
                          GitHub ↗
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </>
  );
}
