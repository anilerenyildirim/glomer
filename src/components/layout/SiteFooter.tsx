import Link from "next/link";

import { KURUMSAL_SECTIONS, NAV_LINKS, SITE, sectionHref } from "@/lib/site";

/**
 * Site footer — present on all pages. Dark ground, closing the hybrid
 * dark → light → dark rhythm. Content is structural; phone/email are
 * placeholders until confirmed.
 */
export function SiteFooter() {
  const anchorLinks = NAV_LINKS.filter((l) => l.sectionId);

  return (
    <footer className="bg-bg-dark text-on-dark">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr] md:py-20">
        {/* Brand */}
        <div className="max-w-sm">
          <p className="font-serif text-2xl font-semibold tracking-tight">
            {SITE.name}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-on-dark-muted">
            {SITE.legalName} — {SITE.tagline}. İnşaat ve yenilenebilir enerjide{" "}
            {new Date().getFullYear() - SITE.foundedYear} yılı aşkın deneyim.
          </p>
        </div>

        {/* Site nav */}
        <nav aria-label="Site haritası">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-on-dark-muted">
            Keşfet
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {anchorLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={sectionHref(link.sectionId!)}
                  className="text-on-dark/90 transition-colors hover:text-emerald-bright"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Kurumsal (legal) */}
        <nav aria-label="Kurumsal">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-on-dark-muted">
            Kurumsal
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {KURUMSAL_SECTIONS.map((s) => (
              <li key={s.id}>
                <Link
                  href={`/kurumsal#${s.id}`}
                  className="text-on-dark/90 transition-colors hover:text-emerald-bright"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Contact + copyright */}
      <div className="border-t border-hairline-dark">
        <div className="container-page flex flex-col gap-3 py-6 text-sm text-on-dark-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xs">{SITE.address}</p>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <a
              href={SITE.phoneHref}
              className="transition-colors hover:text-emerald-bright"
            >
              Tel: {SITE.phone}
            </a>
            <a
              href={SITE.emailHref}
              className="transition-colors hover:text-emerald-bright"
            >
              {SITE.email}
            </a>
          </p>
          <p>
            © {new Date().getFullYear()} {SITE.name}. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
