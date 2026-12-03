'use client';

import { motion } from "framer-motion";
import { useState } from "react";
import { skillGroups, type SkillGroup } from "@/app/data";

type FilterId = "all" | SkillGroup["id"];
const EASE = [0.22, 1, 0.36, 1] as const;

export default function TechStackBento() {
  const [activeTab, setActiveTab] = useState<FilterId>("all");
  const [selectedSkill, setSelectedSkill] = useState<string>("Next.js");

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

  const activeItem =
    visibleSkills.find((s) => s.name === selectedSkill) ?? visibleSkills[0];

  const tabs: { id: FilterId; label: string }[] = [
    { id: "all", label: "Todo" },
    ...skillGroups.map((g) => ({ id: g.id, label: g.label })),
  ];

  return (
    <div className="bento-card flex h-full flex-col justify-between p-8 sm:p-10">
      <div>
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <span className="font-mono text-[11px] font-medium tracking-widest text-cyan-400/90 uppercase">
              Stack Tecnológico
            </span>
            <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-white">
              Herramientas que domino
            </h3>
          </div>

          <div
            className="inline-flex flex-wrap gap-1 rounded-full border border-slate-800 bg-[#050816]/75 p-1"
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
                  onClick={() => {
                    setActiveTab(tab.id);
                    const firstInTab =
                      tab.id === "all"
                        ? skillGroups[0]?.skills[0]?.name
                        : skillGroups.find((g) => g.id === tab.id)?.skills[0]?.name;
                    if (firstInTab) setSelectedSkill(firstInTab);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                    active
                      ? "bg-linear-to-r from-blue-500/20 via-cyan-500/15 to-violet-500/20 text-white ring-1 ring-blue-400/35"
                      : "text-slate-400 hover:text-slate-100"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
        >
          {visibleSkills.map((skill) => {
            const isSelected = activeItem?.name === skill.name;
            return (
              <motion.button
                key={`${skill.group}-${skill.name}`}
                type="button"
                onClick={() => setSelectedSkill(skill.name)}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.3, ease: EASE }}
                aria-pressed={isSelected}
                className={`group relative rounded-2xl border p-4 text-left transition-all duration-300 ${
                  isSelected
                    ? "border-blue-400/45 bg-[#111827]/95 shadow-[inset_0_1px_0_rgba(191,219,254,0.2),0_0_24px_-8px_rgba(59,130,246,0.45)]"
                    : "border-slate-800/90 bg-[#0B1120]/70 hover:border-cyan-400/35 hover:bg-[#111827]/85"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`block text-sm font-medium tracking-tight transition-colors ${
                      isSelected
                        ? "text-white"
                        : "text-slate-200 group-hover:text-white"
                    }`}
                  >
                    {skill.name}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-opacity ${
                      isSelected
                        ? "bg-cyan-400 opacity-100"
                        : "bg-blue-400 opacity-0 group-hover:opacity-70"
                    }`}
                  />
                </div>
                <span className="mt-1.5 block text-xs text-slate-400">
                  {skill.level}
                </span>
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      {activeItem && (
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-5 text-xs">
          <div className="flex items-center gap-2.5 text-slate-300">
            <span className="rounded-full border border-blue-400/25 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] text-blue-200">
              {activeItem.group}
            </span>
            <span className="font-medium text-white">{activeItem.name}</span>
            <span className="text-slate-600">—</span>
            <span className="text-slate-400">{activeItem.level}</span>
          </div>
          <span className="font-mono text-[11px] text-slate-500">
            {visibleSkills.length} tecnologías
          </span>
        </div>
      )}
    </div>
  );
}
