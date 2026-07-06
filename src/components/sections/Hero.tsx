"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";

import BlurText from "@/components/BlurText";
import { SectionLink } from "@/components/ui/SectionLink";
import { SECTION_IDS, SITE } from "@/lib/site";

// Two faces of the group. Energy is the base layer (fully visible); the
// construction layer is clipped and revealed from the divider rightward.
const ENERGY_IMG = "/images/kahramanmarasturkiyegesturk-1.webp";
const CONSTRUCTION_IMG = "/images/awazaturkmenistan266arac-6kaliteli.webp";

const REST = 55; // resting split position (%) — both faces visible
const EASE_OUT = (t: number) => 1 - Math.pow(1 - t, 3);

export function Hero() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Pointer-driven split with smoothed (lerped) follow. Writes a single CSS
  // var (--p) that drives BOTH the clip-path and the divider position, so they
  // stay perfectly in sync. No React state per frame.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const write = (p: number) => {
      section.style.setProperty("--p", `${p}%`);
    };

    // Reduced motion / SSR fallback already sets 55%; nothing to animate.
    if (reduced) {
      write(REST);
      return;
    }

    const coarse =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches;

    let cur = REST;
    let target = REST;
    let raf = 0;
    let startT = 0;

    const onMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      target = Math.max(0, Math.min(1, x)) * 100;
    };
    const onLeave = () => {
      target = REST;
    };

    if (!coarse) {
      section.addEventListener("pointermove", onMove);
      section.addEventListener("pointerleave", onLeave);
    }

    const loop = (t: number) => {
      if (!startT) startT = t;
      if (coarse) {
        // Touch: no pointer — gentle infinite sweep so it feels alive.
        const elapsed = (t - startT) / 1000;
        target = REST + 5 * Math.sin(elapsed * 0.6);
      }
      cur += (target - cur) * 0.12; // smooth follow, never snaps
      write(Math.max(0, Math.min(100, cur)));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id={SECTION_IDS.hero}
      style={{ "--p": `${REST}%` } as CSSProperties}
      className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-bg-dark text-on-dark"
    >
      {/* Base layer — ENERGY (left of the divider) */}
      <div className="absolute inset-0 -z-20">
        <Image
          src={ENERGY_IMG}
          alt="Glomer — güneş enerji santrali (GES Türk, Kahramanmaraş)"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Top layer — CONSTRUCTION, revealed right of the divider via clip-path */}
      <div
        className="absolute inset-0 -z-10"
        style={{ clipPath: "inset(0 0 0 var(--p))" }}
      >
        <Image
          src={CONSTRUCTION_IMG}
          alt="Glomer — inşaat projesi (Awaza, Türkmenistan)"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Central scrim for legibility over both images */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 50% 50%, rgba(10,14,13,0.72) 0%, rgba(10,14,13,0.4) 55%, rgba(10,14,13,0.12) 100%)",
        }}
      />

      {/* Divider line at --p (emerald, soft glow). Driven by the same --p var
          as the clip-path so the two never desync. */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 bottom-0 z-0 w-[2px] -translate-x-1/2 bg-emerald-bright"
        style={{
          left: "var(--p)",
          boxShadow: "0 0 12px 1px rgba(46,204,143,0.6)",
        }}
      />

      {/* Centered content */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
        <Entrance reduced={reduced} delay={0}>
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-emerald-bright">
            {SITE.foundedYear}&apos;den bu yana
          </p>
        </Entrance>

        {/* H1 — BlurText reveal (once). Semantic h1 kept for a11y. */}
        <div className="mt-5">
          {reduced ? (
            <h1 className="text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
              {SITE.tagline}
            </h1>
          ) : (
            <>
              <h1 className="sr-only">{SITE.tagline}</h1>
              <div aria-hidden>
                <BlurText
                  text={SITE.tagline}
                  animateBy="words"
                  delay={70}
                  stepDuration={0.3}
                  easing={EASE_OUT}
                  className="justify-center text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
                />
              </div>
            </>
          )}
        </div>

        <Entrance reduced={reduced} delay={0.5}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-on-dark-muted">
            İnşaat ve yenilenebilir enerjide kökleri {SITE.foundedYear}&apos;e
            uzanan bir şirketler grubu.
          </p>
        </Entrance>

        <Entrance reduced={reduced} delay={0.65}>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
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
        </Entrance>
      </div>
    </section>
  );
}

/** One-shot entrance on mount (fade + rise). Static under reduced motion. */
function Entrance({
  children,
  delay,
  reduced,
}: {
  children: React.ReactNode;
  delay: number;
  reduced: boolean | null;
}) {
  if (reduced) return <>{children}</>;
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
