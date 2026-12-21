import { contact, site } from "@/lib/content";
import { PillButton } from "./PillButton";

/** Figma: Home › "grid" (2809:212). */
export function Contact() {
  return (
    <section id="contact" className="flex flex-col items-center gap-12 px-gutter py-section pb-[200px]">
      <h2 className="text-center text-xl font-normal">{contact.title}</h2>
      <PillButton href={site.linkedin}>{contact.cta}</PillButton>
    </section>
  );
}
