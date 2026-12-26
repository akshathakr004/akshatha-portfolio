"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, PenTool, Sparkles } from "lucide-react";

const ART_CARDS = [
  { title: "Character Study", line: "/assets/portfolio/lineart-character.jpg", finished: "/assets/portfolio/finished-character.jpg" },
  { title: "Horned Character", line: "/assets/portfolio/lineart-horned-character.jpg", finished: "/assets/portfolio/finished-horned-character.jpg" },
  { title: "Portrait Study", line: "/assets/portfolio/lineart-portrait.jpg", finished: "/assets/portfolio/finished-portrait.jpg" },
];

export default function LineartRevealSection() {
  const [flipped, setFlipped] = useState<number[]>([]);
  const toggle = (index: number) => setFlipped((current) => current.includes(index) ? current.filter((i) => i !== index) : [...current, index]);

  return (
    <section id="lineart" className="relative scroll-mt-24 px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border-4 border-[#171a3d] bg-[#ff9be8] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#171a3d] shadow-[0_4px_0_#171a3d]">
            <PenTool className="h-3.5 w-3.5" /> Flip-through Artwork
          </span>
          <h2 className="mt-4 text-4xl font-bold text-[#ff4fe3] [paint-order:stroke_fill] [-webkit-text-stroke:6px_#171a3d] md:text-6xl">
            Line Art to Finished Art
          </h2>
          <p className="mx-auto mt-3 max-w-xl font-medium text-[#171a3d] dark:text-slate-200">
            Scroll through the fan of cards. Tap any card to flip from my line art to the finished illustration.
          </p>
        </div>

        <div className="flex snap-x snap-mandatory items-center justify-center overflow-x-auto px-8 pb-8 pt-4 [perspective:1200px]">
          {ART_CARDS.map((card, index) => {
            const isFlipped = flipped.includes(index);
            const fan = [-9, 0, 9][index];
            return (
              <button
                key={card.title}
                type="button"
                onClick={() => toggle(index)}
                aria-label={`${isFlipped ? "Show line art" : "Show finished art"}: ${card.title}`}
                className="group relative -ml-2 h-[330px] w-[min(76vw,260px)] shrink-0 snap-center rounded-[26px] border-4 border-[#171a3d] bg-white p-2 text-left shadow-[7px_7px_0_#171a3d] transition-transform duration-500 hover:z-10 hover:-translate-y-3 sm:h-[370px] sm:w-[280px]"
                style={{ transform: `rotate(${fan}deg)`, zIndex: isFlipped ? 5 : 3 - Math.abs(index - 1) }}
              >
                <span className="absolute left-4 top-4 z-10 rounded-full border-2 border-[#171a3d] bg-[#ffe066] px-3 py-1 text-xs font-bold text-[#171a3d]">
                  {isFlipped ? <><Sparkles className="mr-1 inline h-3 w-3" /> Finished</> : "Line art"}
                </span>
                <span className="relative block h-full overflow-hidden rounded-[17px] bg-white [transform-style:preserve-3d]">
                  <img src={card.line} alt={`${card.title} line art`} className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 [backface-visibility:hidden] ${isFlipped ? "[transform:rotateY(180deg)]" : "[transform:rotateY(0deg)]"}`} />
                  <img src={card.finished} alt={`${card.title} finished illustration`} className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 [backface-visibility:hidden] ${isFlipped ? "[transform:rotateY(360deg)]" : "[transform:rotateY(180deg)]"}`} />
                </span>
                <span className="absolute bottom-3 left-4 right-4 flex items-center justify-between rounded-xl bg-white/90 px-3 py-2 text-sm font-bold text-[#171a3d]">
                  {card.title} {index === 0 ? <ChevronRight className="h-4 w-4" /> : index === 2 ? <ChevronLeft className="h-4 w-4" /> : null}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
