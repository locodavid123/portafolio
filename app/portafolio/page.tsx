import type { Metadata } from "next";
import { profile } from "@/app/data";
import { getPortfolioProjects } from "@/app/lib/github";
import { ScaleIn } from "@/app/components/MotionPrimitives";
import ProjectsShowcase from "@/app/components/ProjectsShowcase";

export const metadata: Metadata = {
  title: "Portafolio",
  description: `Explora los repositorios y proyectos reales de ${profile.name} en GitHub.`,
};

export default async function PortafolioPage() {
  const projects = await getPortfolioProjects();

  return (
    <main className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <ScaleIn immediate duration={0.55}>
        <section className="bento-card mb-12 flex flex-col justify-between gap-6 p-9 sm:flex-row sm:items-end sm:p-12">
          <div>
            <span className="font-mono text-[11px] font-medium tracking-widest text-cyan-400/90 uppercase">
              GitHub · @{profile.githubUsername}
            </span>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Mi Portafolio
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Repositorios reales sincronizados con mi perfil de GitHub. Filtra
              por área o tecnología y abre cualquier proyecto para ver su
              arquitectura, código y demos en vivo.
            </p>
          </div>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-slate-700/80 bg-[#0B1120]/85 px-5 py-2.5 text-xs font-medium text-slate-100 transition-all duration-300 hover:border-blue-400/45 hover:bg-[#111827] hover:text-white sm:self-auto"
          >
            <span>Ir a GitHub</span>
            <span aria-hidden="true">↗</span>
          </a>
        </section>
      </ScaleIn>

      <ProjectsShowcase items={projects} showSearch />
    </main>
  );
}
