import { getTranslations } from "next-intl/server";
import { processSteps, type Locale } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export async function Process({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Process" });

  return (
    <section
      id="process"
      className="border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            {t("eyebrow")}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            {t("title")}
            <span className="text-cyan-400">{t("titleHighlight")}</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            {t("subtitle")}
          </p>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.07}>
              <div className="relative flex h-full flex-col rounded-3xl border border-white/[0.08] bg-slate-900/50 p-6 transition hover:border-cyan-400/30">
                <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 font-mono text-sm font-bold text-cyan-300">
                  {item.step}
                </span>
                <h3 className="font-display text-lg font-semibold text-white">
                  {item.title[locale]}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {item.description[locale]}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
