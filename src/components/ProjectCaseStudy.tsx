import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Lightbulb,
  Sparkles,
  Target,
  Wrench,
} from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { ProjectShowcaseGallery } from "@/components/ProjectShowcaseGallery";
import { getProjectBySlug, personalInfo, projects } from "@/data/portfolio";

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "CaseStudy" });

  const currentIdx = projects.findIndex((p) => p.slug === project.slug);
  const prevProject =
    currentIdx > 0 ? projects[currentIdx - 1] : projects[projects.length - 1];
  const nextProject =
    currentIdx < projects.length - 1 ? projects[currentIdx + 1] : projects[0];

  return (
    <main id="main-content" className="flex-1 pt-28 pb-20 sm:pt-36">
        <article className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          {/* Breadcrumb */}
          <Link
            href="/projects"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-cyan-300"
          >
            <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" />
            <span>{t("backProjects")}</span>
          </Link>

          {/* Header */}
          <header className="mb-10">
            <span className="inline-block rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-xs font-medium text-cyan-300">
              {project.caseStudy.type[locale]}
            </span>

            <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
              {project.title[locale]}
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {project.description[locale]}
            </p>

            {/* Primary Links */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                <span>{t("liveDemo")}</span>
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
              </a>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/40 hover:text-cyan-300"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>{t("sourceCode")}</span>
              </a>
            </div>
          </header>

          {/* Metadata Strip */}
          <div className="mb-10 grid gap-4 rounded-2xl border border-white/[0.08] bg-slate-900/60 p-5 sm:grid-cols-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                {t("role")}
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                {project.caseStudy.role[locale]}
              </p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                {t("type")}
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                {project.caseStudy.type[locale]}
              </p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                {t("year")}
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-cyan-300">
                {project.caseStudy.year}
              </p>
            </div>
          </div>

          {/* Showcase Screenshot(s) — Storefront + Private Admin Dashboard Tabs */}
          <ProjectShowcaseGallery
            title={project.title[locale]}
            liveUrl={project.liveUrl}
            fallbackImage={project.image}
            screens={project.screens}
            locale={locale}
            whatsappBaseUrl={personalInfo.social.whatsapp}
            labels={{
              privateBadge: t("privateBadge"),
              adminDemoTitle: t("adminDemoTitle"),
              adminDemoSubtitle: t("adminDemoSubtitle"),
              adminDemoCta: t("adminDemoCta"),
            }}
          />

          {/* Case Study Grid: Problem & Solution */}
          <div className="mb-8 grid gap-6 md:grid-cols-2">
            <section className="rounded-3xl border border-white/[0.08] bg-slate-900/50 p-6 sm:p-7">
              <div className="mb-3 flex items-center gap-2.5 text-amber-400">
                <Target className="h-5 w-5" />
                <h2 className="font-display text-xl font-semibold text-white">
                  {t("problemTitle")}
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {project.caseStudy.problem[locale]}
              </p>
            </section>

            <section className="rounded-3xl border border-cyan-400/20 bg-cyan-400/[0.04] p-6 sm:p-7">
              <div className="mb-3 flex items-center gap-2.5 text-cyan-400">
                <Lightbulb className="h-5 w-5" />
                <h2 className="font-display text-xl font-semibold text-white">
                  {t("solutionTitle")}
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                {project.caseStudy.solution[locale]}
              </p>
            </section>
          </div>

          {/* Capabilities & Architecture */}
          <div className="mb-8 grid gap-6 md:grid-cols-2">
            <section className="rounded-3xl border border-white/[0.08] bg-slate-900/50 p-6 sm:p-7">
              <div className="mb-4 flex items-center gap-2.5 text-emerald-400">
                <Sparkles className="h-5 w-5" />
                <h2 className="font-display text-xl font-semibold text-white">
                  {t("highlightsTitle")}
                </h2>
              </div>
              <ul className="space-y-3">
                {project.caseStudy.highlights[locale].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-3xl border border-white/[0.08] bg-slate-900/50 p-6 sm:p-7">
              <div className="mb-4 flex items-center gap-2.5 text-sky-400">
                <Cpu className="h-5 w-5" />
                <h2 className="font-display text-xl font-semibold text-white">
                  {t("architectureTitle")}
                </h2>
              </div>
              <ul className="space-y-3">
                {project.caseStudy.architecture[locale].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Engineering Challenge & Outcome */}
          <div className="mb-8 grid gap-6 md:grid-cols-2">
            <section className="rounded-3xl border border-white/[0.08] bg-slate-900/50 p-6 sm:p-7">
              <div className="mb-3 flex items-center gap-2.5 text-cyan-400">
                <Wrench className="h-5 w-5" />
                <h2 className="font-display text-lg font-semibold text-white">
                  {t("challengeTitle")}
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-slate-300">
                {project.caseStudy.challenge[locale]}
              </p>
            </section>

            <section className="rounded-3xl border border-white/[0.08] bg-slate-900/50 p-6 sm:p-7">
              <h2 className="mb-3 font-display text-lg font-semibold text-white">
                {t("outcomeTitle")}
              </h2>
              <p className="text-sm leading-relaxed text-slate-300">
                {project.caseStudy.outcome[locale]}
              </p>
            </section>
          </div>

          {/* Tech Stack */}
          <section className="mb-12 rounded-3xl border border-white/[0.08] bg-slate-900/50 p-6 sm:p-7">
            <h2 className="mb-4 font-display text-lg font-semibold text-white">
              {t("stackTitle")}
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs font-medium text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Conversion CTA Banner */}
          <section className="mb-12 rounded-3xl border border-cyan-400/25 bg-gradient-to-br from-cyan-500/10 via-slate-900/80 to-slate-950 p-8 text-center">
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              {t("ctaTitle")}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
              {t("ctaDesc")}
            </p>
            <div className="mt-6">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                <span>{t("ctaButton")}</span>
                <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
              </Link>
            </div>
          </section>

          {/* Previous / Next Navigation */}
          <nav
            aria-label="Case study pagination"
            className="grid gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-2"
          >
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group rounded-2xl border border-white/[0.08] bg-slate-900/50 p-5 transition hover:border-cyan-400/35"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                <ArrowLeft className="h-3.5 w-3.5 rtl:-scale-x-100" />
                {t("prevProject")}
              </span>
              <p className="mt-1.5 font-display text-base font-semibold text-white transition group-hover:text-cyan-300">
                {prevProject.title[locale]}
              </p>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="group rounded-2xl border border-white/[0.08] bg-slate-900/50 p-5 text-end transition hover:border-cyan-400/35"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                {t("nextProject")}
                <ArrowRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
              </span>
              <p className="mt-1.5 font-display text-base font-semibold text-white transition group-hover:text-cyan-300">
                {nextProject.title[locale]}
              </p>
            </Link>
          </nav>
        </article>
      </main>
  );
}
