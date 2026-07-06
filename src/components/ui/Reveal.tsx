"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Stagger delay in seconds (philosophy: 60–80ms between items). */
  delay?: number;
  /** Travel distance in px for the entrance. */
  y?: number;
  className?: string;
};

/**
 * Scroll-reveal wrapper — fires ONCE when the element enters the viewport,
 * then never replays. Fast and crisp (≈500ms). Under prefers-reduced-motion
 * it renders instantly with no transform. This is the shared building block
 * for section entrance animations.
 */
export function Reveal({ children, delay = 0, y = 16, className }: RevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
