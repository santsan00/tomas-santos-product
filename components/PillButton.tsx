/** Figma: "buttons wrapper" / "Frame 21" — 25% white pill, 24px label. */
export function PillButton({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="inline-flex rounded-full bg-fill-strong px-8 py-6 text-lg transition-colors hover:bg-fg hover:text-bg"
    >
      {children}
    </a>
  );
}
