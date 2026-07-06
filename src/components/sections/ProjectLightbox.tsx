"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import type { Project } from "@/lib/site";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 4000;
const RESUME_IDLE_MS = 1200; // "kısa idle sonrası devam eder"
const EASE = [0.22, 1, 0.36, 1] as const;

const CATEGORY_LABEL = { insaat: "İnşaat", enerji: "Enerji" } as const;

function isTodo(v: string) {
  return v.startsWith("TODO_");
}

export function ProjectLightbox({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const reduced = useReducedMotion();
  const lenis = useLenis();
  const images = project.images;
  const count = images.length;

  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1); // slide direction for transitions

  const panelRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const elapsedRef = useRef(0);
  const lastTsRef = useRef(0);
  const pausedRef = useRef(false);
  const resumeTimer = useRef<number | null>(null);

  // --- Navigation ---
  const goTo = useCallback(
    (next: number, direction: number) => {
      setDir(direction);
      setIndex(((next % count) + count) % count);
      elapsedRef.current = 0;
      if (barRef.current) barRef.current.style.transform = "scaleX(0)";
    },
    [count],
  );
  const next = useCallback(() => goTo(index + 1, 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1, -1), [goTo, index]);

  // --- Pause / resume autoplay on interaction ---
  const pause = useCallback(() => {
    pausedRef.current = true;
    if (resumeTimer.current) {
      window.clearTimeout(resumeTimer.current);
      resumeTimer.current = null;
    }
  }, []);
  const scheduleResume = useCallback(() => {
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => {
      pausedRef.current = false;
    }, RESUME_IDLE_MS);
  }, []);

  // --- Autoplay loop (imperative progress bar; no per-frame re-render) ---
  useEffect(() => {
    if (reduced || count < 2) return;
    let raf = 0;
    lastTsRef.current = performance.now();
    const loop = (t: number) => {
      const dt = t - lastTsRef.current;
      lastTsRef.current = t;
      if (!pausedRef.current) {
        elapsedRef.current += dt;
        const p = Math.min(elapsedRef.current / AUTOPLAY_MS, 1);
        if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
        if (elapsedRef.current >= AUTOPLAY_MS) {
          elapsedRef.current = 0;
          setDir(1);
          setIndex((i) => (i + 1) % count);
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [reduced, count]);

  // --- Keyboard: arrows navigate, Esc closes ---
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        pause();
        next();
        scheduleResume();
      } else if (e.key === "ArrowLeft") {
        pause();
        prev();
        scheduleResume();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, onClose, pause, scheduleResume]);

  // --- Body scroll lock + stop Lenis while open; focus trap ---
  useEffect(() => {
    const prevActive = document.activeElement as HTMLElement | null;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();

    const onFocusTrap = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onFocusTrap);

    return () => {
      document.removeEventListener("keydown", onFocusTrap);
      document.body.style.overflow = "";
      lenis?.start();
      prevActive?.focus?.();
    };
  }, [lenis]);

  const displayTitle = isTodo(project.title)
    ? "İsimlendirilecek proje"
    : project.title;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduced ? 0 : 0.3 }}
      >
        {/* Backdrop — light blur to keep the open animation at 60fps. */}
        <div
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
          aria-hidden
        />

        {/* Panel */}
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={displayTitle}
          tabIndex={-1}
          className="relative z-10 flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-lg bg-surface shadow-2xl outline-none will-change-[transform,opacity] lg:grid lg:h-[80vh] lg:grid-cols-[1.7fr_1fr]"
          initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
          transition={{ duration: reduced ? 0 : 0.45, ease: EASE }}
        >
          {/* --- Slider --- */}
          <div
            className="relative flex aspect-[3/2] w-full items-center justify-center overflow-hidden bg-bg-dark lg:aspect-auto lg:h-full"
            onMouseEnter={pause}
            onMouseLeave={scheduleResume}
            onFocusCapture={pause}
            onBlurCapture={scheduleResume}
            onTouchStart={pause}
            onTouchEnd={scheduleResume}
          >
            {/* Progress bar */}
            {count > 1 && !reduced && (
              <div className="absolute inset-x-0 top-0 z-20 h-1 bg-white/15">
                <div
                  ref={barRef}
                  className="h-full origin-left bg-emerald-bright"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>
            )}

            {/* Image (object-contain + letterbox) */}
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.div
                key={index}
                custom={dir}
                className="absolute inset-0"
                initial={
                  reduced
                    ? { opacity: 1 }
                    : { opacity: 0, x: dir * 40 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={reduced ? { opacity: 1 } : { opacity: 0, x: dir * -40 }}
                transition={{ duration: reduced ? 0 : 0.5, ease: EASE }}
              >
                <Image
                  src={images[index]}
                  alt={`${displayTitle} — görsel ${index + 1}/${count}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-contain"
                  priority={index === 0}
                />
              </motion.div>
            </AnimatePresence>

            {/* Prev / next */}
            {count > 1 && (
              <>
                <SliderArrow
                  side="left"
                  onClick={() => {
                    pause();
                    prev();
                    scheduleResume();
                  }}
                />
                <SliderArrow
                  side="right"
                  onClick={() => {
                    pause();
                    next();
                    scheduleResume();
                  }}
                />
              </>
            )}

            {/* Dots — small visual, larger touch area (grid inputs stay tappable) */}
            {count > 1 && (
              <div className="absolute inset-x-0 bottom-1 z-20 flex flex-wrap items-center justify-center gap-0.5 px-4">
                {images.map((_, i) => (
                  <button
                    key={i}
                    aria-label={`Görsel ${i + 1}`}
                    aria-current={i === index}
                    onClick={() => {
                      pause();
                      goTo(i, i > index ? 1 : -1);
                      scheduleResume();
                    }}
                    className="flex h-9 items-center justify-center px-1"
                  >
                    <span
                      className={cn(
                        "h-2 rounded-full transition-all",
                        i === index
                          ? "w-6 bg-emerald-bright"
                          : "w-2 bg-white/40 hover:bg-white/70",
                      )}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* --- Persistent description panel --- */}
          <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-6 sm:p-8 lg:flex-none">
            <span className="inline-flex w-fit items-center rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
              {CATEGORY_LABEL[project.category]}
            </span>
            <h3 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
              {displayTitle}
            </h3>
            <p className="text-sm text-secondary-ink">{project.location}</p>
            <p className="text-base leading-relaxed text-secondary-ink">
              {isTodo(project.description) ? (
                <span className="italic text-secondary-ink/70">
                  Açıklama yakında eklenecek.
                </span>
              ) : (
                project.description
              )}
            </p>
            <p className="mt-auto pt-4 text-xs text-secondary-ink/60">
              {index + 1} / {count} görsel
            </p>
          </div>

          {/* Close */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="absolute right-3 top-3 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur transition-colors hover:bg-black/60"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function SliderArrow({
  side,
  onClick,
}: {
  side: "left" | "right";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={side === "left" ? "Önceki görsel" : "Sonraki görsel"}
      className={cn(
        "absolute top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur transition-colors hover:bg-black/60",
        side === "left" ? "left-3" : "right-3",
      )}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d={side === "left" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
