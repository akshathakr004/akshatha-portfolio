"use client";

import React, { useState } from "react";

const ART_CARDS = [
  ["IMG-20250804-WA0054.jpg", "IMG-20250804-WA0055.jpg"],
  ["IMG-20250804-WA0058.jpg", "IMG-20250804-WA0060.jpg"],
  ["IMG-20250804-WA0061.jpg", "IMG-20250804-WA0062.jpg"],
  ["IMG-20250804-WA0063.jpg", "IMG-20250804-WA0064.jpg"],
  ["IMG-20250804-WA0065.jpg", "IMG-20250804-WA0068.jpg"],
  ["IMG-20250804-WA0071.jpg", "IMG-20250804-WA0073.jpg"],
];

export default function LineartRevealSection() {
  const [flipped, setFlipped] = useState<number[]>([]);
  const toggle = (index: number) => setFlipped((current) => current.includes(index) ? current.filter((i) => i !== index) : [...current, index]);

  return (
    <section id="lineart" className="relative scroll-mt-24 px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="mt-4 text-4xl font-bold text-[#ff4fe3] [paint-order:stroke_fill] [-webkit-text-stroke:6px_#171a3d] md:text-6xl">
            Artwork Flipbook
          </h2>
          <p className="mx-auto mt-3 max-w-xl font-medium text-[#171a3d] dark:text-slate-200">
            Scroll sideways through the cards. Flip each one to see another piece from my artwork collection.
          </p>
        </div>

        <div className="flex snap-x snap-mandatory items-center gap-3 overflow-x-auto px-8 pb-8 pt-4 [perspective:1200px]">
          {ART_CARDS.map((pair, index) => {
            const isFlipped = flipped.includes(index);
            const art = pair[isFlipped ? 1 : 0];
            const fan = [-8, -5, -2, 2, 5, 8][index];
            return (
              <button
                key={pair[0]}
                type="button"
                onClick={() => toggle(index)}
                aria-label={`Flip artwork card ${index + 1}`}
                className="relative h-[340px] w-[min(70vw,250px)] shrink-0 snap-center overflow-hidden rounded-[26px] border-4 border-[#171a3d] bg-white p-3 shadow-[7px_7px_0_#171a3d] transition-transform duration-500 hover:z-10 hover:-translate-y-3 sm:h-[380px] sm:w-[270px]"
                style={{ transform: `rotate(${fan}deg)` }}
              >
                <span className="block h-full w-full overflow-hidden rounded-[17px] bg-white [transform-style:preserve-3d]">
                  <img
                    key={art}
                    src={`/assets/portfolio/${art}`}
                    alt={`Artwork ${index + 1}${isFlipped ? ", reverse side" : ""}`}
                    className="h-full w-full object-contain transition-transform duration-500 [backface-visibility:hidden]"
                    style={{ animation: "art-card-flip 500ms ease both" }}
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <style jsx>{`@keyframes art-card-flip { from { transform: rotateY(90deg) scale(.92); opacity: .4; } to { transform: rotateY(0deg) scale(1); opacity: 1; } }`}</style>
    </section>
  );
}
