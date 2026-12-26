"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, MousePointer2, X } from "lucide-react";

type ArtItem = {
  id: string;
  title: string;
  src: string;
  lineart?: string;
};
type ArtCollection = {
  id: string;
  title: string;
  count: string;
  color: string;
  cover: string;
  items: ArtItem[];
};

const asset = (folder: string, filename: string) =>
  `/assets/portfolio/uno/${folder}/${filename.split("/").map(encodeURIComponent).join("/")}`;

const artwork = (folder: string, filenames: string[], prefix: string): ArtItem[] =>
  filenames.map((filename) => ({
    id: `${prefix}-${filename}`,
    title: filename.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " "),
    src: asset(folder, filename),
  }));

const digitalFiles = ["7horses.JPG", "ch.JPG", "ocsketch.jpg", "vinland.jpg", "yeager.jpg"];
const digitalArt: ArtItem[] = [
  ...artwork("digital-art", digitalFiles, "digital"),
  ...[
    ["famb", "famb"],
    ["femonimask", "femonimask"],
    ["keqingoni", "keqing oni"],
    ["ogoc", "ogoc"],
    ["onioc", "onioc"],
    ["practice", "practice"],
  ].map(([id, title]) => ({
    id: `secret-${id}`,
    title,
    src: asset("special-flipping", `${id}_coloured.jpg`),
    lineart: asset("special-flipping", `${id}_lineart.jpg`),
  })),
];

const traditionalArt = artwork("traditional-art", [
  "bakugo.jpeg", "bananafish.jpeg", "bunny.jpeg", "charprac.jpg", "commission.jpeg",
  "commission2.jpeg", "deadpool.jpeg", "demongirl.jpeg", "detective.jpeg", "drstone.jpeg",
  "fmab.jpeg", "fmab2.jpeg", "gen.jpeg", "girlingreen.jpg", "inkednezuko.jpeg",
  "inkedtanjiro.jpeg", "inktober1.jpeg", "inktober2.jpeg", "inktober3.jpeg", "khun.jpeg",
  "mha.jpeg", "mha2.jpeg", "midroriya.jpeg", "pinterestref.jpg", "shoto.jpeg",
  "sketch1.jpeg", "sketch2.jpeg", "spiritedaway.jpeg", "starwars.jpeg", "totoro.jpeg", "white.jpeg",
], "traditional");

const posterDesign = artwork("poster-design", [
  "drama_club.JPG", "evolving_always.JPG", "grimmjow.JPG", "miku.JPG", "opticat.JPG", "the_mike_effect.jpg",
], "poster");

const sketches = artwork("sketches", [
  "greyscale.jpg", "ICHO3376.JPG", "IMG-20250804-WA0040.jpg", "IMG-20250804-WA0051.jpg",
  "IMG_3314.PNG", "IMG_3316.PNG", "IMG_3317.PNG", "Screenshot 2026-12-15 222023.png",
], "sketch");

const COLLECTIONS: ArtCollection[] = [
  { id: "digital-art", title: "Digital Art", count: "11 cards", color: "#ed405b", cover: digitalArt[0].src, items: digitalArt },
  { id: "traditional-art", title: "Traditional Art", count: "31 cards", color: "#f2bd32", cover: traditionalArt[0].src, items: traditionalArt },
  { id: "poster-design", title: "Poster Design", count: "6 cards", color: "#289d69", cover: posterDesign[0].src, items: posterDesign },
  { id: "sketches", title: "Sketches", count: "8 cards", color: "#476fda", cover: sketches[0].src, items: sketches },
];

const CARD_ANGLES = [-11, -4, 4, 11];

function PlayingCard({ item, onOpen, flipped, onFlip, index }: {
  item: ArtItem;
  onOpen: () => void;
  flipped: boolean;
  onFlip: () => void;
  index: number;
}) {
  const inner = item.lineart ? (
    <motion.span
      className="relative block h-full w-full [transform-style:preserve-3d]"
      animate={{ rotateY: flipped ? 180 : 0 }}
      transition={{ type: "spring", stiffness: 165, damping: 17 }}
    >
      <span className="absolute inset-0 overflow-hidden rounded-[19px] bg-white [backface-visibility:hidden]">
        <img src={item.src} alt={`${item.title}, coloured artwork`} loading="lazy" className="h-full w-full object-contain" />
      </span>
      <span className="absolute inset-0 overflow-hidden rounded-[19px] bg-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
        <img src={item.lineart} alt={`${item.title}, line art`} loading="lazy" className="h-full w-full object-contain" />
      </span>
    </motion.span>
  ) : (
    <img src={item.src} alt={item.title} loading="lazy" className="h-full w-full rounded-[19px] bg-white object-contain" />
  );

  return (
    <motion.button
      type="button"
      layout
      onClick={item.lineart ? onFlip : onOpen}
      className="group relative aspect-[3/4] min-w-0 overflow-hidden rounded-[24px] border-[5px] border-white bg-white p-1.5 text-left shadow-[0_12px_24px_-10px_rgba(23,26,61,.45)] outline outline-2 outline-[#171a3d] [perspective:1000px] focus-visible:outline-4 focus-visible:outline-fuchsia-600"
      whileHover={{ y: -10, rotate: index % 2 ? 1.5 : -1.5, scale: 1.025 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 260, damping: 19 }}
      aria-label={item.lineart ? `${flipped ? "Show coloured art for" : "Reveal hidden line art for"} ${item.title}` : `Open ${item.title}`}
    >
      {inner}
      <span className="pointer-events-none absolute inset-x-1.5 bottom-1.5 rounded-b-[19px] bg-gradient-to-t from-[#171a3d]/95 via-[#171a3d]/75 to-transparent px-3 pb-3 pt-8 text-sm font-bold capitalize text-white sm:text-base">
        {item.title}
      </span>
      {item.lineart && <span className="pointer-events-none absolute right-3 top-3 grid size-7 place-items-center rounded-full bg-white/90 text-xs font-black text-[#171a3d] shadow">?</span>}
    </motion.button>
  );
}

export default function LineartRevealSection() {
  const [active, setActive] = useState<ArtCollection | null>(null);
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [selected, setSelected] = useState<number | null>(null);
  const selectedItem = active && selected !== null ? active.items[selected] : null;

  useEffect(() => {
    if (selected === null || !active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowRight") setSelected((index) => index === null ? null : (index + 1) % active.items.length);
      if (event.key === "ArrowLeft") setSelected((index) => index === null ? null : (index - 1 + active.items.length) % active.items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, active]);

  const moveSelected = (direction: number) => {
    if (!active) return;
    setSelected((index) => index === null ? null : (index + direction + active.items.length) % active.items.length);
  };

  return (
    <section id="lineart" className="relative scroll-mt-24 overflow-hidden px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-fuchsia-700">A little art to play with</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-[#171a3d] md:text-6xl">Pick a card</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm font-medium text-[#333760] md:text-base">Choose a hand of cards to browse the different sides of my art.</p>
        </div>

        <div className={`relative mx-auto flex min-h-[250px] max-w-5xl items-center justify-center px-1 py-4 sm:min-h-[340px] md:min-h-[390px] ${active ? "gap-2 sm:gap-6 md:gap-8" : "gap-1 sm:gap-3 md:gap-5"}`}>
          {COLLECTIONS.map((collection, index) => {
            const selectedCard = active?.id === collection.id;
            return (
              <motion.button
                key={collection.id}
                type="button"
                onClick={() => { setActive(collection); setSelected(null); }}
                className="relative z-0 flex w-[clamp(76px,23vw,215px)] shrink-0 aspect-[3/4] flex-col overflow-hidden rounded-[22px] border-[5px] border-white p-1.5 text-left shadow-[0_16px_28px_-12px_rgba(23,26,61,.55)] outline outline-2 outline-[#171a3d] focus-visible:z-30 focus-visible:outline-4 focus-visible:outline-fuchsia-600 sm:rounded-[28px] sm:border-[7px] sm:p-2"
                style={{ backgroundColor: collection.color, zIndex: selectedCard ? 20 : index + 1 }}
                animate={{
                  rotate: active ? (selectedCard ? 0 : CARD_ANGLES[index] * 0.42) : CARD_ANGLES[index],
                  y: selectedCard ? -30 : active ? 3 : Math.abs(index - 1.5) * 4,
                  scale: selectedCard ? 1.08 : 1,
                }}
                whileHover={{ y: -18, scale: selectedCard ? 1.1 : 1.035, rotate: 0, zIndex: 25 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 230, damping: 19 }}
                aria-pressed={selectedCard}
              >
                <span className="pointer-events-none absolute inset-1.5 rounded-[15px] border-2 border-white/65 sm:inset-2 sm:rounded-[19px]" />
                <img src={collection.cover} alt="" className="h-[54%] w-full rounded-[15px] bg-white/15 object-cover sm:rounded-[19px]" />
                <span className="mt-2 flex flex-1 flex-col justify-between px-1.5 pb-1 text-center text-white sm:mt-3 sm:px-2">
                  <span className="text-[9px] font-black uppercase tracking-[0.1em] sm:text-xs sm:tracking-[0.18em]">{collection.count}</span>
                  <span className="text-[clamp(11px,2.6vw,24px)] font-black leading-tight sm:text-xl md:text-2xl">{collection.title}</span>
                  <span className="mx-auto grid size-6 place-items-center rounded-full border-2 border-white text-sm font-black sm:size-8">{index + 1}</span>
                </span>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {active && (
            <motion.div key={active.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.22 }}>
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#171a3d]/20 pb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-fuchsia-700">Your card is ready</p>
                  <h3 className="mt-1 text-3xl font-black text-[#171a3d] md:text-4xl">{active.title}</h3>
                  <p className="mt-1 text-sm font-medium text-[#333760]">{active.items.length} pieces in this hand</p>
                </div>
                <button type="button" onClick={() => { setActive(null); setSelected(null); }} className="inline-flex items-center gap-2 rounded-full border-2 border-[#171a3d] bg-white px-4 py-2 font-bold text-[#171a3d] shadow-[0_4px_0_#171a3d] transition hover:-translate-y-0.5">
                  <ArrowLeft className="size-4" /> Back to all cards
                </button>
              </div>

              {active.id === "digital-art" && (
                <motion.div className="mb-7 flex items-center gap-3 rounded-3xl border-2 border-[#171a3d] bg-[#fff7d6] p-3 shadow-[0_5px_0_#171a3d] sm:gap-4 sm:p-4" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <motion.img src="/assets/portfolio/demon-blob.gif" alt="Demon Blob mascot" className="size-14 shrink-0 object-contain sm:size-[76px]" animate={{ y: [0, -4, 0], rotate: [-4, 4, -4] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} />
                  <div className="min-w-0 flex-1">
                    <p className="font-black text-[#171a3d]">Psst… a few cards are hiding something.</p>
                    <p className="mt-1 text-sm font-medium text-[#333760]">Tap a coloured drawing with a <span className="font-black">?</span> to flip it over and reveal the line art.</p>
                  </div>
                  <motion.span className="hidden shrink-0 text-fuchsia-700 sm:block" animate={{ y: [0, 5, 0] }} transition={{ duration: 0.9, repeat: Infinity }}><MousePointer2 className="size-7" /></motion.span>
                </motion.div>
              )}

              <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {active.items.map((item, index) => (
                  <PlayingCard
                    key={item.id}
                    item={item}
                    index={index}
                    flipped={Boolean(flipped[item.id])}
                    onFlip={() => setFlipped((state) => ({ ...state, [item.id]: !state[item.id] }))}
                    onOpen={() => setSelected(index)}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selectedItem && selected !== null && active && (
          <motion.div className="fixed inset-0 z-[1300] flex items-center justify-center bg-[#171a3d]/90 p-4 backdrop-blur-lg" role="presentation" onClick={(event) => { if (event.target === event.currentTarget) setSelected(null); }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div role="dialog" aria-modal="true" aria-label={`${selectedItem.title} artwork`} className="relative flex h-[min(88vh,920px)] w-full max-w-6xl items-center justify-center rounded-3xl border-4 border-white bg-[#fbf8f1] p-4 shadow-2xl sm:p-8" initial={{ scale: 0.92, y: 22 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.94, y: 16 }}>
              <button type="button" onClick={() => setSelected(null)} aria-label="Back to cards" className="absolute left-3 top-3 z-10 inline-flex items-center gap-2 rounded-full bg-[#171a3d] px-4 py-3 text-sm font-bold text-white shadow-lg"><ArrowLeft className="size-4" /> Back to cards</button>
              <button type="button" onClick={() => setSelected(null)} aria-label="Close artwork" className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full bg-[#171a3d] text-white"><X className="size-5" /></button>
              <button type="button" onClick={() => moveSelected(-1)} aria-label="Previous artwork" className="absolute left-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white text-[#171a3d] shadow-lg"><ArrowLeft className="size-5" /></button>
              <motion.img key={selectedItem.src} src={selectedItem.src} alt={selectedItem.title} className="max-h-full max-w-full object-contain" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.2 }} />
              <button type="button" onClick={() => moveSelected(1)} aria-label="Next artwork" className="absolute right-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white text-[#171a3d] shadow-lg"><ArrowRight className="size-5" /></button>
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#171a3d] px-4 py-2 text-xs font-semibold capitalize text-white">{selectedItem.title} · {selected + 1} / {active.items.length}</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
