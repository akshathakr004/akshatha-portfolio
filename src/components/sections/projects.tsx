"use client";

import React, { useEffect, useState } from "react";
import { ExternalLink, BookOpen, Sparkles, X } from "lucide-react";
import CursorsShowcaseSection from "./cursors-showcase";

type WorkItem = {
  id: string;
  title: string;
  category: string;
  year: string;
  role: string;
  thumbnail?: string;
  gallery?: string[];
  prototypeUrl?: string;
  accent: string;
  summary: string;
  details: string[];
  links?: { label: string; href: string }[];
};

const WORKS: WorkItem[] = [
  {
    id: "rootly",
    title: "ROOTLY — Smart Plant Care App & Pod",
    category: "UI/UX Design",
    year: "2026",
    role: "UI/UX Designer & Design System Creator",
    thumbnail: "/assets/portfolio/rootly-cover.png",
    prototypeUrl: "https://www.figma.com/proto/zKIdY25FxmTj5w4wCEH6lG/rootly-jury?node-id=1-246&starting-point-node-id=1%3A246&show-proto-sidebar=1",
    accent: "#6fd3ff",
    summary:
      "Rootly pairs a Bluetooth soil sensor Pod with a friendly plant-care app. The case study follows the product from the care problem and visual system through the key setup and plant-care flows.",
    details: [
      "Problem: Plant owners need clearer guidance than a calendar reminder when deciding whether a plant needs water.",
      "Approach: Pair a Bluetooth soil Pod with a playful interface that presents moisture readings alongside approachable care guidance.",
      "Design system: Reusable color, radius, sizing, stroke, shadow, component variant, and state definitions.",
      "Core flows: Pod pairing, plant avatar selection, adding a plant, and viewing its first moisture reading.",
    ],
    links: [
      {
        label: "View Rootly Prototype",
        href: "https://www.figma.com/proto/zKIdY25FxmTj5w4wCEH6lG/rootly-jury?node-id=1-246&starting-point-node-id=1%3A246&show-proto-sidebar=1",
      },
    ],
  },
  {
    id: "demon-blob-cursors",
    title: "Demon Blob Cursor Pack",
    category: "Illustration & Interaction Design",
    year: "2025",
    role: "Illustrator & Interaction Designer",
    thumbnail: "/assets/portfolio/demon-blob-cursor-pack.png",
    gallery: ["/assets/portfolio/demon-blob.gif"],
    accent: "#f7a6e8",
    summary:
      "A character-led custom cursor pack featuring the Demon Blob illustration and an animated cursor preview.",
    details: [
      "Created the original Demon Blob character artwork for a custom cursor concept.",
      "Presented the cursor design as an animated GIF and interactive desktop preview.",
    ],
  },
  {
    id: "glow-of-reminiscence",
    title: "The Glow of Reminiscence",
    category: "Book Editing & Publication Design",
    year: "June 2025",
    role: "Freelance Book Editor & Publication Designer",
    thumbnail: "/assets/portfolio/glow-of-reminiscence-cover.jpg",
    accent: "#ffe066",
    summary:
      "Full editorial, cover design, interior page layout, typesetting, and print production management — producing hundreds of copies for library distribution.",
    details: [
      "Edited and proofread complete book content with careful typographic pacing.",
      "Designed the front/back cover and cohesive interior page layouts in InDesign.",
      "Managed print-ready pre-press files, vendor coordination, and final delivery.",
    ],
    links: [
      {
        label: "View on Behance",
        href: "https://www.behance.net/gallery/260495753/The-Glow-of-Reminiscence-Book-Cover-Design",
      },
    ],
  },
];

export default function ProjectsSection() {
  const [selected, setSelected] = useState<WorkItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selected]);

  return (
    <section id="projects" className="relative py-20 px-4 scroll-mt-24">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border-4 border-[#171a3d] bg-[#7ee8a2] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#171a3d] shadow-[0_4px_0_#171a3d]">
            <Sparkles className="w-3.5 h-3.5" /> Selected Work
          </span>
          <h2 className="mt-4 text-4xl md:text-6xl font-bold text-[#ff4fe3] [paint-order:stroke_fill] [-webkit-text-stroke:6px_#171a3d]">
            Work &amp; Case Studies
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {WORKS.map((item) => (
            <div
              key={item.id}
              className="rounded-[28px] border-4 border-[#171a3d] bg-white shadow-[8px_8px_0_#171a3d] overflow-hidden grid md:grid-cols-12"
            >
              <div
                className={`relative flex items-center justify-center overflow-hidden border-b-4 border-[#171a3d] md:col-span-4 md:border-b-0 md:border-r-4 ${item.id === "rootly" ? "min-h-[180px] md:min-h-[220px]" : "min-h-[260px]"}`}
                style={{ backgroundColor: item.accent }}
              >
                {item.thumbnail ? (
                  item.id === "rootly" ? (
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="h-full w-full object-contain p-7"
                    />
                  ) : (
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="w-full h-full group cursor-pointer"
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.02] ${item.id === "rootly" ? "object-contain p-7" : "object-cover"}`}
                    />
                  </button>
                  )
                ) : (
                  <div className="p-8 text-center flex flex-col items-center gap-3 text-[#171a3d]">
                    <div className="w-20 h-20 rounded-2xl border-4 border-[#171a3d] bg-white shadow-[0_6px_0_#171a3d] flex items-center justify-center">
                      <BookOpen className="w-10 h-10" strokeWidth={2.5} />
                    </div>
                    <span className="font-bold text-lg">Published Book</span>
                    <span className="text-xs font-bold bg-white border-[3px] border-[#171a3d] rounded-full px-3 py-0.5">
                      Hundreds of Copies Printed
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-between gap-5 p-7 text-[#171a3d] md:col-span-8 md:p-9">
                <div>
                  <span
                    className="inline-block rounded-full border-[3px] border-[#171a3d] px-3 py-0.5 text-xs font-bold mb-3"
                    style={{ backgroundColor: item.accent }}
                  >
                    {item.category} · {item.year}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2">{item.title}</h3>
                  <p className="text-xs font-bold text-[#4d3fa6] mb-3">{item.role}</p>
                  <p className="mb-4 text-base leading-relaxed text-[#2e325c]">{item.summary}</p>
                  <ul className="ml-4 list-disc space-y-2 text-sm font-medium text-[#2e325c]">
                    {item.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                  {item.prototypeUrl && (
                    <div className="mt-5 overflow-hidden rounded-2xl border-2 border-[#171a3d] bg-[#f5f4ff] p-2 shadow-[0_4px_0_#171a3d]">
                      <p className="px-2 pb-2 pt-1 text-sm font-bold">Try the interactive prototype</p>
                      <div className="aspect-[16/10] overflow-hidden rounded-xl bg-white">
                        <iframe
                          title="Rootly interactive Figma prototype"
                          src={`https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(item.prototypeUrl)}`}
                          className="h-full w-full"
                          allowFullScreen
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-3">
                  {item.links?.map((lnk) => (
                    <a
                      key={lnk.href}
                      href={lnk.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border-4 border-[#171a3d] bg-[#ffc400] px-5 py-2.5 text-sm font-bold text-[#171a3d] shadow-[0_5px_0_#171a3d] hover:-translate-y-0.5 transition"
                    >
                      {lnk.label} <ExternalLink className="w-4 h-4" />
                    </a>
                  ))}
                  {item.gallery && (
                    <button
                      type="button"
                      onClick={() => setSelected(item)}
                      className="inline-flex items-center gap-2 rounded-full border-4 border-[#171a3d] bg-white px-5 py-2.5 text-sm font-bold text-[#171a3d] shadow-[0_5px_0_#171a3d] hover:-translate-y-0.5 transition"
                    >
                      {item.id === "demon-blob-cursors" ? "Preview Cursors" : "View Screens"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://www.behance.net/akshathkrishna6"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-4 border-[#171a3d] bg-[#ffc400] px-6 py-3 text-sm font-bold text-[#171a3d] shadow-[0_5px_0_#171a3d] hover:-translate-y-0.5 transition"
          >
            View other projects on Behance <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {selected && (
          <div
            className="fixed inset-0 z-50 bg-[#171a3d]/80 backdrop-blur-sm flex items-center justify-center p-4"
            role="presentation"
            onClick={() => setSelected(null)}
          >
            <div
              className="relative w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-[28px] border-4 border-[#171a3d] bg-white shadow-[10px_10px_0_#171a3d] p-6 md:p-8"
              role="dialog"
              aria-modal="true"
              aria-label={`${selected.title} preview`}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close gallery"
                className="absolute top-4 right-4 w-11 h-11 rounded-full border-4 border-[#171a3d] bg-[#ff8b8b] text-[#171a3d] shadow-[0_4px_0_#171a3d] flex items-center justify-center"
              >
                <X className="w-5 h-5" strokeWidth={3} />
              </button>
              {selected.id === "demon-blob-cursors" ? (
                <CursorsShowcaseSection />
              ) : (
                <>
                  <h3 className="mb-4 pr-12 text-2xl font-bold text-[#171a3d]">{selected.title}</h3>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {selected.gallery?.map((src, i) => (
                      <img key={i} src={src} alt={`${selected.title} screen ${i + 1}`} className="h-56 w-full rounded-2xl border-4 border-[#171a3d] object-cover shadow-[0_4px_0_#171a3d]" />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
