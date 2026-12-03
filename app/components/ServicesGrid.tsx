'use client';

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { ServiceItem } from "@/app/data";

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  const cls = "h-6 w-6 text-cyan-300";
  switch (icon) {
    case "code":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      );
    case "api":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      );
    case "database":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4" />
        </svg>
      );
    case "layout":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h6a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM16 15a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2a1 1 0 01-1-1v-4z" />
        </svg>
      );
    case "backend":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
        </svg>
      );
  }
}

export default function ServicesGrid({ items }: { items: ServiceItem[] }) {
  const [selectedId, setSelectedId] = useState<string>(items[0]?.id ?? "");
  const activeService = items.find((s) => s.id === selectedId) ?? items[0];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((service) => {
          const isSelected = service.id === activeService?.id;
          return (
            <button
              key={service.id}
              type="button"
              onClick={() => setSelectedId(service.id)}
              className={`bento-card bento-card-interactive group relative flex flex-col overflow-hidden rounded-3xl text-left ${
                isSelected ? "ring-2 ring-cyan-400/55" : ""
              }`}
            >
              <div className="relative h-40 w-full overflow-hidden bg-slate-900">
                <Image
                  src={service.imageSrc}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover opacity-75 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#090e1c] via-[#090e1c]/65 to-transparent" />
                <div className="absolute top-4 left-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/30 bg-slate-950/75 backdrop-blur-md">
                  <ServiceIcon icon={service.icon} />
                </div>
                <span className="absolute top-4 right-4 rounded-full border border-slate-700/80 bg-slate-950/75 px-3 py-1 text-[11px] font-medium text-slate-300 backdrop-blur-md">
                  {service.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h2 className="text-xl font-bold text-white group-hover:text-cyan-300">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {service.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-800 bg-slate-900/80 px-2 py-0.5 text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-cyan-300">
                    {isSelected ? "Activo" : "Ver plan →"}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {activeService && (
        <section
          aria-label="Detalle del servicio seleccionado"
          className="bento-card rounded-3xl border border-cyan-400/25 p-7 sm:p-9"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-semibold tracking-wider text-cyan-400 uppercase">
                Detalle del Servicio · {activeService.category}
              </span>
              <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                {activeService.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {activeService.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {activeService.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1 text-xs font-medium text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800/90 bg-slate-950/60 p-6 lg:col-span-5">
              <h4 className="font-mono text-xs font-semibold tracking-wider text-cyan-400 uppercase">
                Qué incluye
              </h4>
              <ul className="mt-3 space-y-2.5">
                {activeService.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-semibold text-slate-950 transition-all hover:brightness-110"
              >
                Solicitar este servicio
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
