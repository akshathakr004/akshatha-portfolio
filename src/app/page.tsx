"use client";

import React from "react";
import SmoothScroll from "@/components/smooth-scroll";
import { cn } from "@/lib/utils";
import AnimatedBackground from "@/components/animated-background";
import SkillsSection from "@/components/sections/skills";
import ExperienceSection from "@/components/sections/experience";
import ProjectsSection from "@/components/sections/projects";
import LineartRevealSection from "@/components/sections/lineart-reveal";
import RiveMascotSection from "@/components/sections/rive-mascot";
import CursorsShowcaseSection from "@/components/sections/cursors-showcase";
import ContactSection from "@/components/sections/contact";
import HeroSection from "@/components/sections/hero";

function MainPage() {
  return (
    <SmoothScroll>
      <AnimatedBackground />
      <main
        className={cn(
          "bg-gradient-to-b from-[#18d9f5] via-[#b9f6ff] to-[#7fe08a] text-[#171a3d] canvas-overlay-mode"
        )}
      >
        <HeroSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <LineartRevealSection />
        <RiveMascotSection />
        <CursorsShowcaseSection />
        <ContactSection />
      </main>
    </SmoothScroll>
  );
}

export default MainPage;
