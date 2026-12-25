import Image from "next/image";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import { Link } from "@/i18n/navigation";
import type { Locale, Project } from "@/data/portfolio";

interface ProjectCardProps {
  project: Project;
  locale: Locale;
  labels: {
    caseStudy: string;
    liveDemo: string;
    sourceCode: string;
  };
}

export function ProjectCard({ project, locale, labels }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-slate-900/60 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/35 hover:bg-slate-900/90 hover:shadow-xl hover:shadow-cyan-950/30">
      {/* Preview Image */}
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-slate-800"
      >
        <Image
          src={project.image}
          alt={project.title[locale]}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-top transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-60 transition group-hover:opacity-40" />
        <span className="absolute top-3 end-3 rounded-full border border-white/15 bg-slate-950/80 px-2.5 py-1 font-mono text-[11px] font-medium text-cyan-300 backdrop-blur-md">
          {project.caseStudy.year}
        </span>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2">
          <Link
            href={`/projects/${project.slug}`}
            className="font-display text-xl font-semibold text-white transition group-hover:text-cyan-300"
          >
            {project.title[locale]}
          </Link>
          <p className="mt-1 text-xs font-medium text-cyan-400/90">
            {project.tagline[locale]}
          </p>
        </div>

        <p className="mb-5 text-sm leading-relaxed text-slate-400">
          {project.description[locale]}
        </p>

        {/* Value-First Highlights (clear business benefits instead of noisy tech soup!) */}
        <div className="mb-6 mt-auto flex flex-wrap gap-1.5">
          {(project.valueBadges?.[locale] ?? project.tech.slice(0, 3)).map(
            (item) => (
              <span
                key={item}
                className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-2.5 py-0.5 text-[11px] font-medium text-cyan-200"
              >
                {item}
              </span>
            ),
          )}
        </div>

        {/* Action Links */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 transition hover:text-cyan-300"
          >
            <BookOpen className="h-4 w-4" />
            <span>{labels.caseStudy}</span>
          </Link>

          <div className="flex items-center gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${labels.sourceCode}: ${project.title[locale]}`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>{labels.sourceCode}</span>
            </a>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${labels.liveDemo}: ${project.title[locale]}`}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 transition hover:text-cyan-300"
            >
              <span>{labels.liveDemo}</span>
              <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
