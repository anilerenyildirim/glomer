import { Reveal } from "@/components/ui/Reveal";
import { SECTION_IDS } from "@/lib/site";

/**
 * #sirketler — group company cards. Each card: what the company does +
 * a sector tag. The GES family is grouped under a single "Enerji" card.
 *
 * SKELETON. Company names, the GES family, and the sector list are known-true.
 * The "ne yapar" descriptions are placeholders — do NOT invent them here.
 */

type Company = {
  name: string;
  /** Sector tag — leave "—" when not certain from the brief. */
  sector: string;
};

// Main companies (brief). TODO(next): confirm each company's sector + summary.
const COMPANIES: Company[] = [
  { name: "EKOL", sector: "—" }, // TODO: confirm sector; don't guess
  { name: "3C Enerji", sector: "Enerji" },
  { name: "Deniz Yatırım", sector: "Finans / Yatırım" },
];

// GES family, grouped under Energy. Known-true names.
const GES_FAMILY = [
  "fatGES",
  "arıGES",
  "sinGES",
  "nezGES",
  "cemGES",
  "cenGES",
  "cerGES",
];

// Group-wide sectors (brief).
const SECTORS = [
  "İnşaat",
  "Enerji",
  "Tarım",
  "Tekstil",
  "Dış Ticaret",
  "Sanayi",
  "Sigorta",
  "Finans",
  "Girişim",
];

export function Sirketler() {
  return (
    <section id={SECTION_IDS.companies} className="section-py bg-bg-light">
      <div className="container-page">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald">
            Şirketler
          </p>
          <h2 className="mt-4 max-w-2xl text-4xl font-semibold text-ink sm:text-5xl">
            Grubu oluşturan şirketler
          </h2>
        </Reveal>

        {/* Sector tags */}
        <Reveal delay={0.05}>
          <ul className="mt-8 flex flex-wrap gap-2">
            {SECTORS.map((s) => (
              <li
                key={s}
                className="rounded-full border border-hairline bg-surface px-3 py-1 text-xs font-medium text-secondary-ink"
              >
                {s}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Company cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COMPANIES.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.07}>
              <article className="flex h-full flex-col rounded-lg border border-hairline bg-surface p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-serif text-2xl font-semibold text-ink">
                    {c.name}
                  </h3>
                  <span className="shrink-0 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                    {c.sector}
                  </span>
                </div>
                {/* TODO(next): one-line "what this company does" summary. */}
                <p className="mt-4 text-sm leading-relaxed text-secondary-ink">
                  [Şirket açıklaması sonraki adımda eklenecek.]
                </p>
              </article>
            </Reveal>
          ))}

          {/* GES family — grouped Energy card. */}
          <Reveal delay={COMPANIES.length * 0.07}>
            <article className="flex h-full flex-col rounded-lg border border-emerald/25 bg-emerald-tint p-6 sm:col-span-2 lg:col-span-3">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-serif text-2xl font-semibold text-emerald">
                  GES Ailesi
                </h3>
                <span className="shrink-0 rounded-full bg-emerald px-3 py-1 text-xs font-medium text-white">
                  Enerji
                </span>
              </div>
              {/* TODO(next): short blurb on the GES (güneş enerji santrali) family. */}
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-emerald/90">
                Güneş enerji santralleri ailesi. [Açıklama sonraki adımda.]
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {GES_FAMILY.map((g) => (
                  <li
                    key={g}
                    className="rounded-md border border-emerald/30 bg-surface px-3 py-1.5 text-sm font-medium text-emerald"
                  >
                    {g}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
