"use client";

import React, { useEffect, useState } from "react";
import { MousePointer2, RotateCcw } from "lucide-react";

type CursorPack = {
  id: string;
  name: string;
  tag: string;
  frames: string[];
  accent: string;
  description: string;
};

const CURSOR_PACKS: CursorPack[] = [
  {
    id: "demon-blob",
    name: "Demon Blob",
    tag: "Animated · 5 Frames",
    frames: [
      "/assets/cursors/previews/demon_normal_0.png",
      "/assets/cursors/previews/demon_normal_1.png",
      "/assets/cursors/previews/demon_normal_2.png",
      "/assets/cursors/previews/demon_normal_3.png",
      "/assets/cursors/previews/demon_normal_4.png",
    ],
    accent: "from-pink-500/25 to-purple-500/25 border-pink-400/50",
    description: "Original animated frames extracted directly from demon_blob.zip.",
  },
  {
    id: "demon-link",
    name: "Demon Blob (Link Select)",
    tag: "Animated · 5 Frames",
    frames: [
      "/assets/cursors/previews/demon_link_0.png",
      "/assets/cursors/previews/demon_link_1.png",
      "/assets/cursors/previews/demon_link_2.png",
      "/assets/cursors/previews/demon_link_3.png",
      "/assets/cursors/previews/demon_link_4.png",
    ],
    accent: "from-fuchsia-500/25 to-rose-500/25 border-fuchsia-400/50",
    description: "Hover/link state from the Demon Blob animated cursor pack.",
  },
  {
    id: "mikuu",
    name: "Mikuu",
    tag: "Animated · 4 Frames",
    frames: [
      "/assets/cursors/previews/miku_normal_0.png",
      "/assets/cursors/previews/miku_normal_1.png",
      "/assets/cursors/previews/miku_normal_2.png",
      "/assets/cursors/previews/miku_normal_3.png",
    ],
    accent: "from-sky-500/25 to-cyan-500/25 border-sky-400/50",
    description: "Original animated frames extracted directly from MIKUU.zip.",
  },
  {
    id: "mikuu-loader",
    name: "Mikuu (Loader)",
    tag: "Animated · 6 Frames",
    frames: [
      "/assets/cursors/previews/miku_loader_0.png",
      "/assets/cursors/previews/miku_loader_1.png",
      "/assets/cursors/previews/miku_loader_2.png",
      "/assets/cursors/previews/miku_loader_3.png",
      "/assets/cursors/previews/miku_loader_4.png",
      "/assets/cursors/previews/miku_loader_5.png",
    ],
    accent: "from-lime-500/25 to-teal-500/25 border-lime-400/50",
    description: "Loading state animation from the MIKUU cursor collection.",
  },
];

export default function CursorsShowcaseSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [frameIdx, setFrameIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setFrameIdx((f) => f + 1);
    }, 180);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const pack = CURSOR_PACKS.find((p) => p.id === selectedId);
    if (!pack) {
      document.body.style.cursor = "";
      return;
    }
    const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    if (isTouch) return;
    const frame = pack.frames[frameIdx % pack.frames.length];
    document.body.style.cursor = `url("${frame}") 4 4, auto`;
    return () => {
      document.body.style.cursor = "";
    };
  }, [selectedId, frameIdx]);

  return (
    <section id="cursors" className="relative py-24 px-4 scroll-mt-24">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-pink-400/40 bg-pink-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-pink-300">
            <MousePointer2 className="w-3.5 h-3.5" /> Real Animated Cursors
          </span>
          <h2 className="mt-4 text-4xl md:text-6xl font-black tracking-tight bg-gradient-to-r from-pink-400 via-sky-300 to-lime-300 bg-clip-text text-transparent">
            Custom Cursors
          </h2>
          <p className="mt-3 text-slate-300 max-w-xl mx-auto">
            Actual animated PNG frames extracted from my <strong>Demon Blob</strong> and{" "}
            <strong>Mikuu</strong> `.ani` cursor files. Click any card to try it live on desktop!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CURSOR_PACKS.map((pack) => {
            const isActive = selectedId === pack.id;
            const currentFrame = pack.frames[frameIdx % pack.frames.length];
            return (
              <button
                key={pack.id}
                type="button"
                onClick={() => setSelectedId(isActive ? null : pack.id)}
                className={`group rounded-2xl border bg-gradient-to-br ${pack.accent} bg-slate-950/75 p-5 text-left transition-all hover:-translate-y-1 ${
                  isActive ? "ring-2 ring-lime-300 shadow-[0_0_24px_rgba(163,230,53,0.28)]" : ""
                }`}
              >
                <div className="h-24 w-full rounded-xl bg-slate-900/80 border border-white/10 flex items-center justify-center mb-4">
                  <img
                    src={currentFrame}
                    alt={`${pack.name} animated cursor preview`}
                    className="w-16 h-16 object-contain [image-rendering:pixelated]"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-bold text-white text-sm">{pack.name}</span>
                  {isActive && (
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-lime-300 text-slate-950">
                      Live
                    </span>
                  )}
                </div>
                <div className="text-[11px] font-mono text-sky-300 mb-2">{pack.tag}</div>
                <p className="text-xs text-slate-300 leading-relaxed">{pack.description}</p>
              </button>
            );
          })}
        </div>

        {selectedId && (
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset to System Default Cursor
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
