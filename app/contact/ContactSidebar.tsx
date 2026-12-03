'use client';

import { useState } from "react";
import { profile } from "@/app/data";
import { IconEmail, IconGitHub, IconLinkedIn } from "@/app/components/icons/SocialIcons";

export default function ContactSidebar() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="bento-card bento-card-interactive p-7 sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-200">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span>{profile.availability}</span>
        </div>
        <h2 className="mt-5 text-xl font-semibold tracking-tight text-white">
          Canales directos
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          También puedes contactarme directamente por correo electrónico o a
          través de mis redes profesionales.
        </p>

        <div className="mt-6 space-y-3">
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-[#050816]/65 p-3.5 transition-colors duration-200 hover:border-blue-400/35">
            <a
              href={`mailto:${profile.email}`}
              className="flex min-w-0 items-center gap-3 text-sm text-slate-200 transition-colors hover:text-white"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-cyan-300">
                <IconEmail className="h-4.5 w-4.5" />
              </span>
              <span className="truncate font-medium">{profile.email}</span>
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="shrink-0 rounded-full border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors duration-200 hover:border-cyan-400/45 hover:text-white"
            >
              {copied ? "Copiado" : "Copiar"}
            </button>
          </div>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-2xl border border-slate-800 bg-[#050816]/65 p-3.5 text-sm text-slate-200 transition-all duration-200 hover:border-blue-400/35 hover:bg-[#0B1120] hover:text-white"
          >
            <span className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                <IconLinkedIn className="h-4.5 w-4.5" />
              </span>
              <span className="font-medium">LinkedIn</span>
            </span>
            <span className="text-xs text-slate-400">Abrir perfil ↗</span>
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-2xl border border-slate-800 bg-[#050816]/65 p-3.5 text-sm text-slate-200 transition-all duration-200 hover:border-violet-400/35 hover:bg-[#0B1120] hover:text-white"
          >
            <span className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                <IconGitHub className="h-4.5 w-4.5" />
              </span>
              <span className="font-medium">GitHub</span>
            </span>
            <span className="text-xs text-slate-400">Ver repositorios ↗</span>
          </a>
        </div>
      </div>

      <div className="bento-card bento-card-interactive p-7">
        <span className="font-mono text-[11px] font-medium tracking-widest text-cyan-400/90 uppercase">
          Tiempo de respuesta
        </span>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
          Normalmente respondo en menos de 24 horas hábiles con los siguientes
          pasos para tu proyecto o propuesta.
        </p>
      </div>
    </div>
  );
}
