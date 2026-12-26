"use client";

import React from "react";
import { Mail, ExternalLink, FileDown, Phone } from "lucide-react";
import { config } from "@/data/config";

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-24 px-4 scroll-mt-24">
      <div className="max-w-4xl mx-auto">
        <div className="rounded-3xl border border-white/15 bg-slate-950/75 backdrop-blur-xl p-8 md:p-12 text-center shadow-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-lime-300/40 bg-lime-300/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-lime-300">
            Let&apos;s Connect
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-black tracking-tight bg-gradient-to-r from-sky-300 via-pink-400 to-lime-300 bg-clip-text text-transparent">
            Get in Touch
          </h2>
          <p className="mt-3 text-slate-300 max-w-lg mx-auto text-sm md:text-base">
            Open to Visual Communication, UI/UX, Graphic Design, and Motion Design opportunities.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${config.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-sky-300 transition"
            >
              <Mail className="w-4 h-4" /> {config.email}
            </a>
            <a
              href={config.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full bg-lime-300 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-lime-200 transition"
            >
              <FileDown className="w-4 h-4" /> Download Resume
            </a>
            <a
              href={config.social.behance}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-pink-400/50 bg-pink-400/10 px-6 py-3 text-sm font-semibold text-pink-200 hover:bg-pink-400/20 transition"
            >
              Behance <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="mt-5 text-xs text-slate-400 flex items-center justify-center gap-2">
            <Phone className="w-3.5 h-3.5" /> {config.phone}
          </div>
        </div>

        <footer className="mt-12 text-center text-xs text-slate-400 space-y-1">
          <p>© 2026 {config.author}. Built with verified resume &amp; creative assets.</p>
          <p>
            3D keyboard &amp; base layout adapted from{" "}
            <a
                href="https://github.com/akshathakr004/akshatha-portfolio"
              target="_blank"
              rel="noreferrer"
              className="underline text-sky-300 hover:text-sky-200"
            >
                akshathakr004/akshatha-portfolio
            </a>{" "}
            (MIT License).
          </p>
        </footer>
      </div>
    </section>
  );
}
