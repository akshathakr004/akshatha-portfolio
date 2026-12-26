"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";

const ARTWORKS = [
  "IMG-20250804-WA0054.jpg",
  "IMG-20250804-WA0055.jpg",
  "IMG-20250804-WA0058.jpg",
  "IMG-20250804-WA0060.jpg",
  "IMG-20250804-WA0061.jpg",
  "IMG-20250804-WA0062.jpg",
  "IMG-20250804-WA0063.jpg",
  "IMG-20250804-WA0064.jpg",
  "IMG-20250804-WA0065.jpg",
  "IMG-20250804-WA0068.jpg",
  "IMG-20250804-WA0071.jpg",
  "IMG-20250804-WA0073.jpg",
];
const wrap = (value: number) => (value + ARTWORKS.length) % ARTWORKS.length;

export default function LineartRevealSection() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(190);
  const pointerStart = useRef<number | null>(null);
  const justDragged = useRef(false);
  const thumbStrip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const resize = () => setStep(Math.min(210, Math.max(132, window.innerWidth * 0.23)));
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowRight") setActive((index) => wrap(index + 1));
      if (event.key === "ArrowLeft") setActive((index) => wrap(index - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    thumbStrip.current?.children[active]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [active]);

  const move = (direction: number) => setActive((index) => wrap(index + direction));

  return (
    <section id="lineart" className="relative scroll-mt-24 overflow-hidden px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col items-center text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-fuchsia-700">Sketchbook / 12 pieces</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-[#171a3d] md:text-6xl">Art in motion</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm font-medium text-[#333760] md:text-base">
            Drag the gallery, tap a side piece to bring it forward, or open the center artwork.
          </p>
        </div>

        <div
          className="relative mx-auto h-[390px] max-w-5xl touch-pan-y select-none sm:h-[470px]"
          onPointerDown={(event) => { pointerStart.current = event.clientX; }}
          onPointerUp={(event) => {
            if (pointerStart.current === null) return;
            const delta = event.clientX - pointerStart.current;
            if (Math.abs(delta) > 50) {
              justDragged.current = true;
              move(delta < 0 ? 1 : -1);
              window.setTimeout(() => { justDragged.current = false; }, 180);
            }
            pointerStart.current = null;
          }}
          onPointerCancel={() => { pointerStart.current = null; }}
        >
          <div className="pointer-events-none absolute inset-x-0 bottom-2 top-0 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,.88),rgba(255,255,255,0)_70%)]" />
          {[-2, -1, 0, 1, 2].map((offset) => {
            const index = wrap(active + offset);
            const distance = Math.abs(offset);
            return (
              <div key={index} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ zIndex: 20 - distance * 3 }}>
              <motion.button
                type="button"
                aria-label={offset === 0 ? `Open artwork ${index + 1}` : `Bring artwork ${index + 1} forward`}
                onClick={() => {
                  if (justDragged.current) return;
                  if (offset === 0) setOpen(true);
                  else setActive(index);
                }}
                className="h-[min(75vw,360px)] w-[min(61vw,310px)] overflow-hidden rounded-[24px] border-[5px] border-white bg-white p-2 shadow-[0_22px_45px_-18px_rgba(23,26,61,.48)] sm:h-[410px]"
                style={{ transformStyle: "preserve-3d" }}
                animate={{ x: offset * step, y: distance ? 14 * distance : 0, rotateY: offset * -15, rotateZ: offset * -2.5, scale: 1 - distance * 0.13, opacity: distance === 2 ? 0.55 : distance === 1 ? 0.82 : 1 }}
                whileHover={{ y: distance ? 0 : -10, scale: distance ? 1 - distance * 0.1 : 1.035 }}
                transition={{ type: "spring", stiffness: 220, damping: 24, mass: 0.8 }}
              >
                <img
                  src={`/assets/portfolio/${ARTWORKS[index]}`}
                  alt={`Artwork ${index + 1} of ${ARTWORKS.length}`}
                  draggable={false}
                  className="h-full w-full rounded-[16px] bg-[#f8f5ed] object-contain"
                />
                {offset === 0 && <span className="pointer-events-none absolute bottom-4 right-4 grid size-10 place-items-center rounded-full bg-white/90 text-[#171a3d] shadow-lg"><Expand className="size-4" /></span>}
              </motion.button>
              </div>
            );
          })}
        </div>

        <div className="mx-auto mt-2 flex max-w-4xl items-center justify-between gap-3">
          <button type="button" onClick={() => move(-1)} aria-label="Previous artwork" className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-[#171a3d] bg-white text-[#171a3d] shadow-[0_4px_0_#171a3d] transition hover:-translate-y-0.5"><ArrowLeft className="size-5" /></button>
          <div ref={thumbStrip} className="flex min-w-0 flex-1 snap-x snap-mandatory gap-2 overflow-x-auto px-2 py-3">
            {ARTWORKS.map((src, index) => (
              <button key={src} type="button" onClick={() => setActive(index)} aria-label={`Select artwork ${index + 1}`} aria-current={active === index ? "true" : undefined} className={`h-16 w-14 shrink-0 snap-center overflow-hidden rounded-xl border-2 bg-white p-1 transition sm:h-20 sm:w-16 ${active === index ? "border-fuchsia-600 shadow-[0_0_0_3px_#f0abfc]" : "border-white/60 opacity-70 hover:opacity-100"}`}>
                <img src={`/assets/portfolio/${src}`} alt="" className="h-full w-full rounded-lg object-contain" />
              </button>
            ))}
          </div>
          <button type="button" onClick={() => move(1)} aria-label="Next artwork" className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-[#171a3d] bg-white text-[#171a3d] shadow-[0_4px_0_#171a3d] transition hover:-translate-y-0.5"><ArrowRight className="size-5" /></button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[1300] flex items-center justify-center bg-[#171a3d]/90 p-4 backdrop-blur-lg" role="presentation" onClick={(event) => { if (event.target === event.currentTarget) setOpen(false); }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div role="dialog" aria-modal="true" aria-label={`Artwork ${active + 1} of ${ARTWORKS.length}`} className="relative flex h-[min(88vh,900px)] w-full max-w-5xl items-center justify-center rounded-3xl border-4 border-white bg-[#fbf8f1] p-4 shadow-2xl sm:p-8" initial={{ scale: 0.88, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close artwork" className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full bg-[#171a3d] text-white"><X className="size-5" /></button>
              <button type="button" onClick={() => move(-1)} aria-label="Previous artwork" className="absolute left-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white text-[#171a3d] shadow-lg"><ArrowLeft className="size-5" /></button>
              <motion.img key={ARTWORKS[active]} src={`/assets/portfolio/${ARTWORKS[active]}`} alt={`Artwork ${active + 1} of ${ARTWORKS.length}`} className="max-h-full max-w-full object-contain" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.24 }} />
              <button type="button" onClick={() => move(1)} aria-label="Next artwork" className="absolute right-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white text-[#171a3d] shadow-lg"><ArrowRight className="size-5" /></button>
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#171a3d] px-4 py-2 text-xs font-semibold text-white">{active + 1} / {ARTWORKS.length}</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
