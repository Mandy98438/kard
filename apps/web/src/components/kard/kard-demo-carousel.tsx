"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Kard } from "./Kard";
import { LookSwitcher } from "./look-switcher";
import { SAMPLES } from "./samples";
import { type KardMode } from "./kardModes";

const round = "flex h-9 w-9 items-center justify-center rounded-full bg-[#111] text-white transition-colors hover:bg-[#ff6600] hover:text-black";

export default function KardDemoCarousel() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);
  const [mode, setMode] = useState<KardMode>("dark");
  const sample = SAMPLES[current]!;

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing || held) return;
    const timer = setInterval(() => setCurrent((c) => (c + 1) % SAMPLES.length), 4000);
    return () => clearInterval(timer);
  }, [playing, held]);

  const step = (by: number) => {
    setPlaying(false);
    setCurrent((c) => (c + by + SAMPLES.length) % SAMPLES.length);
  };

  return (
    <div className="flex flex-col items-center gap-5 py-3">
      <LookSwitcher value={mode} onChange={setMode} />

      <div className="w-full max-w-[320px]" onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}>
        <Kard
          key={sample.kardId}
          mode={mode}
          imageUrl={sample.photo}
          name={sample.name}
          title={sample.role}
          company={sample.company}
          barcodeId={sample.kardId}
        />
      </div>

      <div className="flex items-center gap-3">
        <button type="button" className={round} onClick={() => step(-1)} aria-label="Previous card"><ChevronLeft size={18} /></button>
        <span className="min-w-12 text-center text-sm tabular-nums text-[#666]">{current + 1} / {SAMPLES.length}</span>
        <button type="button" className={round} onClick={() => step(1)} aria-label="Next card"><ChevronRight size={18} /></button>
        <button type="button" className={round} onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause slideshow" : "Play slideshow"}>
          {playing ? <Pause size={15} /> : <Play size={15} />}
        </button>
      </div>
    </div>
  );
}
