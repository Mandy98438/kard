"use client";

import { cn } from "@/lib/cn";
import { KARD_MODES, type KardMode } from "./kardModes";

export function LookSwitcher({ value, onChange }: { value: KardMode; onChange: (mode: KardMode) => void }) {
  return (
    <div role="group" aria-label="Card look" className="inline-flex gap-1 rounded-full border border-black/10 bg-white p-1">
      {(Object.keys(KARD_MODES) as KardMode[]).map((mode) => (
        <button
          key={mode}
          type="button"
          aria-pressed={value === mode}
          onClick={() => onChange(mode)}
          className={cn(
            "flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
            value === mode ? "bg-black text-white" : "text-[#555] hover:text-black",
          )}
        >
          <span className="h-3 w-3 rounded-full border border-black/20" style={{ background: KARD_MODES[mode].swatch }} />
          {KARD_MODES[mode].label}
        </button>
      ))}
    </div>
  );
}
