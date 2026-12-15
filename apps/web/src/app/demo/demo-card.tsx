"use client";

import { useState } from "react";
import { KardCard } from "@/components/kard/kard-card";
import { LookSwitcher } from "@/components/kard/look-switcher";
import { SaveContactButton } from "@/components/kard/save-contact-button";
import { type KardMode } from "@/components/kard/kardModes";
import { type getDemoKard } from "@/lib/demo-kard";

export function DemoCard({ kard }: { kard: ReturnType<typeof getDemoKard> }) {
  const [mode, setMode] = useState<KardMode>("dark");
  const url = (type: string) => kard.links.find((l) => l.type === type)?.url;

  return (
    <div className="grid w-full max-w-[320px] justify-items-center gap-8 md:max-w-[640px] md:grid-cols-[320px_1fr] md:items-center md:gap-12">
      <div className="flex w-full flex-col items-center gap-5">
        <LookSwitcher value={mode} onChange={setMode} />
        <KardCard
          name={`${kard.firstName} ${kard.lastName}`}
          role={kard.headline}
          company={kard.company}
          photoUrl={kard.avatarUrl}
          kardId={kard.username}
          socials={{ github: url("GITHUB"), linkedin: url("LINKEDIN"), custom: url("CUSTOM") }}
          theme={mode}
        />
        <SaveContactButton kard={kard} isDark={false} />
      </div>
      <div className="text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/api/qr/demo" alt="QR code that opens this card" width={200} height={200} className="mx-auto rounded-2xl border border-black/10 bg-white p-2" />
        <p className="mx-auto mt-4 max-w-[220px] text-sm leading-relaxed text-[#555]">Scan this with a phone camera to open the same card there.</p>
      </div>
    </div>
  );
}
