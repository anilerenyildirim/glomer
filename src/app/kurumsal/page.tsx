import type { Metadata } from "next";

import { KURUMSAL_SECTIONS } from "@/lib/site";

/**
 * /kurumsal — separate route (NOT an anchor). Holds the KVKK legal texts.
 * noindex: this page should stay out of search results.
 *
 * SKELETON. Real legal texts replace the Lorem placeholders in a later step.
 */
export const metadata: Metadata = {
  title: "Kurumsal",
  robots: { index: false, follow: false },
};

const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.";

export default function KurumsalPage() {
  return (
    <div className="bg-bg-light pt-[72px]">
      <div className="container-page py-16 md:py-24">
        <header className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald">
            Kurumsal
          </p>
          <h1 className="mt-4 text-4xl font-semibold text-ink sm:text-5xl">
            Yasal Bilgilendirmeler
          </h1>
          <p className="mt-4 text-secondary-ink">
            Kişisel verilerin korunmasına ilişkin metinler. (KVKK)
          </p>
        </header>

        {/* Jump list */}
        <nav aria-label="Bölümler" className="mt-10">
          <ul className="flex flex-wrap gap-2">
            {KURUMSAL_SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="inline-block rounded-full border border-hairline bg-surface px-4 py-2 text-sm font-medium text-secondary-ink transition-colors hover:border-emerald hover:text-emerald"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Legal blocks */}
        <div className="mt-14 space-y-16">
          {KURUMSAL_SECTIONS.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-28">
              <h2 className="text-2xl font-semibold text-ink sm:text-3xl">
                {s.title}
              </h2>
              {/* TODO(next): replace Lorem with the real legal text. */}
              <div className="mt-4 max-w-3xl space-y-4 text-secondary-ink">
                <p>{LOREM}</p>
                <p>{LOREM}</p>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
