"use client";

import { useLenis } from "lenis/react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import {
  NAV_LINKS,
  NAV_OFFSET,
  SECTION_IDS,
  SITE,
  sectionHref,
  type NavLink as NavLinkType,
} from "@/lib/site";

/** A single nav link: smooth-scrolls in-page on home, routes otherwise. */
function NavLink({
  link,
  onNavigate,
  className,
}: {
  link: NavLinkType;
  onNavigate?: () => void;
  className?: string;
}) {
  const lenis = useLenis();
  const pathname = usePathname();

  // Route link (e.g. Kurumsal) — plain navigation.
  if (link.href) {
    return (
      <Link href={link.href} onClick={onNavigate} className={className}>
        {link.label}
      </Link>
    );
  }

  const sectionId = link.sectionId!;
  const href = sectionHref(sectionId);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onNavigate?.();
    // Only hijack when we're already on the home page; otherwise let the
    // Link navigate to /#id and HashScroll finishes the job on arrival.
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
      {link.label}
    </Link>
  );
}

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // The transparent treatment only makes sense over the dark hero (home top).
  // Everywhere else the nav is solid so its text stays readable.
  const overHero = pathname === "/";
  const solid = scrolled || !overHero;

  // Track scroll to switch nav from transparent (over hero) to solid/blur.
  const lenis = useLenis((l) => setScrolled(l.scroll > 8));
  useEffect(() => {
    // Fallback for the first paint / when Lenis isn't driving yet (e.g. the
    // page loads already scrolled). Deferred so it doesn't setState in the
    // effect body synchronously.
    if (lenis) return;
    const raf = requestAnimationFrame(() => setScrolled(window.scrollY > 8));
    return () => cancelAnimationFrame(raf);
  }, [lenis]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        solid
          ? "border-b border-hairline bg-surface/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav className="container-page flex h-[72px] items-center justify-between">
        {/* Wordmark */}
        <Link
          href="/"
          className={cn(
            "font-serif text-xl font-semibold tracking-tight transition-colors",
            solid ? "text-ink" : "text-on-dark",
          )}
          aria-label={`${SITE.name} — ana sayfa`}
        >
          {SITE.name}
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const isRoute = Boolean(link.href);
            return (
              <li key={link.label}>
                <NavLink
                  link={link}
                  className={cn(
                    "text-sm transition-colors hover:text-emerald-bright",
                    solid ? "text-secondary-ink" : "text-on-dark-muted",
                    // The route link (Kurumsal) reads as the primary accent.
                    isRoute && "font-medium text-emerald-bright hover:opacity-80",
                  )}
                />
              </li>
            );
          })}
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-md md:hidden",
            solid ? "text-ink" : "text-on-dark",
          )}
          aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile panel */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-hairline bg-surface md:hidden"
          >
            <ul className="container-page flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <NavLink
                    link={link}
                    onNavigate={() => setMenuOpen(false)}
                    className={cn(
                      "block rounded-md px-2 py-3.5 text-base text-ink transition-colors hover:bg-accent",
                      link.href && "font-medium text-emerald",
                    )}
                  />
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
