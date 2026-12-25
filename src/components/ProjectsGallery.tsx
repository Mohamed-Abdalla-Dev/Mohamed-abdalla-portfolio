"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import {
  projects,
  type Locale,
  type ProjectCategory,
} from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";

type FilterValue = "all" | ProjectCategory;

export function ProjectsGallery() {
  const t = useTranslations("Projects");
  const locale = useLocale() as Locale;

  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [query, setQuery] = useState("");

  const counts = useMemo(
    () => ({
      all: projects.length,
      "next-ts": projects.filter((p) => p.category === "next-ts").length,
      "react-ts": projects.filter((p) => p.category === "react-ts").length,
    }),
    [],
  );

  const filters: { id: FilterValue; label: string; count: number }[] = [
    { id: "all", label: t("filterAll"), count: counts.all },
    { id: "next-ts", label: t("filterNextTs"), count: counts["next-ts"] },
    { id: "react-ts", label: t("filterReactTs"), count: counts["react-ts"] },
  ];

  const filteredProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesCategory =
        activeFilter === "all" || project.category === activeFilter;

      if (!matchesCategory) return false;
      if (!normalized) return true;

      return (
        project.title[locale].toLowerCase().includes(normalized) ||
        project.title.en.toLowerCase().includes(normalized) ||
        project.tagline[locale].toLowerCase().includes(normalized) ||
        project.description[locale].toLowerCase().includes(normalized) ||
        (project.valueBadges?.[locale].some((badge) =>
          badge.toLowerCase().includes(normalized),
        ) ??
          false) ||
        project.tech.some((tech) => tech.toLowerCase().includes(normalized))
      );
    });
  }, [activeFilter, query, locale]);

  return (
    <div>
      {/* Controls bar: Filters + Search */}
      <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Project categories"
          className="flex flex-wrap gap-2.5"
        >
          {filters.map((filter) => {
            const active = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(filter.id)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-cyan-400 text-slate-950 shadow-md shadow-cyan-500/20"
                    : "border border-white/10 bg-slate-900/70 text-slate-300 hover:border-cyan-400/40 hover:text-cyan-300"
                }`}
              >
                <span>{filter.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-xs ${
                    active
                      ? "bg-slate-950/15 text-slate-950"
                      : "bg-white/[0.06] text-slate-400"
                  }`}
                >
                  {filter.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchPlaceholder")}
            className="w-full rounded-full border border-white/10 bg-slate-900/70 py-2.5 ps-10 pe-9 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={t("resetFilters")}
              className="absolute top-1/2 end-3 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeFilter}-${query}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                locale={locale}
                labels={{
                  caseStudy: t("caseStudy"),
                  liveDemo: t("liveDemo"),
                  sourceCode: t("sourceCode"),
                }}
              />
            ))
          ) : (
            <div className="col-span-full rounded-3xl border border-white/[0.08] bg-slate-900/40 px-6 py-16 text-center">
              <p className="text-base text-slate-400">{t("emptyState")}</p>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter("all");
                  setQuery("");
                }}
                className="mt-4 inline-flex cursor-pointer items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-2 text-sm font-medium text-cyan-300 transition hover:bg-cyan-400/20"
              >
                {t("resetFilters")}
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
