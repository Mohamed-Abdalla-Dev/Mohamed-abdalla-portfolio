"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Menu, X, Globe, ArrowUpRight } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { personalInfo } from "@/data/portfolio";
import type { AppLocale } from "@/i18n/routing";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const t = useTranslations("Nav");
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();

  const nextLocale: AppLocale = locale === "en" ? "ar" : "en";
  const isHome = pathname === "/";

  // Full document URL for locale switching: cleanly flips <html dir="rtl"|"ltr">,
  // fonts, and resets scroll to top without Next.js soft-nav footer jump glitches.
  const switchLocaleHref = `/${nextLocale}${pathname === "/" ? "" : pathname}`;

  const navItems = [
    { label: t("projects"), href: isHome ? "#projects" : "/projects", isAnchor: isHome, isProjects: true },
    { label: t("services"), href: isHome ? "#services" : "/#services", isAnchor: isHome },
    { label: t("about"), href: isHome ? "#about" : "/#about", isAnchor: isHome },
    { label: t("process"), href: isHome ? "#process" : "/#process", isAnchor: isHome },
    { label: t("skills"), href: isHome ? "#skills" : "/#skills", isAnchor: isHome },
  ];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[100] focus:rounded-full focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        {t("skipToContent")}
      </a>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#030712]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-10">
          <Link
            href="/"
            dir="ltr"
            className="group inline-flex items-center rounded-md font-display text-lg font-bold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:text-xl"
          >
            <span>{personalInfo.brand}</span>
            <span className="text-cyan-400 transition group-hover:text-cyan-300">
              {personalInfo.brandAccent}
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 md:flex"
          >
            {navItems.map((item) =>
              item.isAnchor ? (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-slate-300 transition hover:text-cyan-300"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition hover:text-cyan-300 ${
                    item.isProjects && pathname.startsWith("/projects")
                      ? "text-cyan-400"
                      : "text-slate-300"
                  }`}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={switchLocaleHref}
              aria-label={`Switch language to ${nextLocale === "ar" ? "Arabic" : "English"}`}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Globe className="h-3.5 w-3.5 text-cyan-400" />
              <span>{t("switchLang")}</span>
            </a>

            {isHome ? (
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                <span>{t("cta")}</span>
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
              </a>
            ) : (
              <Link
                href="/#contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                <span>{t("cta")}</span>
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
              </Link>
            )}
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <a
              href={switchLocaleHref}
              aria-label={`Switch language to ${nextLocale === "ar" ? "Arabic" : "English"}`}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-semibold text-slate-200"
            >
              <Globe className="h-3.5 w-3.5 text-cyan-400" />
              <span>{t("switchLang")}</span>
            </a>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={t("toggleMenu")}
              aria-expanded={isOpen}
              className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] p-2 text-slate-200 transition hover:border-cyan-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="border-t border-white/[0.08] bg-[#030712]/95 px-4 pb-5 pt-3 backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-1">
              {navItems.map((item) =>
                item.isAnchor ? (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/[0.05] hover:text-cyan-300"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/[0.05] hover:text-cyan-300"
                  >
                    {item.label}
                  </Link>
                ),
              )}
              {isHome ? (
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  <span>{t("cta")}</span>
                  <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                </a>
              ) : (
                <Link
                  href="/#contact"
                  onClick={() => setIsOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  <span>{t("cta")}</span>
                  <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                </Link>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
