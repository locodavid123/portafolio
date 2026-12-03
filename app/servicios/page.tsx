import type { Metadata } from "next";
import { profile, services } from "@/app/data";
import { ScaleIn } from "@/app/components/MotionPrimitives";
import ServicesGrid from "@/app/components/ServicesGrid";

export const metadata: Metadata = {
  title: `Servicios | ${profile.name}`,
  description:
    "Desarrollo web con Next.js y React, APIs RESTful, gestión de bases de datos y automatización backend.",
};

export default function ServiciosPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <ScaleIn immediate duration={0.55}>
        <section className="bento-card mb-12 p-9 sm:p-12">
          <span className="font-mono text-[11px] font-medium tracking-widest text-cyan-400/90 uppercase">
            Soluciones Técnicas
          </span>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Mis Servicios
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Selecciona cualquiera de las áreas para ver los entregables
            incluidos y las tecnologías con las que trabajo cada solución.
          </p>
        </section>
      </ScaleIn>

      <ServicesGrid items={services} />
    </main>
  );
}
