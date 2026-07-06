"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const EASE_OUT = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Counts from 0 up to `value` once, when scrolled into view. No thousands
 * separator (so a year like 1988 stays "1988", not "1.988"). Under
 * prefers-reduced-motion it renders the final value immediately.
 */
export function CountUp({
  value,
  duration = 1200,
  className,
}: {
  value: number;
  duration?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let raf = 0;
    if (reduced) {
      // Jump to the final value (deferred so we don't setState in the
      // effect body synchronously).
      raf = requestAnimationFrame(() => setDisplay(value));
      return () => cancelAnimationFrame(raf);
    }

    let start = 0;
    const step = (t: number) => {
      if (!start) start = t;
      const progress = Math.min((t - start) / duration, 1);
      setDisplay(Math.round(EASE_OUT(progress) * value));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, value, duration]);

  // Plain integer — no locale grouping.
  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
