"use client";

import { type CSSProperties } from "react";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { cn } from "@/lib/utils";

const DESIGN_TOOLS: { label: string; color: string; icon?: string; mark?: string }[] = [
  { label: "Figma", icon: "figma", color: "#F24E1E" },
  { label: "Photoshop", icon: "adobephotoshop", color: "#31A8FF" },
  { label: "Illustrator", icon: "adobeillustrator", color: "#FF9A00" },
  { label: "InDesign", icon: "adobeindesign", color: "#FF3366" },
  { label: "Premiere Pro", icon: "adobepremierepro", color: "#9999FF" },
  { label: "Canva", icon: "canva", color: "#00C4CC" },
  { label: "Rive", icon: "rive", color: "#A974FF" },
  { label: "Krita", icon: "krita", color: "#3BABFF" },
  { label: "Claude", icon: "claude", color: "#D97757" },
  { label: "OpenAI Codex", icon: "openai", color: "#10A37F" },
  { label: "ArtStation", icon: "artstation", color: "#13AFF0" },
  { label: "VN Editor", mark: "VN", color: "#5D5FEF" },
  { label: "Jitter", mark: "J", color: "#F7B500" },
];

const SkillsSection = () => (
  <SectionWrapper id="skills" className="flex min-h-screen w-full flex-col justify-center py-24">
    <SectionHeader
      id="skills"
      title="Design Tools"
      desc="Tools I use to design, illustrate, and prototype"
      className="static mb-14"
    />
    <ul className="mx-auto grid w-full max-w-5xl grid-cols-2 gap-3 px-4 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
      {DESIGN_TOOLS.map((tool) => (
        <li
          key={tool.label}
          style={{ "--skill": tool.color } as CSSProperties}
          className={cn(
            "group relative flex min-h-32 flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-border/60 bg-secondary/20 p-5 backdrop-blur-sm",
            "transition-[transform,border-color,background-color,box-shadow] duration-300",
            "hover:-translate-y-1 hover:border-[var(--skill)] hover:bg-secondary/40 hover:shadow-[0_10px_40px_-12px_var(--skill)]"
          )}
        >
          <span aria-hidden style={{ background: "var(--skill)" }} className="pointer-events-none absolute -top-6 h-16 w-16 rounded-full opacity-25 blur-2xl transition-opacity duration-300 group-hover:opacity-70" />
          {tool.icon ? (
            <img
              src={`https://cdn.simpleicons.org/${tool.icon}/${tool.color.replace("#", "")}`}
              alt=""
              width={44}
              height={44}
              loading="lazy"
              className="relative size-9 object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-110 md:size-11"
            />
          ) : (
            <span className="relative flex size-10 items-center justify-center rounded-xl bg-[var(--skill)] text-lg font-black text-slate-950 md:size-11">{tool.mark}</span>
          )}
          <span className="relative text-center text-xs font-medium text-foreground/80 transition-colors group-hover:text-foreground md:text-sm">{tool.label}</span>
        </li>
      ))}
    </ul>
  </SectionWrapper>
);

export default SkillsSection;
