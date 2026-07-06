import { SectionLink } from "@/components/ui/SectionLink";
import { SITE, SECTION_IDS } from "@/lib/site";

/**
 * #hero — dark, full-viewport opener.
 *
 * SKELETON. The heavy hero effect (Three.js, mobile-lite variant) lands in a
 * later prompt and mounts into `[data-hero-canvas]`. For now a flat image
 * slot stands in for the background so the layout and type are reviewable.
 */
export function Hero() {
  return (
    <section
      id={SECTION_IDS.hero}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-bg-dark text-on-dark"
    >
      {/* Background media slot — replace with real hero art / WebGL canvas. */}
      <div
        data-hero-canvas
        aria-hidden
        className="absolute inset-0 -z-10 opacity-40"
      >
        {/* TODO(next): Three.js hero canvas here; low-cost variant on mobile. */}
        <div className="grid h-full w-full place-items-center bg-[#0d1512] font-mono text-xs text-on-dark-muted">
          /public/images/hero.jpg · 16:9 · (arka plan / WebGL yuvası)
        </div>
      </div>
      {/* Legibility scrim over the media. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-bg-dark/70 via-bg-dark/50 to-bg-dark"
      />

      <div className="container-page py-32">
        <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-emerald-bright">
          {SITE.foundedYear}&apos;den bu yana
        </p>
        <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
          {SITE.tagline}
        </h1>
        {/* TODO(next): finalize hero subhead copy. */}
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-on-dark-muted">
          İnşaat ve yenilenebilir enerjide kökleri {SITE.foundedYear}&apos;e
          uzanan bir şirketler grubu. [Alt başlık metni sonraki adımda
          netleşecek.]
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <SectionLink
            sectionId="projects"
            className="inline-flex h-12 items-center justify-center rounded-md bg-emerald px-7 text-sm font-medium text-white transition-colors hover:bg-emerald-bright"
          >
            Projelerimiz
          </SectionLink>
          <SectionLink
            sectionId="contact"
            className="inline-flex h-12 items-center justify-center rounded-md border border-hairline-dark px-7 text-sm font-medium text-on-dark transition-colors hover:border-emerald-bright hover:text-emerald-bright"
          >
            İletişime Geçin
          </SectionLink>
        </div>
      </div>
    </section>
  );
}
