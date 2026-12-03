'use client';

import Link from "next/link";
import { useState } from "react";
import { navigationLinks, profile, socialLinks } from "@/app/data";
import { IconEmail, IconGitHub, IconLinkedIn } from "./icons/SocialIcons";

function SocialIcon({ kind }: { kind: "linkedin" | "github" | "email" }) {
  if (kind === "linkedin") return <IconLinkedIn className="h-4.5 w-4.5" />;
  if (kind === "github") return <IconGitHub className="h-4.5 w-4.5" />;
  return <IconEmail className="h-4.5 w-4.5" />;
}

export default function Footer() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <footer className="border-t border-slate-800/75 bg-[#050816]/85 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-400/25 bg-[#0B1120] font-mono text-xs font-semibold text-slate-100">
                {profile.shortName}
              </span>
              <h3 className="text-base font-semibold tracking-tight text-slate-100">
                {profile.name}
              </h3>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {profile.tagline}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {socialLinks.map((social) => (
                <Link
                  key={social.href}
                  href={social.href}
                  target={social.kind === "email" ? undefined : "_blank"}
                  rel={social.kind === "email" ? undefined : "noopener noreferrer"}
                  aria-label={social.label}
                  title={social.description}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-[#0B1120]/90 text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/45 hover:text-white hover:shadow-[0_0_20px_-6px_rgba(59,130,246,0.45)]"
                >
                  <SocialIcon kind={social.kind} />
                </Link>
              ))}
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0B1120]/90 px-3.5 py-2 text-xs font-medium text-slate-300 transition-all duration-300 hover:border-cyan-400/45 hover:text-white"
              >
                <span>{copied ? "Correo copiado" : "Copiar correo"}</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-mono text-[11px] font-medium tracking-widest text-slate-500 uppercase">
              Navegación
            </h4>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3.5">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex flex-col text-sm text-slate-300 transition-colors duration-200 hover:text-white"
                  >
                    <span className="font-medium">{link.label}</span>
                    <span className="text-xs text-slate-500 transition-colors group-hover:text-slate-400">
                      {link.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="bento-card bento-card-interactive p-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-medium text-cyan-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Disponible
              </div>
              <h4 className="mt-3.5 text-sm font-semibold text-white">
                ¿Tienes un proyecto en mente?
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Conversemos sobre arquitectura, desarrollo web o automatización.
              </p>
              <Link
                href="/contact"
                className="btn-premium-gradient mt-5 inline-flex w-full items-center justify-center rounded-full px-4 py-2.5 text-xs font-semibold"
              >
                Ir a Contacto
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-slate-800/75 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name}. Todos los derechos reservados.
          </p>
          <p className="font-mono text-slate-500">
            Next.js · TypeScript · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
