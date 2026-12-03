'use client';

import Image from "next/image";
import { useState } from "react";
import { profile } from "@/app/data";

export default function ProfileAvatar() {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative mx-auto h-36 w-36 shrink-0 sm:h-44 sm:w-44">
      <div className="absolute -inset-1 rounded-3xl bg-linear-to-br from-cyan-400/50 via-blue-500/30 to-indigo-500/50 blur-lg opacity-75" />
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border border-cyan-400/30 bg-slate-900 shadow-2xl">
        {!hasError ? (
          <Image
            src={profile.avatarUrl}
            alt={`Foto de perfil de ${profile.name}`}
            fill
            sizes="176px"
            className="object-cover"
            priority
            onError={() => setHasError(true)}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-linear-to-br from-slate-800 via-slate-900 to-slate-950">
            <span className="font-mono text-3xl font-extrabold tracking-wider text-cyan-300">
              {profile.shortName}
            </span>
            <span className="mt-1 text-[11px] text-slate-400">Software Dev</span>
          </div>
        )}
      </div>
    </div>
  );
}
