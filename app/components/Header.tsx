'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navigationLinks, profile } from "@/app/data";

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const mainLinks = navigationLinks.filter((item) => item.href !== "/contact");

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/70 bg-[#050816]/75 backdrop-blur-2xl">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
          onClick={() => setIsOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-400/25 bg-[#0B1120] font-mono text-xs font-semibold tracking-wider text-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-300 group-hover:border-cyan-400/45 group-hover:shadow-[0_0_20px_-6px_rgba(6,182,212,0.5)]">
            {profile.shortName}
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-semibold tracking-tight text-slate-100">
              {profile.name}
            </span>
            <span className="block text-xs text-slate-400">{profile.role}</span>
          </div>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-1 rounded-full border border-slate-800/80 bg-[#0B1120]/75 p-1 md:flex"
        >
          {mainLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : !link.href.startsWith("/#") && pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-tight transition-all duration-200 ${
                  isActive
                    ? "bg-linear-to-r from-blue-500/20 via-cyan-500/15 to-violet-500/20 text-white ring-1 ring-blue-400/30"
                    : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-100"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center md:flex">
          <Link
            href="/contact"
            className="btn-premium-gradient group inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
          >
            <span>Hablemos</span>
            <svg
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z"
                clipRule="evenodd"
              />
            </svg>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-[#0B1120] text-slate-300 transition-colors duration-200 hover:border-blue-400/40 hover:text-white md:hidden"
        >
          <svg
            className="h-4.5 w-4.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M4 7h16M4 12h16M10 17h10"
              />
            )}
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-slate-800/80 bg-[#050816]/95 backdrop-blur-2xl md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1.5 px-5 py-5">
            {navigationLinks.map((link) => {
              const isContact = link.href === "/contact";
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={
                    isContact
                      ? "btn-premium-gradient mt-3 rounded-full px-4 py-3 text-center text-sm font-semibold"
                      : "flex items-center justify-between rounded-2xl border border-transparent px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors duration-200 hover:border-slate-800 hover:bg-[#0B1120]"
                  }
                >
                  <span>{link.label}</span>
                  {!isContact && (
                    <span className="text-xs text-slate-500">{link.description}</span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
