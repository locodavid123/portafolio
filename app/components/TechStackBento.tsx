'use client';

import { useState } from "react";
import { skillGroups } from "@/app/data";

type FilterId = "all" | "frontend" | "backend" | "database";

export default function TechStackBento() {
  const [activeTab, setActiveTab] = useState<FilterId>("all");

  const visibleSkills =
    activeTab === "all"
      ? skillGroups.flatMap((group) =>
          group.skills.map((skill) => ({ ...skill, group: group.label }))
        )
      : skillGroups
          .filter((group) => group.id === activeTab)
          .flatMap((group) =>
            group.skills.map((skill) => ({ ...skill, group: group.label }))
          );

  const tabs: { id: FilterId; label: string }[] = [
    { id: "all", label: "Todo el Stack" },
    ...skillGroups.map((g) => ({ id: g.id, label: g.label })),
  ];

  return (
    <div className="bento-card flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8">
      <div>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="font-mono text-xs font-semibold tracking-wider text-cyan-400 uppercase">
              Stack Tecnológico
            </span>
            <h3 className="mt-1 text-xl font-bold text-white">
              Herramientas que domino
            </h3>
          </div>

          <div
            className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-800 bg-slate-950/70 p-1"
            role="tablist"
            aria-label="Filtrar tecnologías por área"
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? "bg-linear-to-r from-cyan-500/25 to-blue-500/25 text-cyan-300 ring-1 ring-cyan-400/35"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {visibleSkills.map((skill) => (
            <div
              key={`${skill.group}-${skill.name}`}
              className="group rounded-2xl border border-slate-800/90 bg-slate-900/60 p-3.5 transition-all hover:border-cyan-400/35 hover:bg-slate-800/70"
            >
              <span className="block text-sm font-semibold text-slate-100 group-hover:text-cyan-300">
                {skill.name}
              </span>
              <span className="mt-1 block text-xs text-slate-400">
                {skill.level}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
