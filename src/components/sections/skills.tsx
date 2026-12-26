import SectionWrapper from "../ui/section-wrapper";

export default function SkillsSection() {
  return (
    <SectionWrapper
      id="skills"
      aria-label="Interactive design keyboard"
      className="flex min-h-[100svh] w-full flex-col items-center px-4 pt-24 text-center"
    >
      <div className="pointer-events-none relative z-10 max-w-xl rounded-2xl bg-white/75 px-5 py-3 text-[#171a3d] shadow-sm backdrop-blur-sm">
        <h2 className="text-lg font-bold sm:text-xl">Explore my design skills</h2>
        <p className="mt-1 text-sm">Hover or tap a key, or press its matching key on your keyboard.</p>
      </div>
    </SectionWrapper>
  );
}
