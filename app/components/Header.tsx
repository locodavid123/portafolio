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
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/75 backdrop-blur-xl">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
          onClick={() => setIsOpen(false)}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-linear-to-br from-cyan-500/20 to-blue-600/20 font-mono text-sm font-bold text-cyan-300 shadow-inner transition-transform duration-300 group-hover:scale-105">
            {profile.shortName}
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-wide text-slate-100 sm:text-base">
              {profile.name.toUpperCase()}
            </span>
            <span className="block text-xs text-slate-400">{profile.role}</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-slate-800/90 bg-slate-900/70 p-1.5 md:flex">
          {mainLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : !link.href.startsWith("/#") && pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-linear-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 ring-1 ring-cyan-400/30"
                    : "text-slate-300 hover:bg-slate-800/70 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:brightness-110"
          >
            <span>Hablemos</span>
            <svg
              className="h-4 w-4"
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
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-200 transition-colors hover:border-slate-700 hover:text-white md:hidden"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16m-7 6h7"
              />
            )}
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-slate-800/80 bg-slate-950/95 backdrop-blur-xl md:hidden">
          <nav className="container mx-auto flex flex-col gap-2 px-4 py-4">
            {navigationLinks.map((link) => {
              const isContact = link.href === "/contact";
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={
                    isContact
                      ? "mt-2 rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 px-4 py-3 text-center text-sm font-semibold text-slate-950"
                      : "flex items-center justify-between rounded-xl border border-transparent px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-slate-800 hover:bg-slate-900/80"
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
