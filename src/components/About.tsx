import Image from "next/image";
import { getTranslations } from "next-intl/server";
import {
  CheckCircle2,
  Database,
  Layers,
  MapPin,
  Rocket,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { personalInfo, type Locale } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export async function About({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "About" });

  const pillars = [t("pillar1"), t("pillar2"), t("pillar3")];

  const architectureLayers = [
    {
      tag: t("layer1Tag"),
      title: t("layer1Title"),
      desc: t("layer1Desc"),
      icon: Layers,
      accent: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
    },
    {
      tag: t("layer2Tag"),
      title: t("layer2Title"),
      desc: t("layer2Desc"),
      icon: ShieldCheck,
      accent: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    },
    {
      tag: t("layer3Tag"),
      title: t("layer3Title"),
      desc: t("layer3Desc"),
      icon: Database,
      accent: "text-sky-400 bg-sky-400/10 border-sky-400/20",
    },
    {
      tag: t("layer4Tag"),
      title: t("layer4Title"),
      desc: t("layer4Desc"),
      icon: Rocket,
      accent: "text-teal-400 bg-teal-400/10 border-teal-400/20",
    },
  ];

  return (
    <section
      id="about"
      className="relative border-t border-white/[0.06] bg-slate-950/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Narrative Side */}
          <Reveal className="space-y-6">
            <span className="inline-block font-mono text-xs uppercase tracking-widest text-cyan-400">
              {t("eyebrow")}
            </span>

            <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
              {t("title")}
              <span className="text-cyan-400">{t("titleHighlight")}</span>
            </h2>

            {/* Refined Founder Profile Strip */}
            <div className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-slate-900/60 p-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl ring-1 ring-white/15">
                <Image
                  src={personalInfo.avatar}
                  alt={personalInfo.name[locale]}
                  fill
                  sizes="64px"
                  className="object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <p className="font-display text-base font-bold text-white">
                  {personalInfo.name[locale]}
                </p>
                <p className="text-xs font-medium text-cyan-300 sm:text-sm">
                  {personalInfo.role[locale]}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                  <span>{personalInfo.location[locale]}</span>
                </p>
              </div>
            </div>

            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              {t("p1")}
            </p>
            <p className="text-base leading-relaxed text-slate-400">
              {t("p2")}
            </p>

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-6">
              <p className="mb-4 text-sm font-semibold text-white">
                {t("pillarsTitle")}
              </p>
              <ul className="space-y-3">
                {pillars.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-6 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span>{t("cta")}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
              </a>
            </div>
          </Reveal>

          {/* 4 Client Value Pillars Card */}
          <Reveal delay={0.12}>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-2xl sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 end-0 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl"
              />

              <div className="mb-6 flex items-center justify-between border-b border-white/[0.08] pb-5">
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {t("archTitle")}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                    {t("archSubtitle")}
                  </p>
                </div>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
                </div>
              </div>

              <div className="space-y-3.5">
                {architectureLayers.map((layer) => {
                  const Icon = layer.icon;
                  return (
                    <div
                      key={layer.tag}
                      className="group rounded-2xl border border-white/[0.07] bg-slate-950/70 p-4 transition hover:border-cyan-400/30"
                    >
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${layer.accent}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <span className="font-mono text-[11px] font-medium tracking-wider text-slate-400">
                            {layer.tag}
                          </span>
                          <h4 className="mt-0.5 text-sm font-semibold text-white sm:text-base">
                            {layer.title}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
                            {layer.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
