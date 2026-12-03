'use client';

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { ServiceItem } from "@/app/data";

const EASE = [0.22, 1, 0.36, 1] as const;

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  const cls = "h-5 w-5 text-cyan-300";
  switch (icon) {
    case "code":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      );
    case "api":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      );
    case "database":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4" />
        </svg>
      );
    case "layout":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h6a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM16 15a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2a1 1 0 01-1-1v-4z" />
        </svg>
      );
    case "backend":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
        </svg>
      );
  }
}

export default function ServicesGrid({ items }: { items: ServiceItem[] }) {
  const [selectedId, setSelectedId] = useState<string>(items[0]?.id ?? "");
  const activeService = items.find((s) => s.id === selectedId) ?? items[0];

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((service, index) => {
          const isSelected = service.id === activeService?.id;
          return (
            <motion.button
              key={service.id}
              type="button"
              onClick={() => setSelectedId(service.id)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.5,
                delay: Math.min(index * 0.06, 0.24),
                ease: EASE,
              }}
              whileHover={{ y: -3 }}
              className={`bento-card bento-card-interactive group relative flex flex-col overflow-hidden text-left ${
                isSelected
                  ? "border-blue-400/45 ring-1 ring-blue-400/25 shadow-[inset_0_1px_0_rgba(191,219,254,0.2),0_28px_60px_-24px_rgba(59,130,246,0.3)]"
                  : ""
              }`}
            >
              <div className="relative h-44 w-full overflow-hidden bg-[#050816]">
                <Image
                  src={service.imageSrc}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover opacity-55 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-hover:opacity-75"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#0B1120] via-[#0B1120]/65 to-transparent" />
                <div className="absolute top-4 left-4 flex h-10 w-10 items-center justify-center rounded-2xl border border-blue-400/25 bg-[#050816]/75 backdrop-blur-md">
                  <ServiceIcon icon={service.icon} />
                </div>
                <span className="absolute top-4 right-4 rounded-full border border-white/12 bg-[#050816]/75 px-3 py-1 text-[11px] font-medium text-slate-200 backdrop-blur-md">
                  {service.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <h2 className="text-lg font-semibold tracking-tight text-slate-100 transition-colors group-hover:text-white">
                    {service.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {service.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-slate-800 bg-[#050816]/70 px-2.5 py-0.5 text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span
                    className={`text-xs font-medium ${
                      isSelected ? "text-cyan-300" : "text-slate-400 group-hover:text-slate-100"
                    }`}
                  >
                    {isSelected ? "Activo" : "Ver plan →"}
                  </span>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {activeService && (
        <motion.section
          key={activeService.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          aria-label="Detalle del servicio seleccionado"
          className="bento-card border border-blue-400/25 p-8 sm:p-11"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="font-mono text-[11px] font-medium tracking-widest text-cyan-400/90 uppercase">
                Detalle del Servicio · {activeService.category}
              </span>
              <h3 className="mt-2.5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {activeService.title}
              </h3>
              <p className="mt-3.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {activeService.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeService.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-slate-800 bg-[#050816]/75 px-3 py-1 text-xs font-medium text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[24px] border border-slate-800 bg-[#050816]/65 p-7 lg:col-span-5">
              <h4 className="font-mono text-[11px] font-medium tracking-widest text-cyan-400/90 uppercase">
                Qué incluye
              </h4>
              <ul className="mt-4 space-y-2.5">
                {activeService.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-slate-200"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/contact?servicio=${encodeURIComponent(activeService.title)}`}
                className="btn-premium-gradient mt-7 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-xs font-semibold"
              >
                Solicitar este servicio
              </Link>
            </div>
          </div>
        </motion.section>
      )}
    </div>
  );
}
