"use client";
import { useState } from "react";
import { currentRole, previousRoles } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

/** Figma: Home › "grid" (2802:145) — current role card + previous roles list. */
export function Work() {
  // Figma annotation on 2809:211: "hover on the previous position" → image follows the cursor.
  const [hover, setHover] = useState<{ x: number; y: number } | null>(null);

  return (
    <section id="work" className="flex flex-col gap-12 overflow-clip px-gutter py-section">
      <SectionHeading eyebrow="Work" />

      <article className="grid gap-8 rounded-lg bg-fill p-8 md:grid-cols-2">
        <div className="flex max-w-[480px] flex-col gap-2">
          <p className="text-base uppercase text-fg-muted">{currentRole.dates}</p>
          <h3 className="text-lg font-normal">{currentRole.title}</h3>
          <div className="flex flex-col gap-2 text-sm text-fg-muted">
            {currentRole.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
        <div className="aspect-[4/3] rounded-sm bg-placeholder" />
        {Array.from({ length: currentRole.images - 1 }, (_, i) => (
          <div key={i} className="aspect-video rounded-lg bg-placeholder" />
        ))}
      </article>

      <ul
        className="relative flex flex-col gap-12"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setHover((h) => (h ? { x: e.clientX - r.left, y: e.clientY - r.top } : h));
        }}
      >
        {previousRoles.map((role) => (
          <li
            key={role.company}
            onPointerEnter={(e) => {
              const r = e.currentTarget.parentElement!.getBoundingClientRect();
              setHover({ x: e.clientX - r.left, y: e.clientY - r.top });
            }}
            onPointerLeave={() => setHover(null)}
            className="grid max-w-[1600px] gap-x-6 gap-y-1 text-base md:grid-cols-4 md:gap-y-6"
          >
            <span className="uppercase text-fg-muted">{role.dates}</span>
            <span>{role.company}</span>
            <span>{role.role}</span>
            <p className="mt-2 text-sm text-fg-muted md:mt-0">{role.body}</p>
          </li>
        ))}
        <div
          aria-hidden
          className="pointer-events-none absolute hidden h-[294px] w-[392px] rounded-lg bg-placeholder transition-opacity duration-200 md:block"
          style={{
            opacity: hover ? 1 : 0,
            transform: `translate(${(hover?.x ?? 0) + 24}px, ${(hover?.y ?? 0) - 147}px)`,
            left: 0,
            top: 0,
          }}
        />
      </ul>
    </section>
  );
}
