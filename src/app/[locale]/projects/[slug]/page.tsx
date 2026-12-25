import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { getProjectBySlug, projects } from "@/data/portfolio";
import ProjectCaseStudy from "@/components/ProjectCaseStudy";
import { Suspense } from "react";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projects.map((project) => ({
      locale,
      slug: project.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) return {};

  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.title[locale],
    description: project.description[locale],
    alternates: {
      canonical: `/${locale}/projects/${project.slug}`,
      languages: {
        en: `/en/projects/${project.slug}`,
        ar: `/ar/projects/${project.slug}`,
      },
    },
    openGraph: {
      title: project.title[locale],
      description: project.description[locale],
      images: [{ url: project.image }],
    },
  };
}

export default function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-5 py-28 sm:px-8 lg:px-10">
          <div className="h-8 w-40 animate-pulse rounded-full bg-white/10" />
          <div className="h-12 w-2/3 animate-pulse rounded-2xl bg-white/10" />
          <div className="aspect-[16/9] w-full animate-pulse rounded-3xl bg-white/10" />
        </main>
      }
    >
      <ProjectCaseStudy params={params} />
    </Suspense>
  );
}
