import { currentlyWorkingIn } from "@/lib/content";

/** Figma: Home › "Frame 16" (2775:177) — 2-col image grid. */
export function CurrentlyWorking() {
  return (
    <section className="flex flex-col gap-8 px-gutter pb-section pt-gutter">
      <h2 className="text-lg font-normal">Currently working in…</h2>
      <div className="grid gap-8 md:grid-cols-2">
        {currentlyWorkingIn.map((item, i) => (
          <div key={i} aria-label={item.title} className="aspect-[784/399] rounded-lg bg-fg" />
        ))}
      </div>
    </section>
  );
}
