import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { CurrentlyWorking } from "@/components/CurrentlyWorking";
import { Dock } from "@/components/Dock";
import { Header } from "@/components/Header";
import { Highlights } from "@/components/Highlights";
import { Work } from "@/components/Work";

/** Figma: V1 Layout › V2 › Home (2772:17). */
export default function Home() {
  return (
    <main className="mx-auto max-w-[1728px]">
      <Header />
      <CurrentlyWorking />
      <Highlights />
      <About />
      <Work />
      <Contact />
      <Dock />
    </main>
  );
}
