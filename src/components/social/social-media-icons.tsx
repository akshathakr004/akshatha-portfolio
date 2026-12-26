"use client";

import { useInView } from "motion/react";
import React, { useRef } from "react";
import { Button } from "../ui/button";
import { SiArtstation, SiBehance, SiGithub, SiLinkedin } from "react-icons/si";
import { config } from "@/data/config";
import Link from "next/link";

const BUTTONS = [
  {
    name: "Github",
    href: config.social.github,
    icon: <SiGithub size={"24"} color={"#0f172a"} />,
  },
  {
    name: "LinkedIn",
    href: config.social.linkedin,
    icon: <SiLinkedin size={"24"} color={"#0f172a"} />,
  },
  {
    name: "Behance",
    href: config.social.behance,
    icon: <SiBehance size={"24"} color={"#0f172a"} />,
  },
  {
    name: "ArtStation",
    href: config.social.artstation,
    icon: <SiArtstation size={"24"} color={"#0f172a"} />,
  },
];

const SocialMediaButtons = () => {
  const ref = useRef<HTMLDivElement>(null);
  const show = useInView(ref, { once: true });
  return (
    <div ref={ref} className="z-10">
      {show &&
        BUTTONS.map((button) => (
          <Link href={button.href} key={button.name} target="_blank">
            <Button variant={"ghost"} aria-label={button.name} className="rounded-full border border-slate-700 bg-white text-slate-950 hover:bg-slate-100">{button.icon}</Button>
          </Link>
        ))}
    </div>
  );
};

export default SocialMediaButtons;
