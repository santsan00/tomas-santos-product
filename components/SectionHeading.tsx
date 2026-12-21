/** Figma: "Frame 17" — eyebrow + statement, max 800px. */
export function SectionHeading({ eyebrow, title }: { eyebrow: string; title?: string }) {
  return (
    <div className="flex w-full max-w-[800px] flex-col gap-2">
      <p className="text-lg uppercase text-fg-muted">{eyebrow}</p>
      {title && <h2 className="text-lg font-normal md:text-xl">{title}</h2>}
    </div>
  );
}
