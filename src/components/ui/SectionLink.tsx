"use client";

import { useLenis } from "lenis/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { NAV_OFFSET, SECTION_IDS, sectionHref } from "@/lib/site";

/**
 * In-content link to a home-page section (e.g. hero CTAs). Smooth-scrolls
 * with Lenis when already on home; otherwise routes to /#id and lets the
 * global HashScroll finish. Same behaviour as the nav's anchor links.
 */
export function SectionLink({
  sectionId,
  children,
  className,
}: {
  sectionId: keyof typeof SECTION_IDS;
  children: ReactNode;
  className?: string;
}) {
  const lenis = useLenis();
  const pathname = usePathname();
  const href = sectionHref(sectionId);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      const el = document.getElementById(SECTION_IDS[sectionId]);
      if (el && lenis) {
        e.preventDefault();
        lenis.scrollTo(el, { offset: NAV_OFFSET });
        window.history.replaceState(null, "", href);
      }
    }
  };

  return (
    <Link href={href} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}
