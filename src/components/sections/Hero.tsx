"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";

import BlurText from "@/components/BlurText";
import { SectionLink } from "@/components/ui/SectionLink";
import { SECTION_IDS, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

// Two faces of the group. Energy is the base layer; construction is revealed
// via clip-path. On mobile they crossfade instead.
const ENERGY_IMG = "/images/kahramanmarasturkiyegesturk-1.webp";
const CONSTRUCTION_IMG = "/images/awazaturkmenistan5yildizligemitatilkoyu-1.webp";

const REST = 55; // resting split position (%)
const EASE_OUT = (t: number) => 1 - Math.pow(1 - t, 3);

type Mode = "split" | "crossfade" | "static";

export function Hero() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<Mode>("split");

  // Decide interaction mode once (deferred so we don't setState in the effect
  // body synchronously). Desktop fine-pointer = split; touch = crossfade;
  // reduced-motion = static single image.
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      if (reduced) {
        setMode("static");
        return;
      }
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      setMode(coarse ? "crossfade" : "split");
    });
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  // Split mode: pointer X drives --p with a smoothed (lerped) follow. A single
  // CSS var drives BOTH the clip-path and the divider so they stay in sync.
  // Intuitive direction: moving toward a side grows THAT side's image.
  useEffect(() => {
    if (mode !== "split") return;
    const section = sectionRef.current;
    if (!section) return;

    let cur = REST;
    let target = REST;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      target = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)) * 100;
    };
    const onLeave = () => {
      target = REST;
    };

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);

    const loop = () => {
      cur += (target - cur) * 0.12; // smooth follow, never snaps
      section.style.setProperty("--p", `${Math.max(0, Math.min(100, cur))}%`);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, [mode]);

  const showConstruction = mode !== "static";

  return (
    <section
      ref={sectionRef}
      id={SECTION_IDS.hero}
      style={{ "--p": `${REST}%` } as CSSProperties}
      className="relative isolate flex min-h-[100dvh] items-center justify-center overflow-hidden bg-bg-dark text-on-dark"
    >
      {/* Base layer — ENERGY */}
      <div className={cn("absolute inset-0 -z-20", mode === "crossfade" && "hero-kenburns")}>
        <Image
          src={ENERGY_IMG}
          alt="Glomer — güneş enerji santrali (GES Türk, Kahramanmaraş)"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Top layer — CONSTRUCTION.
          split: clip so it fills [0, --p] and grows toward the cursor.
          crossfade: opacity loop + Ken Burns. */}
      {showConstruction && (
        <div
          className={cn(
            "absolute inset-0 -z-10",
            mode === "crossfade" && "hero-crossfade-top hero-kenburns",
          )}
          style={
            mode === "split"
              ? { clipPath: "inset(0 calc(100% - var(--p)) 0 0)" }
              : undefined
          }
        >
          <Image
            src={CONSTRUCTION_IMG}
            alt="Glomer — 5 yıldızlı gemi temalı otel (Awaza, Türkmenistan)"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      )}

      {/* Central scrim for legibility over both images */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 50% 50%, rgba(10,14,13,0.72) 0%, rgba(10,14,13,0.4) 55%, rgba(10,14,13,0.12) 100%)",
        }}
      />

      {/* Divider line (split only), tracks the same --p var */}
      {mode === "split" && (
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 bottom-0 z-0 w-[2px] -translate-x-1/2 bg-emerald-bright"
          style={{
            left: "var(--p)",
            boxShadow: "0 0 12px 1px rgba(46,204,143,0.6)",
          }}
        />
      )}

      {/* Centered content */}
      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-6 text-center">
        <Entrance reduced={reduced} delay={0}>
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-emerald-bright">
            {SITE.foundedYear}&apos;den bu yana
          </p>
        </Entrance>

        {/* H1 — BlurText reveal (once). Semantic h1 kept for a11y. */}
        <div className="mt-5">
          {reduced ? (
            <h1 className="text-[clamp(2.25rem,7vw,4.5rem)] font-semibold leading-[1.05] tracking-tight">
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
                  className="justify-center text-[clamp(2.25rem,7vw,4.5rem)] font-semibold leading-[1.05] tracking-tight"
                />
              </div>
            </>
          )}
        </div>

        <Entrance reduced={reduced} delay={0.5}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-on-dark-muted sm:text-lg">
            İnşaat ve yenilenebilir enerjide kökleri {SITE.foundedYear}&apos;e
            uzanan bir şirketler grubu.
          </p>
        </Entrance>

        <Entrance reduced={reduced} delay={0.65}>
          <div className="mt-10 flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-4">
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
      className="w-full"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
