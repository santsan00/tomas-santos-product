import { about } from "@/lib/content";
import { HalftonePortrait } from "./HalftonePortrait";
import { PillButton } from "./PillButton";
import { SectionHeading } from "./SectionHeading";

/** Figma: Home › "grid" (2812:76) — halftone portrait behind the about teaser. */
export function About() {
  return (
    <section id="about" className="relative flex flex-col gap-12 overflow-clip px-gutter py-section">
      <HalftonePortrait className="pointer-events-none absolute inset-0 size-full hidden md:block" />
      <div className="relative">
        <SectionHeading eyebrow={about.eyebrow} title={about.title} />
      </div>
      <div className="relative">
        <PillButton href="#about">{about.cta}</PillButton>
      </div>
    </section>
  );
}
