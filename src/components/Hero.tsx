import Image from "next/image";
import { getTranslations } from "next-intl/server";
import {
  ArrowRight,
  Globe,
  Layers,
  Mail,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { coreValueStrip, personalInfo, type Locale } from "@/data/portfolio";

export async function Hero({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Hero" });

  const socialItems = [
    {
      label: "GitHub",
      href: personalInfo.social.github,
      icon: GitHubIcon,
    },
    {
      label: "LinkedIn",
      href: personalInfo.social.linkedin,
      icon: LinkedInIcon,
    },
    {
      label: "WhatsApp",
      href: personalInfo.social.whatsapp,
      icon: MessageCircle,
    },
    {
      label: "Email",
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
    },
  ];

  const metrics = [
    {
      value: t("statProjectsValue"),
      label: t("statProjectsLabel"),
      icon: Sparkles,
      accent: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
    },
    {
      value: t("statStackValue"),
      label: t("statStackLabel"),
      icon: Layers,
      accent: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    },
    {
      value: t("statBilingualValue"),
      label: t("statBilingualLabel"),
      icon: Globe,
      accent: "text-sky-400 bg-sky-400/10 border-sky-400/20",
    },
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Ambient architectural lighting + subtle grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="bg-grid-pattern absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center_top,black_25%,transparent_75%)]" />
        <div className="absolute -top-32 start-1/2 h-[460px] w-[860px] -translate-x-1/2 rounded-full bg-cyan-500/[0.14] blur-[130px] rtl:translate-x-1/2" />
        <div className="absolute top-1/2 start-1/4 h-72 w-72 rounded-full bg-teal-500/[0.08] blur-[110px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          {/* Founder Identity & Availability Pill */}
          <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-2.5 rounded-full border border-white/10 bg-slate-900/80 py-1.5 ps-2 pe-3.5 shadow-lg shadow-black/20 backdrop-blur-md sm:gap-3 sm:pe-4">
            <div className="relative h-8 w-8 overflow-hidden rounded-full ring-2 ring-cyan-400/40">
              <Image
                src={personalInfo.avatar}
                alt={personalInfo.name[locale]}
                fill
                sizes="32px"
                className="object-cover object-top"
              />
            </div>
            <span className="text-xs font-semibold text-white sm:text-sm">
              {personalInfo.name[locale]}
            </span>
            <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="hidden sm:inline">{t("available")}</span>
              <span className="sm:hidden">
                {locale === "ar" ? "متاح لمشاريع جديدة" : "Available"}
              </span>
            </span>
          </div>

          {/* Wide, Spacious Editorial Headline */}
          <h1 className="mt-7 font-display text-[1.95rem] font-bold leading-[1.15] tracking-tight text-white sm:mt-8 sm:text-5xl lg:text-[3.55rem] xl:text-[3.85rem] rtl:leading-[1.28]">
            {t("headlineBefore")}
            <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-teal-300 bg-clip-text text-transparent">
              {t("headlineHighlight")}
            </span>
            {t("headlineAfter")}
          </h1>

          {/* Focused Business Value Subtitle */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg lg:text-[1.15rem]">
            {t("bio")}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-full bg-cyan-400 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300 sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <span>{t("ctaPrimary")}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/50 hover:bg-white/[0.08] hover:text-cyan-300 sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span>{t("ctaSecondary")}</span>
            </a>
          </div>

          {/* Direct Social Channels */}
          <div className="mt-7 flex items-center justify-center gap-2.5">
            {socialItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  aria-label={item.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Spacious Bento Credibility Strip */}
        <div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-3">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.label}
                className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-slate-900/55 px-5 py-4 backdrop-blur-sm transition hover:border-cyan-400/25"
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${metric.accent}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p
                    dir="ltr"
                    className="font-display text-lg font-bold text-white rtl:text-right sm:text-xl"
                  >
                    {metric.value}
                  </p>
                  <p className="text-xs text-slate-400 sm:text-sm">
                    {metric.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Core Value Pillars Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5 border-t border-white/[0.07] pt-8">
          {coreValueStrip.map((item) => (
            <span
              key={item.en}
              className="rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/35 hover:text-cyan-200 sm:text-sm"
            >
              {item[locale]}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
