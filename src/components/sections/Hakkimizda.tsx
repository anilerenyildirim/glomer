import Image from "next/image";

import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { SECTION_IDS } from "@/lib/site";

/**
 * #hakkimizda — about text + statistic counters (count-up on scroll).
 *
 * Numbers are the known-true group figures. Body copy is still placeholder.
 */

// Known-true group figures (see project brief). Do not invent others.
// `year: true` renders without a thousands separator.
const STATS = [
  { value: 1988, label: "Kuruluş yılı" },
  { value: 3, label: "Ana şirket" },
  { value: 7, label: "Alt şirket" },
  { value: 5, label: "İştirak" },
];

export function Hakkimizda() {
  return (
    <section id={SECTION_IDS.about} className="section-py bg-bg-light">
      <div className="container-page grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Reveal>
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald">
              Hakkımızda
            </p>
            <h2 className="mt-4 text-4xl font-semibold text-ink sm:text-5xl">
              Köklü bir grup, çağdaş bir vizyon
            </h2>
            {/* TODO(next): replace with finalized about copy. */}
            <p className="mt-6 text-lg leading-relaxed text-secondary-ink">
              [Hakkımızda metni sonraki adımda eklenecek — grubun geçmişi, ana
              faaliyet alanları (inşaat ve yenilenebilir enerji) ve değerleri.]
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-4">
              {STATS.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.07}>
                  <div>
                    <dt className="font-serif text-4xl font-semibold text-emerald">
                      <CountUp value={s.value} />
                    </dt>
                    <dd className="mt-1 text-sm text-secondary-ink">
                      {s.label}
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-hairline shadow-sm">
            <Image
              src="/images/about.webp"
              alt="Glomer — kurumsal görsel"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
