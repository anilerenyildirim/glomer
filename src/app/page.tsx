import { Hakkimizda } from "@/components/sections/Hakkimizda";
import { Hero } from "@/components/sections/Hero";
import { Iletisim } from "@/components/sections/Iletisim";
import { Projeler } from "@/components/sections/Projeler";
import { Sirketler } from "@/components/sections/Sirketler";

/**
 * Single-page home. Sections in on-page order; each owns its own <section id>.
 * Nav anchors and footer links scroll to these ids.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Hakkimizda />
      <Projeler />
      <Sirketler />
      <Iletisim />
    </>
  );
}
