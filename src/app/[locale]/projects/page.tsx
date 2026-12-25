import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { ProjectsGallery } from "@/components/ProjectsGallery";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};

  const t = await getTranslations({ locale, namespace: "Meta" });

  return {
    title: t("projectsTitle"),
    description: t("projectsDescription"),
    alternates: {
      canonical: `/${locale}/projects`,
      languages: {
        en: "/en/projects",
        ar: "/ar/projects",
      },
    },
  };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "Projects" });

  return (
    <main id="main-content" className="flex-1 pt-28 pb-20 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-10">
          <Link
            href="/"
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-cyan-300"
          >
            <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" />
            <span>{t("backHome")}</span>
          </Link>

          <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
            {t("allTitle")}
            <span className="text-cyan-400">{t("allTitleHighlight")}</span>
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-400 sm:text-lg">
            {t("allSubtitle")}
          </p>
        </div>

        <ProjectsGallery />
      </div>
    </main>
  );
}
