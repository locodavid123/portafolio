'use client';

import Image from "next/image";
import { useMemo, useState } from "react";
import type { ProjectItem } from "@/app/data";
import ProjectModal from "./ProjectModal";

interface ProjectsShowcaseProps {
  items: ProjectItem[];
  showSearch?: boolean;
}

const CATEGORIES = ["Todos", "Full Stack", "Frontend", "Backend & Datos"] as const;

export default function ProjectsShowcase({
  items,
  showSearch = false,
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
        project.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesTech && matchesQuery;
    });
  }, [items, selectedCategory, selectedTech, query]);

  return (
    <>
      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-slate-800/90 bg-slate-900/55 p-4 backdrop-blur-md">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoría">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? "bg-linear-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-md shadow-cyan-500/20"
                      : "border border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {showSearch && (
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar proyecto o tecnología..."
                aria-label="Buscar proyecto o tecnología"
                className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2 text-sm text-slate-200 placeholder-slate-500 outline-none focus:border-cyan-400/50 sm:w-64"
              />
            )}

            <select
              value={selectedTech}
              onChange={(e) => setSelectedTech(e.target.value)}
              aria-label="Filtrar por tecnología"
              className="rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2 text-sm text-slate-200 outline-none focus:border-cyan-400/50"
            >
              {technologies.map((tech) => (
                <option key={tech} value={tech}>
                  {tech === "Todas" ? "Tecnología: Todas" : tech}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="bento-card rounded-3xl p-10 text-center">
          <p className="text-base font-medium text-slate-300">
            No se encontraron proyectos con ese filtro.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("Todos");
              setSelectedTech("Todas");
              setQuery("");
            }}
            className="mt-4 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-300 hover:bg-cyan-500/20"
          >
            Restablecer filtros
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              className={`bento-card bento-card-interactive group flex flex-col overflow-hidden rounded-3xl ${
                index === 0 && filteredProjects.length >= 4 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                <Image
                  src={project.imageSrc}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#090e1c] via-[#090e1c]/20 to-transparent" />
                <span className="absolute top-3.5 left-3.5 rounded-full border border-cyan-400/30 bg-slate-950/75 px-3 py-1 text-xs font-medium text-cyan-300 backdrop-blur-md">
                  {project.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-xl font-bold text-white transition-colors group-hover:text-cyan-300">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {project.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1 text-[11px] font-medium text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
                  >
                    <span>Ver detalle</span>
                    <svg
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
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

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-slate-400 transition-colors hover:text-white"
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </>
  );
}
