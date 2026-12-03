import type { Metadata } from "next";
import { profile, services } from "@/app/data";
import ServicesGrid from "@/app/components/ServicesGrid";

export const metadata: Metadata = {
  title: `Servicios | ${profile.name}`,
  description:
    "Desarrollo web con Next.js y React, APIs RESTful, gestión de bases de datos y automatización backend.",
};

export default function ServiciosPage() {
  return (
    <main className="container mx-auto px-4 py-12 sm:px-6 sm:py-16">
      <section className="bento-card mb-10 rounded-3xl p-7 sm:p-10">
        <span className="font-mono text-xs font-semibold tracking-wider text-cyan-400 uppercase">
          Soluciones Técnicas
        </span>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-5xl">
          Mis Servicios
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Selecciona cualquiera de las áreas para ver los entregables incluidos
          y las tecnologías con las que trabajo cada solución.
        </p>
      </section>

      <ServicesGrid items={services} />
    </main>
  );
}
