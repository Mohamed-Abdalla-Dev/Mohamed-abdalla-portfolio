import type { MetadataRoute } from "next";
import { projects, SITE_URL } from "@/data/portfolio";
import { routing } from "@/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["", "/projects"];
  const projectPaths = projects.map((project) => `/projects/${project.slug}`);
  const allPaths = [...staticPaths, ...projectPaths];

  return allPaths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : path === "/projects" ? 0.9 : 0.8,
      alternates: {
        languages: {
          en: `${SITE_URL}/en${path}`,
          ar: `${SITE_URL}/ar${path}`,
        },
      },
    })),
  );
}
