"use client";

import { useState } from "react";

import { ImageSlot } from "@/components/ui/ImageSlot";
import { SECTION_IDS } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * #projeler — filterable project gallery (Tümü / İnşaat / Enerji).
 *
 * SKELETON. The filter interaction is real; the entries use known-true
 * project names + image slots. Final imagery and the full list arrive later.
 */

type Category = "insaat" | "enerji";

type Project = {
  title: string;
  location: string;
  category: Category;
  /** Target image path + ratio (placeholder slot for now). */
  image: string;
};

// Known example projects from the brief. TODO(next): confirm full list + art.
const PROJECTS: Project[] = [
  {
    title: "Tarım Üniversitesi ve Kampüsü",
    location: "Daşoğuz, Türkmenistan",
    category: "insaat",
    image: "/images/project-universite-dasoguz.jpg",
  },
  {
    title: "5 Yıldızlı Gemi Temalı Otel",
    location: "Awaza, Türkmenistan",
    category: "insaat",
    image: "/images/project-otel-awaza.jpg",
  },
  {
    title: "Konut Sitesi Projeleri",
    location: "Türkmenistan",
    category: "insaat",
    image: "/images/project-konut.jpg",
  },
  {
    title: "GES Türk",
    location: "Kahramanmaraş, Türkiye",
    category: "enerji",
    image: "/images/project-ges-turk.jpg",
  },
  {
    title: "GES Darende",
    location: "Malatya, Türkiye",
    category: "enerji",
    image: "/images/project-ges-darende.jpg",
  },
];

const FILTERS: { value: "all" | Category; label: string }[] = [
  { value: "all", label: "Tümü" },
  { value: "insaat", label: "İnşaat" },
  { value: "enerji", label: "Enerji" },
];

const CATEGORY_LABEL: Record<Category, string> = {
  insaat: "İnşaat",
  enerji: "Enerji",
};

export function Projeler() {
  const [active, setActive] = useState<"all" | Category>("all");
  const visible =
    active === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === active);

  return (
    <section id={SECTION_IDS.projects} className="section-py bg-surface">
      <div className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald">
              Projeler
            </p>
            <h2 className="mt-4 text-4xl font-semibold text-ink sm:text-5xl">
              Hayata geçirdiğimiz işler
            </h2>
          </div>

          {/* Filter tabs */}
          <div
            role="tablist"
            aria-label="Proje filtreleri"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((f) => (
              <button
                key={f.value}
                role="tab"
                aria-selected={active === f.value}
                onClick={() => setActive(f.value)}
                className={cn(
                  "rounded-md border px-4 py-2 text-sm font-medium transition-colors",
                  active === f.value
                    ? "border-emerald bg-emerald text-white"
                    : "border-hairline text-secondary hover:border-emerald hover:text-emerald",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery grid */}
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <li key={p.title} className="group flex flex-col">
              <ImageSlot src={p.image} ratio="4 / 3" tone="light" />
              <div className="mt-4 flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-sm text-secondary">{p.location}</p>
                </div>
                <span className="shrink-0 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                  {CATEGORY_LABEL[p.category]}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
