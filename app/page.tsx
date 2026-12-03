import Link from "next/link";
import { profile } from "./data";
import { getPortfolioProjects } from "./lib/github";
import { FadeIn, ScaleIn, SlideUp } from "./components/MotionPrimitives";
import ProfileAvatar from "./components/ProfileAvatar";
import ProjectsShowcase from "./components/ProjectsShowcase";
import TechStackBento from "./components/TechStackBento";
import WorkProcessTimeline from "./components/WorkProcessTimeline";

export default async function Home() {
  const allProjects = await getPortfolioProjects();
  const featuredProjects = allProjects.filter((p) => p.featured).slice(0, 5);

  return (
    <main className="mx-auto max-w-6xl space-y-32 px-5 py-16 sm:space-y-36 sm:px-8 sm:py-24">
      {/* 1. Hero Section — Glow ambiental violeta/azul muy sutil alrededor del Hero */}
      <section aria-label="Presentación principal" className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 -z-10 rounded-[36px] bg-[radial-gradient(ellipse_75%_60%_at_35%_25%,rgba(139,92,246,0.12),rgba(59,130,246,0.07)_50%,transparent_78%)] blur-2xl"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <ScaleIn immediate duration={0.6} className="lg:col-span-8">
            <div className="bento-card bento-card-interactive relative flex h-full flex-col justify-between overflow-hidden p-9 sm:p-12 lg:p-14">
              {/* Iluminación suave interna */}
              <div className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.13),rgba(139,92,246,0.06)_55%,transparent_72%)] blur-2xl" />
              <div className="pointer-events-none absolute top-0 left-8 h-px w-2/3 bg-linear-to-r from-transparent via-blue-400/35 to-transparent" />

              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    <span>{profile.availability}</span>
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {profile.name} · {profile.role}
                  </span>
                </div>

                <h1 className="mt-8 text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.65rem] lg:leading-[1.06]">
                  <span className="bg-linear-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                    {profile.tagline}
                  </span>
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  Mi enfoque combina arquitectura modular, validación robusta y
                  diseño centrado en el usuario para llevar software real a
                  producción.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-3.5">
                <Link
                  href="#portafolio"
                  className="btn-premium-gradient group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
                >
                  <span>Explorar proyectos</span>
                  <svg
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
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
                  className="inline-flex items-center rounded-full border border-slate-700/80 bg-[#0B1120]/80 px-6 py-3.5 text-sm font-medium text-slate-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/45 hover:bg-[#111827] hover:text-white"
                >
                  Contáctame
                </Link>
                <a
                  href={profile.cvPath}
                  download="Hoja de Vida.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-800 px-5 py-3.5 text-sm font-medium text-slate-300 transition-all duration-300 hover:border-cyan-400/40 hover:text-white"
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
                      d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16"
                    />
                  </svg>
                  <span>Hoja de Vida</span>
                </a>
              </div>
            </div>
          </ScaleIn>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            <SlideUp immediate delay={0.08} duration={0.55}>
              <div className="bento-card bento-card-interactive flex flex-col items-center justify-center p-8 text-center">
                <ProfileAvatar />
                <h2 className="mt-5 text-base font-semibold tracking-tight text-white">
                  {profile.name}
                </h2>
                <p className="mt-1 font-mono text-xs text-slate-400">
                  {profile.location}
                </p>
              </div>
            </SlideUp>

            <SlideUp immediate delay={0.14} duration={0.55}>
              <div className="bento-card bento-card-interactive flex flex-col justify-between p-8">
                <div>
                  <span className="font-mono text-[11px] font-medium tracking-widest text-cyan-400/90 uppercase">
                    Actividad en GitHub
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Proyectos reales en web, APIs empresariales, apps Flutter
                    con IA y contenedores Docker listos para producción.
                  </p>
                </div>
                <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-800/80 pt-5 text-center">
                  <div>
                    <span className="block text-xl font-semibold tracking-tight text-white">
                      {allProjects.length}
                    </span>
                    <span className="text-[11px] text-slate-400">Proyectos</span>
                  </div>
                  <div>
                    <span className="block text-xl font-semibold tracking-tight text-cyan-300">
                      4
                    </span>
                    <span className="text-[11px] text-slate-400">Áreas</span>
                  </div>
                  <div>
                    <span className="block text-xl font-semibold tracking-tight text-white">
                      15+
                    </span>
                    <span className="text-[11px] text-slate-400">Tecnologías</span>
                  </div>
                </div>
              </div>
            </SlideUp>
          </div>
        </div>
      </section>

      {/* 2. Sobre mí + Stack Técnico */}
      <section id="sobre-mi" className="scroll-mt-24">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <SlideUp duration={0.55} className="lg:col-span-5">
            <div className="bento-card bento-card-interactive flex h-full flex-col justify-between p-8 sm:p-10">
              <div>
                <span className="font-mono text-[11px] font-medium tracking-widest text-cyan-400/90 uppercase">
                  Sobre Mí
                </span>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  De la idea al producto en producción
                </h2>
                <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {profile.bio}
                </p>
              </div>
              <div className="mt-8 border-t border-slate-800/80 pt-5">
                <Link
                  href="/servicios"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-slate-200 transition-colors duration-200 hover:text-cyan-300"
                >
                  <span>Ver servicios que ofrezco</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </div>
            </div>
          </SlideUp>

          <SlideUp delay={0.08} duration={0.55} className="lg:col-span-7">
            <TechStackBento />
          </SlideUp>
        </div>
      </section>

      {/* 3. Proyectos Destacados de GitHub */}
      <section id="portafolio" className="scroll-mt-24">
        <FadeIn duration={0.5}>
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] font-medium tracking-widest text-cyan-400/90 uppercase">
                Repositorios Destacados · GitHub
              </span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-[2.5rem]">
                Mis Trabajos Recientes
              </h2>
            </div>
            <Link
              href="/portafolio"
              className="group inline-flex items-center gap-2 self-start rounded-full border border-slate-800 bg-[#0B1120]/85 px-4 py-2 text-xs font-medium text-slate-200 transition-all duration-300 hover:border-blue-400/45 hover:bg-[#111827] hover:text-white sm:self-auto"
            >
              <span>Ver todos ({allProjects.length})</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              >
                →
              </span>
            </Link>
          </div>
        </FadeIn>

        <ProjectsShowcase items={featuredProjects} featuredLayout />
      </section>

      {/* 4. Mi proceso de trabajo */}
      <WorkProcessTimeline />

      {/* 5. CTA Final */}
      <section id="contacto" className="scroll-mt-24">
        <ScaleIn duration={0.6}>
          <div className="bento-card relative overflow-hidden border border-blue-400/20 p-11 text-center sm:p-16 lg:p-20">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,rgba(59,130,246,0.14),rgba(139,92,246,0.06)_50%,transparent_72%)]" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_100%,rgba(6,182,212,0.1),transparent_70%)]" />
            <div className="pointer-events-none absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-linear-to-r from-transparent via-cyan-400/40 to-transparent" />

            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-3.5 py-1 font-mono text-[11px] font-medium tracking-widest text-blue-200 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Colaboración directa
              </span>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
                ¿Listo para construir tu próximo proyecto?
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Si buscas un desarrollador comprometido con la calidad técnica,
                la velocidad de ejecución y el detalle visual, conversemos.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3.5">
                <Link
                  href="/contact"
                  className="btn-premium-gradient group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
                >
                  <span>Enviar mensaje</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </Link>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-slate-700/80 bg-[#0B1120]/85 px-7 py-3.5 text-sm font-medium text-slate-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400/45 hover:bg-[#111827] hover:text-white"
                >
                  Conectar en LinkedIn
                </a>
              </div>
            </div>
          </div>
        </ScaleIn>
      </section>
    </main>
  );
}
