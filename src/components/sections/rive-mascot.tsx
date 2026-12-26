"use client";

import React from "react";
import { useRive } from "@rive-app/react-canvas";
import { Sparkles } from "lucide-react";

export default function RiveMascotSection() {
  const { RiveComponent } = useRive({
    src: "/assets/rive/5_star_rating.riv",
    stateMachines: "Machine",
    autoplay: true,
  });

  return (
    <section id="rive-mascot" className="relative scroll-mt-24 px-4 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-sky-300">
            <Sparkles className="h-3.5 w-3.5" /> Interactive Rive
          </span>
          <h2 className="mt-4 bg-gradient-to-r from-sky-300 via-pink-400 to-lime-300 bg-clip-text text-4xl font-black tracking-tight text-transparent md:text-6xl">
            Five Star Mascot
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">
            Tap the stars in the animation to wake up the mascot.
          </p>
        </div>

        <div className="relative mx-auto h-[min(72vw,520px)] min-h-[300px] w-full max-w-3xl overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 shadow-2xl">
          <RiveComponent className="h-full w-full cursor-pointer" />
          <span className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[11px] text-lime-300">
            TAP A STAR · LIVE RIVE
          </span>
        </div>
      </div>
    </section>
  );
}
