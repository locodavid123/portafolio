'use client';

import Link from "next/link";
import { useState } from "react";
import { navigationLinks, profile, socialLinks } from "@/app/data";
import { IconEmail, IconGitHub, IconLinkedIn } from "./icons/SocialIcons";

function SocialIcon({ kind }: { kind: "linkedin" | "github" | "email" }) {
  if (kind === "linkedin") return <IconLinkedIn className="h-5 w-5" />;
  if (kind === "github") return <IconGitHub className="h-5 w-5" />;
  return <IconEmail className="h-5 w-5" />;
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
    <footer className="border-t border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/10 font-mono text-xs font-bold text-cyan-300">
                {profile.shortName}
              </span>
              <h3 className="text-lg font-bold tracking-wide text-slate-100">
                {profile.name.toUpperCase()}
              </h3>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              {profile.tagline}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {socialLinks.map((social) => (
                <Link
                  key={social.href}
                  href={social.href}
                  target={social.kind === "email" ? undefined : "_blank"}
                  rel={social.kind === "email" ? undefined : "noopener noreferrer"}
                  aria-label={social.label}
                  title={social.description}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-400 transition-all hover:-translate-y-0.5 hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  <SocialIcon kind={social.kind} />
                </Link>
              ))}
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:border-cyan-400/40 hover:text-cyan-300"
              >
                <span>{copied ? "Correo copiado" : "Copiar correo"}</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Navegación
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex flex-col text-sm text-slate-300 transition-colors hover:text-cyan-300"
                  >
                    <span className="font-medium">{link.label}</span>
                    <span className="text-xs text-slate-500 group-hover:text-slate-400">
                      {link.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="bento-card rounded-2xl p-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Disponible
              </div>
              <h4 className="mt-3 text-base font-semibold text-white">
                ¿Tienes un proyecto en mente?
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Conversemos sobre arquitectura, desarrollo web o automatización.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-all hover:brightness-110"
              >
                Ir a Contacto
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800/70 pt-6 text-xs text-slate-500 sm:flex-row">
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
