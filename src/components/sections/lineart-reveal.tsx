"use client";

import React, { useState, useRef } from "react";
import { PenTool, Sparkles } from "lucide-react";

export default function LineartRevealSection() {
  const [split, setSplit] = useState(50);
  const boxRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const el = boxRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(4, Math.min(96, pct)));
  };

  return (
    <section id="lineart" className="relative py-20 px-4 scroll-mt-24">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 rounded-full border-4 border-[#171a3d] bg-[#ff9be8] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#171a3d] shadow-[0_4px_0_#171a3d]">
            <PenTool className="w-3.5 h-3.5" /> Interactive Peel
          </span>
          <h2 className="mt-4 text-4xl md:text-6xl font-bold text-[#ff4fe3] [paint-order:stroke_fill] [-webkit-text-stroke:6px_#171a3d]">
            Lineart ↔ Finished Art
          </h2>
          <p className="mt-3 text-[#171a3d] dark:text-slate-200 max-w-xl mx-auto font-medium">
            Drag the Neo-Brutalist handle left &amp; right to peel back the finished render and
            inspect the underlying linework.
          </p>
        </div>

        <div
          ref={boxRef}
          onPointerMove={(e) => {
            if (e.buttons === 1) updateFromClientX(e.clientX);
          }}
          onPointerDown={(e) => updateFromClientX(e.clientX)}
          className="relative w-full h-[320px] sm:h-[420px] rounded-[28px] border-4 border-[#171a3d] bg-white shadow-[8px_8px_0_#171a3d] overflow-hidden select-none touch-none cursor-ew-resize"
          role="slider"
          aria-label="Compare lineart and finished artwork"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(split)}
        >
          {/* Finished Artwork (Right / Base) */}
          <img
            src="/assets/portfolio/finished-character.jpg"
            alt="Finished colored character illustration"
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Lineart Layer (Left / Clipped) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          >
            <img
              src="/assets/portfolio/lineart-character.jpg"
              alt="Original character line art"
              draggable={false}
              className="absolute inset-0 w-full h-full object-cover grayscale contrast-[2.8] brightness-[1.15]"
            />
          </div>

          {/* Labels */}
          <span className="pointer-events-none absolute top-4 left-4 rounded-full border-[3px] border-[#171a3d] bg-[#ffe066] px-3 py-1 text-xs font-bold text-[#171a3d] shadow-[0_3px_0_#171a3d]">
            Lineart
          </span>
          <span className="pointer-events-none absolute top-4 right-4 rounded-full border-[3px] border-[#171a3d] bg-[#7ee8a2] px-3 py-1 text-xs font-bold text-[#171a3d] shadow-[0_3px_0_#171a3d]">
            <Sparkles className="inline w-3 h-3 mr-1" /> Finished
          </span>

          {/* Handle Bar */}
          <div
            className="absolute top-0 bottom-0 w-1.5 bg-[#171a3d] pointer-events-none"
            style={{ left: `${split}%`, transform: "translateX(-50%)" }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full border-4 border-[#171a3d] bg-[#ffc400] shadow-[0_5px_0_#171a3d] flex items-center justify-center font-bold text-[#171a3d] text-sm">
              ↔
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
