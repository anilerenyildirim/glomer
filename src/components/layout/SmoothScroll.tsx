"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { NAV_OFFSET } from "@/lib/site";

/**
 * Scrolls to the current URL hash after client navigation or first load.
 * This is what makes a cross-page anchor work: clicking "Projeler" on
 * /kurumsal navigates to /#projeler; once home mounts, we scroll here.
 */
function HashScroll() {
  const lenis = useLenis();
  const pathname = usePathname();

  useEffect(() => {
    if (!lenis) return;
    const hash = window.location.hash;
    if (hash.length < 2) return;

    let el: Element | null = null;
    try {
      el = document.querySelector(hash);
    } catch {
      return; // malformed hash — ignore
    }
    if (!el) return;

    // Wait one frame so layout has settled after the navigation.
    const raf = requestAnimationFrame(() => {
      lenis.scrollTo(el as HTMLElement, { offset: NAV_OFFSET });
    });
    return () => cancelAnimationFrame(raf);
  }, [lenis, pathname]);

  return null;
}

/**
 * Global Lenis smooth-scroll provider. Honors prefers-reduced-motion by
 * collapsing the easing to an instant jump.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();

  return (
    <ReactLenis
      root
      options={{
        lerp: reduced ? 1 : 0.1,
        duration: reduced ? 0 : 1.1,
        smoothWheel: !reduced,
        syncTouch: false,
        anchors: false, // anchors handled explicitly (see NavLink / HashScroll)
      }}
    >
      <HashScroll />
      {children}
    </ReactLenis>
  );
}
