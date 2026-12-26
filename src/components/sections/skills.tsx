"use client";

import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";

const PRACTICE = [
  ["01", "UI / UX design", "Product flows, interface design, and interactive prototypes."],
  ["02", "Illustration", "Character art, visual storytelling, and original artwork."],
  ["03", "Publication & motion", "Editorial layouts, print design, and animated experiences."],
] as const;

export default function SkillsSection() {
  return (
    <SectionWrapper id="skills" className="flex min-h-[70vh] w-full flex-col justify-center px-4 py-24">
      <SectionHeader id="skills" title="Creative Practice" desc="" className="static mb-12" />
      <div className="mx-auto grid w-full max-w-5xl gap-4 md:grid-cols-3">
        {PRACTICE.map(([number, title, description]) => (
          <article key={number} className="rounded-3xl border-2 border-[#171a3d] bg-white p-6 text-[#171a3d] shadow-[6px_6px_0_#171a3d] md:p-7">
            <span className="text-sm font-black text-[#a341e2]">{number}</span>
            <h3 className="mt-4 text-xl font-bold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#42466f]">{description}</p>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
