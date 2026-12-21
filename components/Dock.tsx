"use client";
import { useEffect, useState } from "react";

/**
 * Figma: component "Menu" (2774:34) with "Link" variants (State=Default/Active, 2774:64).
 * Fixed glass dock; the active dot follows the section in view.
 */
const links = [
  { id: "top", label: "Home" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export function Dock() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 gap-4 rounded-lg bg-dock px-4 pb-2 pt-4 backdrop-blur-[50px] max-sm:scale-75 max-sm:origin-bottom"
    >
      {links.map((l) => (
        <a key={l.id} href={`#${l.id}`} title={l.label} aria-label={l.label} className="group flex h-[88px] w-[80px] flex-col items-center justify-between">
          <span className="size-[80px] rounded-sm bg-[#ffffff80] shadow-[0_2px_4px_#0000001a] backdrop-blur-[50px] transition-transform group-hover:-translate-y-1" />
          <span className={`size-1 rounded-full bg-fg transition-opacity ${active === l.id ? "opacity-100" : "opacity-0"}`} />
        </a>
      ))}
    </nav>
  );
}
