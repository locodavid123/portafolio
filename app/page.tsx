import Link from "next/link";
import { profile, projects } from "./data";
import ProfileAvatar from "./components/ProfileAvatar";
import ProjectsShowcase from "./components/ProjectsShowcase";
import TechStackBento from "./components/TechStackBento";

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <main className="container mx-auto space-y-20 px-4 py-10 sm:px-6 sm:py-16">
      {/* 1. Bento Hero Grid */}
      <section aria-label="Presentación principal">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Tarjeta principal Hero */}
          <div className="bento-card relative overflow-hidden rounded-3xl p-7 sm:p-10 lg:col-span-8">
            <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl" />

            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span>{profile.availability}</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Hola, soy{" "}
              <span className="bg-linear-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                {profile.name}
              </span>
            </h1>

            <p className="mt-3 font-mono text-sm font-medium text-cyan-300/90 sm:text-base">
              {profile.role} · {profile.location}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {profile.tagline} Mi enfoque combina arquitectura modular,
              validación robusta y diseño centrado en el usuario.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="#portafolio"
                className="inline-flex items-center gap-2 rounded-2xl bg-linear-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:-translate-y-0.5 hover:brightness-110"
              >
                <span>Explorar proyectos</span>
                <svg
                  className="h-4 w-4"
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
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-2xl border border-slate-700/80 bg-slate-900/60 px-6 py-3.5 text-sm font-semibold text-slate-200 transition-all hover:-translate-y-0.5 hover:border-cyan-400/40 hover:text-white"
              >
                Contáctame
              </Link>
              <a
                href={profile.cvPath}
                download="Hoja de Vida.pdf"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-800 bg-slate-950/60 px-5 py-3.5 text-sm font-medium text-slate-300 transition-all hover:border-slate-700 hover:text-cyan-300"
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
                    strokeWidth={2}
                    d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16"
                  />
                </svg>
                <span>Hoja de Vida</span>
              </a>
            </div>
          </div>

          {/* Columna derecha Bento: Avatar + Resumen rápido */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            <div className="bento-card flex flex-col items-center justify-center rounded-3xl p-6 text-center">
              <ProfileAvatar />
              <h2 className="mt-4 text-lg font-bold text-white">
                {profile.name}
              </h2>
              <p className="text-xs text-slate-400">
                Full Stack · APIs · Bases de Datos
              </p>
            </div>

            <div className="bento-card flex flex-col justify-between rounded-3xl p-6">
              <div>
                <span className="font-mono text-xs font-semibold tracking-wider text-cyan-400 uppercase">
                  Enfoque de Ingeniería
                </span>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Código limpio, tipado estricto, componentes reutilizables y
                  soluciones orientadas a impacto real para el usuario final.
                </p>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-800/80 pt-4 text-center">
                <div>
                  <span className="block text-lg font-bold text-white">3+</span>
                  <span className="text-[11px] text-slate-400">Áreas</span>
                </div>
                <div>
                  <span className="block text-lg font-bold text-cyan-300">10+</span>
                  <span className="text-[11px] text-slate-400">Tecnologías</span>
                </div>
                <div>
                  <span className="block text-lg font-bold text-white">100%</span>
                  <span className="text-[11px] text-slate-400">Modular</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sobre mí + Tech Stack Bento */}
      <section id="sobre-mi" className="scroll-mt-24">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="bento-card rounded-3xl p-7 sm:p-8 lg:col-span-5">
            <span className="font-mono text-xs font-semibold tracking-wider text-cyan-400 uppercase">
              Sobre Mí
            </span>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              De la idea al producto en producción
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {profile.bio}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/servicios"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200"
              >
                <span>Ver servicios que ofrezco</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <TechStackBento />
          </div>
        </div>
      </section>

      {/* 3. Proyectos Destacados con Filtros y Modal */}
      <section id="portafolio" className="scroll-mt-24">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold tracking-wider text-cyan-400 uppercase">
              Portafolio
            </span>
            <h2 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
              Proyectos Destacados
            </h2>
          </div>
          <Link
            href="/portafolio"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-300 sm:self-auto"
          >
            <span>Ver catálogo completo</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <ProjectsShowcase items={featuredProjects} />
      </section>

      {/* 4. CTA Final */}
      <section id="contacto" className="scroll-mt-24">
        <div className="bento-card relative overflow-hidden rounded-3xl p-8 text-center sm:p-12">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.12),transparent_65%)]" />
          <div className="relative mx-auto max-w-2xl">
            <span className="font-mono text-xs font-semibold tracking-wider text-cyan-400 uppercase">
              Colaboración
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
              ¿Listo para construir tu próximo proyecto?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              Si buscas un desarrollador comprometido con la calidad técnica, la
              velocidad y la experiencia de usuario, conversemos.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3.5">
              <Link
                href="/contact"
                className="rounded-2xl bg-linear-to-r from-cyan-500 to-blue-600 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:-translate-y-0.5 hover:brightness-110"
              >
                Enviar mensaje
              </Link>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-slate-700 bg-slate-900/60 px-7 py-3.5 text-sm font-semibold text-slate-200 transition-all hover:-translate-y-0.5 hover:border-cyan-400/40 hover:text-white"
              >
                Conectar en LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
