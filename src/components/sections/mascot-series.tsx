"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const CLIPS = [
  { title: "Five-star interaction", src: "/assets/portfolio/mascot-series/five-star-interaction.mp4", note: "Rating experience", featured: true },
  { title: "Delete", src: "/assets/portfolio/mascot-series/delete.mp4", note: "Delete confirmation" },
  { title: "Loading", src: "/assets/portfolio/mascot-series/loading.mp4", note: "Loading state" },
  { title: "Sign out", src: "/assets/portfolio/mascot-series/sign-out.mp4", note: "Sign-out flow" },
  { title: "Character interaction", src: "/assets/portfolio/mascot-series/character-interaction.mp4", note: "Character response" },
];

function ClipCard({ clip, index }: { clip: (typeof CLIPS)[number]; index: number }) {
  const cardRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = cardRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "120px 0px", threshold: 0.15 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (inView) void video.play().catch(() => undefined);
    else video.pause();
  }, [inView]);

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 35, rotate: index % 2 ? 2 : -2, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.07, type: "spring", stiffness: 140, damping: 20 }}
      whileHover={{ y: -8, rotate: index % 2 ? -1 : 1 }}
      className={`overflow-hidden rounded-[26px] border-2 border-[#171a3d] bg-[#fffdf8] p-3 text-[#171a3d] shadow-[7px_7px_0_#171a3d] ${clip.featured ? "lg:col-span-2" : ""}`}
    >
      <div className="relative overflow-hidden rounded-[18px] bg-[#171a3d]">
        <video
          ref={videoRef}
          src={clip.src}
          controls
          muted
          loop
          playsInline
          preload={inView ? "metadata" : "none"}
          aria-label={`${clip.title} mascot interaction recording`}
          className={`aspect-video w-full object-contain ${clip.featured ? "max-h-[440px]" : "max-h-[280px]"}`}
        />
      </div>
      <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-fuchsia-700">{clip.note}</p>
          <h3 className="mt-1 text-lg font-black md:text-xl">{clip.title}</h3>
        </div>
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#ffe066] text-xs font-black">{String(index + 1).padStart(2, "0")}</span>
      </div>
    </motion.article>
  );
}

export default function MascotSeriesSection() {
  return (
    <section id="mascot-series" className="relative scroll-mt-24 px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-fuchsia-700">Ani Living Spaces · Upcoming App Launch</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-[#171a3d] md:text-6xl">Mascot in motion</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#333760] md:text-base">
            I built this mascot for Ani Living Spaces for their upcoming app launch. These recordings show the character across key moments in the app.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CLIPS.map((clip, index) => <ClipCard key={clip.title} clip={clip} index={index} />)}
        </div>
      </div>
    </section>
  );
}
