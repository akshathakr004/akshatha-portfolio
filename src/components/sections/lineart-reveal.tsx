"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpLeft, X } from "lucide-react";

type GalleryItem = { id: string; title: string; src: string };
type PairedItem = { id: string; title: string; lineart: string; coloured: string };
type Gallery = {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  cover: string;
  items: GalleryItem[];
  paired?: PairedItem[];
};

const paired: PairedItem[] = [
  ["famb", "Famb"],
  ["femonimask", "Femonimask"],
  ["keqingoni", "Keqing Oni"],
  ["ogoc", "Ogoc"],
  ["onioc", "Onioc"],
  ["practice", "Practice"],
].map(([id, title]) => ({
  id,
  title,
  lineart: `/assets/portfolio/art/lineart-color/${id}_lineart.jpg`,
  coloured: `/assets/portfolio/art/lineart-color/${id}_coloured.jpg`,
}));

const fileItems = (folder: string, files: string[], prefix: string): GalleryItem[] =>
  files.map((file, index) => ({
    id: `${prefix}-${index}`,
    title: `${prefix} ${String(index + 1).padStart(2, "0")}`,
    src: `/assets/portfolio/${folder}/${encodeURIComponent(file)}`,
  }));

const posters = fileItems("posters", [
  "ABAG9268.JPG", "ABLD5469.JPG", "BFII0045.JPG", "DXZC7412.JPG", "IUHI4480.JPG",
  "KEXT0063.JPG", "LFYQ5888.JPG", "TPAV9462.JPG", "TPLO7559.JPG", "VOKV7937.JPG",
  "VZAK6906.JPG", "WPHM2910.JPG", "XICH7638.JPG",
], "Poster");

const completed = fileItems("art/completed", [
  "DDDH3670.JPG", "HQJR9250.JPG", "IMG-20250804-WA0050.jpg", "IMG-20250804-WA0056.jpg",
  "IMG-20250804-WA0069.jpg", "NKDM2642.JPG", "zine design.jpeg",
], "Artwork");

const sketches = fileItems("art/sketches", [
  "greyscale.jpg", "ICHO3376.JPG", "IMG-20250804-WA0040.jpg", "IMG-20250804-WA0051.jpg",
  "IMG_3314.PNG", "IMG_3316.PNG", "IMG_3317.PNG", "Screenshot 2026-12-15 222023.png",
], "Sketch");

const GALLERIES: Gallery[] = [
  {
    id: "posters",
    title: "Graphic design posters",
    eyebrow: "Poster design / 13 pieces",
    description: "A selection of my graphic design and poster work.",
    cover: posters[0].src,
    items: posters,
  },
  {
    id: "lineart",
    title: "Line art to colour",
    eyebrow: "Character artwork / 6 pieces",
    description: "Tap a card to turn each drawing from its line art into the finished colour artwork.",
    cover: paired[0].coloured,
    items: [],
    paired,
  },
  {
    id: "completed",
    title: "Completed digital art",
    eyebrow: "Digital art / 7 pieces",
    description: "A gallery of finished digital illustrations and compositions.",
    cover: completed[0].src,
    items: completed,
  },
  {
    id: "sketches",
    title: "Sketchbook",
    eyebrow: "Studies & sketches / 8 pieces",
    description: "Loose studies, explorations, and work in progress.",
    cover: sketches[0].src,
    items: sketches,
  },
];

const BENTO_SPANS = ["md:col-span-2 md:row-span-2", "md:col-span-1", "md:col-span-1", "md:col-span-2", "md:col-span-1", "md:col-span-1"];

function ArtCard({ item, index, onOpen }: { item: GalleryItem; index: number; onOpen: () => void }) {
  return (
    <motion.button
      type="button"
      layout
      onClick={onOpen}
      className={`group relative min-h-56 overflow-hidden rounded-3xl border-2 border-[#171a3d] bg-white p-3 text-left shadow-[5px_5px_0_#171a3d] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-fuchsia-600 ${BENTO_SPANS[index % BENTO_SPANS.length]}`}
      whileHover={{ y: -5, rotate: index % 2 ? 0.5 : -0.5 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      aria-label={`Open ${item.title}`}
    >
      <img src={item.src} alt={item.title} loading="lazy" className="h-full min-h-52 w-full rounded-2xl bg-[#f4f0fa] object-contain" />
      <span className="absolute inset-x-3 bottom-3 rounded-xl bg-white/90 px-3 py-2 text-sm font-bold text-[#171a3d] opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        {item.title}
      </span>
    </motion.button>
  );
}

function FlipCard({ item, flipped, onFlip, index }: { item: PairedItem; flipped: boolean; onFlip: () => void; index: number }) {
  return (
    <motion.button
      type="button"
      layout
      onClick={onFlip}
      className={`group relative min-h-64 overflow-hidden rounded-3xl border-2 border-[#171a3d] bg-white p-3 text-left shadow-[5px_5px_0_#171a3d] [perspective:1000px] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-fuchsia-600 ${BENTO_SPANS[index % BENTO_SPANS.length]}`}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98 }}
      aria-label={`${flipped ? "Show line art for" : "Show coloured artwork for"} ${item.title}`}
    >
      <motion.span
        className="relative block h-full min-h-56 w-full [transform-style:preserve-3d]"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 180, damping: 18 }}
      >
        <span className="absolute inset-0 block overflow-hidden rounded-2xl bg-[#f4f0fa] [backface-visibility:hidden]">
          <img src={item.lineart} alt={`${item.title}, line drawing`} loading="lazy" className="h-full min-h-56 w-full object-contain" />
          <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#171a3d]">{item.title}</span>
        </span>
        <span className="absolute inset-0 block overflow-hidden rounded-2xl bg-[#f4f0fa] [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <img src={item.coloured} alt={`${item.title}, coloured artwork`} loading="lazy" className="h-full min-h-56 w-full object-contain" />
          <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#171a3d]">{item.title}</span>
        </span>
      </motion.span>
    </motion.button>
  );
}

export default function LineartRevealSection() {
  const [active, setActive] = useState<Gallery | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const itemCount = active?.paired?.length ?? active?.items.length ?? 0;
  const selectedItem = selected === null ? null : active?.paired
    ? { ...active.paired[selected], src: flipped[active.paired[selected].id] ? active.paired[selected].coloured : active.paired[selected].lineart }
    : active?.items[selected] ?? null;

  useEffect(() => {
    if (selected === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowRight") setSelected((index) => index === null ? null : (index + 1) % itemCount);
      if (event.key === "ArrowLeft") setSelected((index) => index === null ? null : (index - 1 + itemCount) % itemCount);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, itemCount]);

  const moveSelected = (direction: number) => setSelected((index) => index === null ? null : (index + direction + itemCount) % itemCount);

  return (
    <section id="lineart" className="relative scroll-mt-24 overflow-hidden px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <AnimatePresence mode="wait" initial={false}>
          {!active ? (
            <motion.div key="overview" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }}>
              <div className="mb-9 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-fuchsia-700">Selected visual work</p>
                <h2 className="mt-3 text-4xl font-black tracking-tight text-[#171a3d] md:text-6xl">Art &amp; illustration</h2>
                <p className="mx-auto mt-3 max-w-xl text-sm font-medium text-[#333760] md:text-base">Choose a collection to browse posters, finished pieces, and sketches.</p>
              </div>
              <div className="grid auto-rows-[185px] grid-cols-2 gap-4 md:auto-rows-[230px] md:grid-cols-4 md:gap-5">
                {GALLERIES.map((gallery, index) => (
                  <motion.button
                    key={gallery.id}
                    type="button"
                    onClick={() => { setActive(gallery); setSelected(null); }}
                    className={`group relative overflow-hidden rounded-3xl border-2 border-[#171a3d] bg-white p-2 text-left shadow-[6px_6px_0_#171a3d] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-fuchsia-600 ${index === 0 || index === 2 ? "md:col-span-2 md:row-span-2" : "md:col-span-2"}`}
                    whileHover={{ y: -5, rotate: index % 2 ? 0.6 : -0.6 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 250, damping: 20 }}
                  >
                    <img src={gallery.cover} alt="" className="absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)] rounded-2xl bg-[#f4f0fa] object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                    {gallery.id === "lineart" && <span className="absolute right-5 top-5 grid size-10 place-items-center rounded-full bg-white/90 text-[#171a3d] shadow"><ArrowUpLeft className="size-5" /></span>}
                    <span className="absolute inset-x-2 bottom-2 rounded-b-2xl bg-gradient-to-t from-[#171a3d] via-[#171a3d]/90 to-transparent px-5 pb-5 pt-12 text-white">
                      <span className="block text-xs font-bold uppercase tracking-widest text-[#9df2c0]">{gallery.eyebrow}</span>
                      <span className="mt-1 block text-xl font-black md:text-2xl">{gallery.title}</span>
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div key={active.id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.2 }}>
              <button type="button" onClick={() => { setActive(null); setSelected(null); }} className="mb-7 inline-flex items-center gap-2 rounded-full border-2 border-[#171a3d] bg-white px-4 py-2 font-bold text-[#171a3d] shadow-[0_4px_0_#171a3d] transition hover:-translate-y-0.5">
                <ArrowLeft className="size-4" /> All collections
              </button>
              <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-fuchsia-700">{active.eyebrow}</p>
                  <h2 className="mt-2 text-3xl font-black tracking-tight text-[#171a3d] md:text-5xl">{active.title}</h2>
                  <p className="mt-2 max-w-2xl text-sm font-medium text-[#333760] md:text-base">{active.description}</p>
                </div>
                <span className="w-fit rounded-full border-2 border-[#171a3d] bg-white px-4 py-2 text-sm font-bold text-[#171a3d]">{itemCount} pieces</span>
              </div>
              <div className="grid auto-rows-[minmax(230px,auto)] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 md:gap-5">
                {active.paired ? active.paired.map((item, index) => (
                  <FlipCard key={item.id} item={item} index={index} flipped={Boolean(flipped[item.id])} onFlip={() => setFlipped((current) => ({ ...current, [item.id]: !current[item.id] }))} />
                )) : active.items.map((item, index) => (
                  <ArtCard key={item.id} item={item} index={index} onOpen={() => setSelected(index)} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selectedItem && active && (
          <motion.div className="fixed inset-0 z-[1300] flex items-center justify-center bg-[#171a3d]/90 p-4 backdrop-blur-lg" role="presentation" onClick={(event) => { if (event.target === event.currentTarget) setSelected(null); }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div role="dialog" aria-modal="true" aria-label={`${selectedItem.title} artwork`} className="relative flex h-[min(88vh,920px)] w-full max-w-6xl flex-col items-center justify-center rounded-3xl border-4 border-white bg-[#fbf8f1] p-4 shadow-2xl sm:p-8" initial={{ scale: 0.92, y: 22 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.94, y: 16 }}>
              <button type="button" onClick={() => setSelected(null)} aria-label="Back to gallery" className="absolute left-3 top-3 z-10 inline-flex items-center gap-2 rounded-full bg-[#171a3d] px-4 py-3 text-sm font-bold text-white shadow-lg"><ArrowLeft className="size-4" /> Back to gallery</button>
              <button type="button" onClick={() => setSelected(null)} aria-label="Close artwork" className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full bg-[#171a3d] text-white"><X className="size-5" /></button>
              <button type="button" onClick={() => moveSelected(-1)} aria-label="Previous artwork" className="absolute left-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white text-[#171a3d] shadow-lg"><ArrowLeft className="size-5" /></button>
              <motion.img key={selectedItem.src} src={selectedItem.src} alt={selectedItem.title} className="max-h-full max-w-full object-contain" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.2 }} />
              <button type="button" onClick={() => moveSelected(1)} aria-label="Next artwork" className="absolute right-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white text-[#171a3d] shadow-lg"><ArrowRight className="size-5" /></button>
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#171a3d] px-4 py-2 text-xs font-semibold text-white">{selectedItem.title} · {selected! + 1} / {itemCount}</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
