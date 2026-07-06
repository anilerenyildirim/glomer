"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";

import { ProjectLightbox } from "@/components/sections/ProjectLightbox";
import {
  PROJECTS,
  SECTION_IDS,
  type Project,
  type ProjectCategory,
} from "@/lib/site";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

const FILTERS: { value: "all" | ProjectCategory; label: string }[] = [
  { value: "all", label: "Tümü" },
  { value: "insaat", label: "İnşaat" },
  { value: "enerji", label: "Enerji" },
];

const CATEGORY_LABEL: Record<ProjectCategory, string> = {
  insaat: "İnşaat",
  enerji: "Enerji",
};

function displayTitle(p: Project) {
  return p.title.startsWith("TODO_") ? "İsimlendirilecek proje" : p.title;
}

export function Projeler() {
  const [active, setActive] = useState<"all" | ProjectCategory>("all");
  const [selected, setSelected] = useState<Project | null>(null);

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
                  "inline-flex min-h-11 items-center rounded-md border px-4 py-2 text-sm font-medium transition-colors",
                  active === f.value
                    ? "border-emerald bg-emerald text-white"
                    : "border-hairline text-secondary-ink hover:border-emerald hover:text-emerald",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery grid — layout-animated on filter change */}
        <motion.ul
          layout
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  layout: { duration: 0.4, ease: EASE },
                  duration: 0.5,
                  ease: EASE,
                  delay: Math.min(i, 8) * 0.07,
                }}
              >
                <ProjectCard project={p} onOpen={() => setSelected(p)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      {selected && (
        <ProjectLightbox
          project={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group block w-full text-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
    >
      {/* Cover */}
      <div className="relative aspect-[3/2] w-full overflow-hidden rounded-lg border border-hairline shadow-sm">
        <Image
          src={project.cover}
          alt={displayTitle(project)}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
              {CATEGORY_LABEL[project.category]}
            </span>
            <span className="text-sm font-medium text-white">Detay →</span>
          </div>
        </div>
      </div>

      {/* Caption */}
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-serif text-xl font-semibold text-ink">
            {displayTitle(project)}
          </h3>
          <p className="mt-1 text-sm text-secondary-ink">{project.location}</p>
        </div>
        <span className="shrink-0 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
          {CATEGORY_LABEL[project.category]}
        </span>
      </div>
    </button>
  );
}
