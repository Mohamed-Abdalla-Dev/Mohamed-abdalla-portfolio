import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { projects, type Locale } from "@/data/portfolio";
import { GitHubIcon } from "./BrandIcons";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";

export async function FeaturedProjects({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Projects" });
  const featured = projects.filter((p) => p.featured);
  const flagships = featured.slice(0, 2);
  const secondary = featured[2];

  const labels = {
    caseStudy: t("caseStudy"),
    liveDemo: t("liveDemo"),
    sourceCode: t("sourceCode"),
  };

  return (
    <section
      id="projects"
      className="border-t border-white/[0.06] bg-slate-950/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="mx-auto mb-14 max-w-3xl text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            {t("eyebrow")}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl lg:text-[2.6rem]">
            {t("title")}
            <span className="text-cyan-400">{t("titleHighlight")}</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
            {t("subtitle")}
          </p>
        </Reveal>

        {/* Two Grand Flagship Cards (ATHAR & Shifa Smart Clinic Pro) */}
        <div className="grid gap-8 lg:grid-cols-2">
          {flagships.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.08}>
              <ProjectCard project={project} locale={locale} labels={labels} />
            </Reveal>
          ))}
        </div>

        {/* Wide Editorial Row for 3rd Featured Project */}
        {secondary && (
          <Reveal delay={0.14} className="mt-8">
            <article className="group grid overflow-hidden rounded-3xl border border-white/[0.08] bg-slate-900/60 transition duration-300 hover:border-cyan-400/35 hover:bg-slate-900/90 lg:grid-cols-[1.05fr_1fr]">
              <Link
                href={`/projects/${secondary.slug}`}
                className="relative block aspect-[16/10] w-full overflow-hidden bg-slate-800 lg:aspect-auto lg:min-h-[300px]"
              >
                <Image
                  src={secondary.image}
                  alt={secondary.title[locale]}
                  fill
                  sizes="(max-width: 1024px) 100vw, 52vw"
                  className="object-cover object-top transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                <span className="absolute top-4 end-4 rounded-full border border-white/15 bg-slate-950/80 px-3 py-1 font-mono text-xs font-medium text-cyan-300 backdrop-blur-md">
                  {secondary.caseStudy.year}
                </span>
              </Link>

              <div className="flex flex-col justify-between p-7 sm:p-9">
                <div>
                  <p className="text-xs font-semibold text-cyan-400">
                    {secondary.tagline[locale]}
                  </p>
                  <Link
                    href={`/projects/${secondary.slug}`}
                    className="mt-2 block font-display text-2xl font-bold text-white transition group-hover:text-cyan-300"
                  >
                    {secondary.title[locale]}
                  </Link>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300/90 sm:text-base">
                    {secondary.description[locale]}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {(secondary.valueBadges?.[locale] ?? secondary.tech.slice(0, 3)).map(
                      (item) => (
                        <span
                          key={item}
                          className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-3 py-1 text-xs font-medium text-cyan-200"
                        >
                          {item}
                        </span>
                      ),
                    )}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
                  <Link
                    href={`/projects/${secondary.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 transition hover:text-cyan-300"
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>{labels.caseStudy}</span>
                  </Link>

                  <div className="flex items-center gap-5">
                    <a
                      href={secondary.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-white"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>{labels.sourceCode}</span>
                    </a>
                    <a
                      href={secondary.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-200 transition hover:text-cyan-300"
                    >
                      <span>{labels.liveDemo}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        <Reveal delay={0.18} className="mt-12 flex justify-center">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-7 py-3.5 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <span>{t("seeAll", { count: projects.length })}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
