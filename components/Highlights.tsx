import Image from "next/image";
import { highlights } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

/**
 * Figma: Home › "grid" (2775:157) — scattered "app icon" shortcuts.
 * Desktop keeps the Figma positions (as % of the 1680px row); mobile stacks them.
 */
const positions = [
  { left: "9.94%", top: 139 },
  { left: "42.8%", top: 187 },
  { left: "75.9%", top: 99 },
];

export function Highlights() {
  return (
    <section className="flex flex-col gap-12 overflow-clip px-gutter py-section">
      <SectionHeading eyebrow={highlights.eyebrow} title={highlights.title} />
      <div className="flex flex-wrap justify-center gap-12 md:relative md:block md:h-[640px]">
        {highlights.shortcuts.map((s, i) => (
          <div
            key={i}
            className="flex flex-col items-center gap-2 md:absolute"
            style={{ left: positions[i].left, top: positions[i].top }}
          >
            {s.kind === "icon" ? (
              <>
                <div className="flex size-[160px] items-center justify-center rounded-lg bg-fill p-4 transition-transform hover:-translate-y-1">
                  <Image src="/images/folder.png" alt="" width={90} height={92} />
                </div>
                <p className="w-[200px] text-center text-base">{s.title}</p>
              </>
            ) : (
              <>
                <div className="size-[240px] rounded-lg bg-fill p-1 transition-transform hover:-translate-y-1">
                  <div className="size-full rounded-md bg-placeholder" />
                </div>
                <div className="flex w-[240px] flex-col gap-1">
                  <p className="text-sm">{s.title}</p>
                  {s.subtitle && <p className="text-xs text-fg-muted">{s.subtitle}</p>}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
