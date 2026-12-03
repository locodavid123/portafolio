'use client';

import Image from "next/image";
import { useState } from "react";
import { profile } from "@/app/data";

export default function ProfileAvatar() {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative mx-auto h-32 w-32 shrink-0 sm:h-36 sm:w-36">
      <div className="absolute -inset-px rounded-[24px] bg-linear-to-b from-blue-400/35 via-violet-400/20 to-transparent" />
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[24px] border border-slate-700/70 bg-[#0B1120] shadow-2xl">
        {!hasError ? (
          <Image
            src={profile.avatarUrl}
            alt={`Foto de perfil de ${profile.name}`}
            fill
            sizes="144px"
            className="object-cover object-[50%_15%] transition-transform duration-300 ease-out hover:scale-105"
            priority
            onError={() => setHasError(true)}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-linear-to-b from-[#111827] to-[#050816]">
            <span className="font-mono text-2xl font-semibold tracking-widest text-slate-100">
              {profile.shortName}
            </span>
            <span className="mt-1 text-[11px] tracking-wide text-slate-400">
              Software Dev
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
