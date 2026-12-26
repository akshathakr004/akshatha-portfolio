"use client";

import React, { useEffect, useState } from "react";
import { MousePointer2, RotateCcw, X } from "lucide-react";

type CursorPack = { name: string; frames: string[]; accent: string; label: string };
const sourceFrames = [
  { name: "normal select", count: 5, label: "Everyday pointer", accent: "border-pink-400/60 bg-pink-400/10" },
  { name: "link select", count: 5, label: "Link select", accent: "border-fuchsia-400/60 bg-fuchsia-400/10" },
  { name: "busy", count: 8, label: "Busy animation", accent: "border-sky-400/60 bg-sky-400/10" },
  { name: "working in bg", count: 8, label: "Working in background", accent: "border-violet-400/60 bg-violet-400/10" },
  { name: "text select", count: 2, label: "Text select", accent: "border-amber-400/60 bg-amber-400/10" },
  { name: "move", count: 2, label: "Move", accent: "border-lime-400/60 bg-lime-400/10" },
  { name: "horizontal resize", count: 2, label: "Horizontal resize", accent: "border-cyan-400/60 bg-cyan-400/10" },
  { name: "vertical resize", count: 2, label: "Vertical resize", accent: "border-rose-400/60 bg-rose-400/10" },
  { name: "diagonal resize 1", count: 2, label: "Diagonal resize", accent: "border-orange-400/60 bg-orange-400/10" },
  { name: "diagonal resize 2", count: 2, label: "Diagonal resize", accent: "border-teal-400/60 bg-teal-400/10" },
];
const CURSOR_PACKS: CursorPack[] = sourceFrames.map((pack) => ({
  ...pack,
  frames: Array.from({ length: pack.count }, (_, i) => `/assets/portfolio/demon-blob-cursors/frames/${encodeURIComponent(pack.name)}-${i}.png`),
}));

export default function CursorsShowcaseSection() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [frameIdx, setFrameIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setFrameIdx((frame) => frame + 1), 140);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (selectedId === null) {
      document.body.style.cursor = "";
      return;
    }
    const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    if (isTouch) return;
    const pack = CURSOR_PACKS[selectedId];
    document.body.style.cursor = `url("${pack.frames[frameIdx % pack.frames.length]}") 4 4, auto`;
    return () => { document.body.style.cursor = ""; };
  }, [selectedId, frameIdx]);

  useEffect(() => {
    if (selectedId === null) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setSelectedId(null); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedId]);

  const activePack = selectedId === null ? null : CURSOR_PACKS[selectedId];
  const close = () => setSelectedId(null);

  return (
    <section id="cursors" className="relative scroll-mt-24 px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-pink-400/40 bg-pink-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-pink-300">
            <MousePointer2 className="h-3.5 w-3.5" /> Demon Blob Cursor Pack
          </span>
          <h2 className="mt-4 bg-gradient-to-r from-pink-400 via-sky-300 to-lime-300 bg-clip-text text-4xl font-black tracking-tight text-transparent md:text-6xl">
            Cursor Animations
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">
            Each card previews one of my animated cursor designs. Open a card to see it larger and try it on desktop.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {CURSOR_PACKS.map((pack, index) => (
            <button
              key={pack.name}
              type="button"
              onClick={() => setSelectedId(index)}
              className={`group relative min-h-40 overflow-hidden rounded-2xl border p-4 text-left transition duration-200 hover:-translate-y-1 hover:shadow-[0_12px_35px_-12px_rgba(236,72,153,.5)] ${pack.accent} ${index === 0 || index === 3 ? "sm:col-span-2" : ""}`}
            >
              <div className="mb-3 flex h-20 items-center justify-center rounded-xl bg-slate-950/50">
                <img src={pack.frames[frameIdx % pack.frames.length]} alt="" className="h-12 w-12 object-contain [image-rendering:pixelated] transition-transform group-hover:scale-125" />
              </div>
              <span className="block text-sm font-bold text-white">{pack.label}</span>
              <span className="mt-1 block text-[11px] text-slate-300">{pack.frames.length} animated frames · View</span>
            </button>
          ))}
        </div>
      </div>

      {activePack && (
        <div
          className="fixed inset-0 z-[1200] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md"
          role="presentation"
          onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}
        >
          <section role="dialog" aria-modal="true" aria-label={`${activePack.label} cursor preview`} className="relative w-full max-w-xl rounded-3xl border border-white/15 bg-slate-950 p-6 text-center shadow-2xl sm:p-8">
            <button type="button" onClick={close} aria-label="Close cursor preview" className="absolute right-3 top-3 rounded-full border border-white/20 bg-white/10 p-2 text-white transition hover:bg-white/20">
              <X className="h-5 w-5" />
            </button>
            <p className="mb-5 pr-8 text-left text-xs font-semibold uppercase tracking-widest text-pink-300">{activePack.label}</p>
            <div className="mx-auto flex h-48 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-950 to-slate-900 sm:h-60">
              <img src={activePack.frames[frameIdx % activePack.frames.length]} alt={`${activePack.label} animated cursor`} className="h-28 w-28 object-contain [image-rendering:pixelated] sm:h-36 sm:w-36" />
            </div>
            <p className="mt-5 text-sm text-slate-300">{activePack.frames.length} frame animation · {" "}Move your pointer to try it. Press Escape or close to return to the page.</p>
            <button type="button" onClick={close} className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20">
              <RotateCcw className="h-4 w-4" /> Close preview
            </button>
          </section>
        </div>
      )}
    </section>
  );
}
