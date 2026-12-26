"use client";

import React, { useEffect, useState } from "react";

type CursorPack = { name: string; frames: string[]; label: string };
const sourceFrames = [
  { name: "normal select", count: 5, label: "Normal select" },
  { name: "link select", count: 5, label: "Link select" },
  { name: "busy", count: 8, label: "Busy" },
  { name: "working in bg", count: 8, label: "Working in background" },
  { name: "text select", count: 2, label: "Text select" },
  { name: "move", count: 2, label: "Move" },
  { name: "horizontal resize", count: 2, label: "Horizontal resize" },
  { name: "vertical resize", count: 2, label: "Vertical resize" },
  { name: "diagonal resize 1", count: 2, label: "Diagonal resize 1" },
  { name: "diagonal resize 2", count: 2, label: "Diagonal resize 2" },
];
const CURSOR_PACKS: CursorPack[] = sourceFrames.map((pack) => ({
  ...pack,
  frames: Array.from({ length: pack.count }, (_, i) => `/assets/portfolio/demon-blob-cursors/frames/${encodeURIComponent(pack.name)}-${i}.png`),
}));

export default function CursorsShowcaseSection() {
  const [frameIdx, setFrameIdx] = useState(0);
  const [activeId, setActiveId] = useState<number | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setFrameIdx((frame) => frame + 1), 125);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (activeId === null) {
      document.body.style.cursor = "";
      return;
    }
    const pack = CURSOR_PACKS[activeId];
    const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    if (!isTouch) document.body.style.cursor = `url("${pack.frames[frameIdx % pack.frames.length]}") 4 4, auto`;
    return () => { document.body.style.cursor = ""; };
  }, [activeId, frameIdx]);

  useEffect(() => () => { document.body.style.cursor = ""; }, []);

  return (
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 sm:gap-4" role="group" aria-label="Demon Blob cursor animations">
      {CURSOR_PACKS.map((pack, index) => (
        <button
          key={pack.name}
          type="button"
          aria-label={`Preview ${pack.label} cursor animation`}
          title={pack.label}
          onClick={() => setActiveId((current) => current === index ? null : index)}
          className={`flex aspect-square items-center justify-center rounded-2xl border-2 bg-slate-950 p-3 transition hover:scale-105 ${activeId === index ? "border-pink-400 ring-2 ring-pink-400/40" : "border-slate-200 hover:border-pink-300"}`}
        >
          <img src={pack.frames[frameIdx % pack.frames.length]} alt="" className="h-14 w-14 object-contain [image-rendering:pixelated] sm:h-20 sm:w-20" />
        </button>
      ))}
    </div>
  );
}
