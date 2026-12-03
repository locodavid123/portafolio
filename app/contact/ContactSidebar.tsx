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
      <div className="bento-card rounded-3xl p-6 sm:p-7">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span>{profile.availability}</span>
        </div>
        <h2 className="mt-4 text-xl font-bold text-white">
          Canales directos
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          También puedes contactarme directamente por correo electrónico o a
          través de mis redes profesionales.
        </p>

        <div className="mt-6 space-y-3">
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-950/60 p-3.5">
            <a
              href={`mailto:${profile.email}`}
              className="flex min-w-0 items-center gap-3 text-sm text-slate-200 hover:text-cyan-300"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-300">
                <IconEmail className="h-5 w-5" />
              </span>
              <span className="truncate font-medium">{profile.email}</span>
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="shrink-0 rounded-xl border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
            >
              {copied ? "Copiado" : "Copiar"}
            </button>
          </div>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/60 p-3.5 text-sm text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
          >
            <span className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <IconLinkedIn className="h-5 w-5" />
              </span>
              <span className="font-medium">LinkedIn</span>
            </span>
            <span className="text-xs text-slate-400">Abrir perfil ↗</span>
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/60 p-3.5 text-sm text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
          >
            <span className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-slate-200">
                <IconGitHub className="h-5 w-5" />
              </span>
              <span className="font-medium">GitHub</span>
            </span>
            <span className="text-xs text-slate-400">Ver repositorios ↗</span>
          </a>
        </div>
      </div>

      <div className="bento-card rounded-3xl p-6">
        <span className="font-mono text-xs font-semibold tracking-wider text-cyan-400 uppercase">
          Tiempo de respuesta
        </span>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          Normalmente respondo en menos de 24 horas hábiles con los siguientes
          pasos para tu proyecto o propuesta.
        </p>
      </div>
    </div>
  );
}
