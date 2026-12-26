"use client";

import React, { useState, useEffect } from "react";
import { useRive } from "@rive-app/react-canvas";
import { Star, Sparkles } from "lucide-react";

const LABELS = [
  "Tap a star to wake up the mascot!",
  "1/5 — Shy little sparkle…",
  "2/5 — Warming up nicely!",
  "3/5 — Yay! Three stars!",
  "4/5 — Super happy vibes!",
  "5/5 — Legendary adventure!",
];

export default function RiveMascotSection() {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [meta, setMeta] = useState<{ artboard: string; machines: string[] }>({
    artboard: "Artboard 1",
    machines: [],
  });

  const { RiveComponent, rive } = useRive({
    src: "/assets/rive/5_star_rating.riv",
    stateMachines: "Machine",
    autoplay: true,
  });

  useEffect(() => {
    if (!rive) return;
    const machines = rive.stateMachineNames || [];
    setMeta({
      artboard: rive.activeArtboard || "Artboard 1",
      machines,
    });
    // If the file exposes a numeric rating input, drive it dynamically
    if (machines.length > 0 && rating > 0) {
      const inputs = rive.stateMachineInputs(machines[0]) || [];
      const numInput = inputs.find((i) => i.name.toLowerCase().includes("rat") || i.name.toLowerCase().includes("star") || i.type === 56);
      if (numInput && "value" in numInput) {
        (numInput as { value: number }).value = rating;
      }
    }
  }, [rive, rating]);

  const active = hovered || rating;

  return (
    <section id="rive-mascot" className="relative py-24 px-4 scroll-mt-24">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-sky-300">
            <Sparkles className="w-3.5 h-3.5" /> Interactive Rive
          </span>
          <h2 className="mt-4 text-4xl md:text-6xl font-black tracking-tight bg-gradient-to-r from-sky-300 via-pink-400 to-lime-300 bg-clip-text text-transparent">
            Mascot Rating
          </h2>
          <p className="mt-3 text-slate-300 max-w-xl mx-auto">
            Tap a star to interact with my <code className="text-pink-300">5_star_rating.riv</code> animation
            (Artboard: <strong className="text-white">{meta.artboard}</strong>
            {meta.machines.length > 0 ? ` · State Machine: ${meta.machines.join(", ")}` : ""}).
          </p>
        </div>

        <div className="rounded-3xl border border-white/15 bg-slate-950/70 backdrop-blur-xl p-6 md:p-10 shadow-2xl grid md:grid-cols-2 gap-8 items-center">
          <div className="relative h-72 md:h-80 w-full rounded-2xl border border-sky-400/25 bg-gradient-to-br from-slate-900 via-indigo-950/80 to-slate-900 overflow-hidden">
            <RiveComponent className="w-full h-full" />
            <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/60 border border-white/15 px-3 py-0.5 text-[11px] font-mono text-lime-300">
              LIVE .RIV · TOUCH READY
            </span>
          </div>

          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-5">
            <h3 className="text-2xl font-bold text-white">Rate your visit!</h3>
            <p className="text-slate-300 text-sm">
              Works smoothly with mouse or touch. All five stars stay in one clean row on every screen size.
            </p>

            {/* Strictly single-row 5-star bar */}
            <div
              className="flex flex-nowrap items-center justify-center md:justify-start gap-2 sm:gap-3 w-full"
              role="radiogroup"
              aria-label="Rate this portfolio from 1 to 5 stars"
            >
              {[1, 2, 3, 4, 5].map((star) => {
                const filled = star <= active;
                return (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHovered(star)}
                    onMouseLeave={() => setHovered(0)}
                    aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                    className={`shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border flex items-center justify-center transition-all duration-150 ${
                      filled
                        ? "border-lime-300 bg-lime-300/20 scale-105 shadow-[0_0_20px_rgba(163,230,53,0.35)]"
                        : "border-white/20 bg-white/5 hover:border-pink-400/60"
                    }`}
                  >
                    <Star
                      className={`w-6 h-6 sm:w-7 sm:h-7 transition-colors ${
                        filled ? "fill-lime-300 text-lime-300" : "text-slate-400"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <p className="text-base font-semibold text-pink-300">{LABELS[active]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
