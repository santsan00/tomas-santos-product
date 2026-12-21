import { nav, site, timeline } from "@/lib/content";
import { Clock } from "./Clock";

/** Figma: Home › "about" (2772:19) — top bar, intro and timeline. */
export function Header() {
  return (
    <header id="top" className="flex min-h-[480px] flex-col px-gutter py-gutter">
      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-2 text-base leading-5 tracking-[-0.15px] text-fg-muted">
        <p className="flex flex-wrap gap-x-2">
          <span className="whitespace-nowrap uppercase">{site.name}:</span>
          <span>{site.tagline}</span>
        </p>
        <nav className="flex items-center gap-8 uppercase md:gap-[80px]">
          <span className="hidden sm:inline">
            <Clock timeZone={site.timeZone} />
          </span>
          {nav.map((item) => (
            <a key={item.label} href={item.href} className="transition-colors hover:text-fg">
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="grid flex-1 gap-x-8 gap-y-12 pt-24 md:grid-cols-2 md:pt-0">
        <h1 className="max-w-[800px] self-start text-lg font-normal md:mt-[148px] md:text-xl">{site.intro}</h1>
        <ul className="self-end text-base">
          {timeline.map((row) => (
            <li key={row.year} className="grid grid-cols-[80px_1fr] gap-x-4 py-2 sm:grid-cols-[80px_1fr_254px]">
              <span className="opacity-75">{row.year}</span>
              <span>{row.company}</span>
              <span className="col-start-2 text-fg-muted sm:col-start-auto">{row.role}</span>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
