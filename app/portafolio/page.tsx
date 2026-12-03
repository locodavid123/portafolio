import type { Metadata } from "next";
import { profile, projects } from "@/app/data";
import ProjectsShowcase from "@/app/components/ProjectsShowcase";

export const metadata: Metadata = {
  title: `Portafolio | ${profile.name}`,
  description:
    "Explora mis proyectos de desarrollo web Full Stack, Frontend y Backend.",
};

export default function PortafolioPage() {
  return (
    <main className="container mx-auto px-4 py-12 sm:px-6 sm:py-16">
      <section className="bento-card mb-10 rounded-3xl p-7 sm:p-10">
        <span className="font-mono text-xs font-semibold tracking-wider text-cyan-400 uppercase">
          Catálogo de Proyectos
        </span>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-5xl">
          Mi Portafolio
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Filtra por categoría o tecnología y haz clic en{" "}
          <span className="font-semibold text-cyan-300">Ver detalle</span> para
          explorar la arquitectura, puntos clave y stack de cada solución.
        </p>
      </section>

      <ProjectsShowcase items={projects} showSearch />
    </main>
  );
}
