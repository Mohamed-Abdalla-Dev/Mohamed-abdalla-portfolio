import { getTranslations } from "next-intl/server";
import { Code2, Database, LayoutDashboard, ShieldCheck } from "lucide-react";
import { services, type Locale, type ServiceItem } from "@/data/portfolio";
import { Reveal } from "./Reveal";

const iconMap: Record<ServiceItem["icon"], typeof Code2> = {
  app: Code2,
  dashboard: LayoutDashboard,
  auth: ShieldCheck,
  database: Database,
};

export async function Services({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Services" });

  return (
    <section
      id="services"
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

        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon];
            return (
              <Reveal key={service.id} delay={idx * 0.06}>
                <article className="group flex h-full flex-col justify-between rounded-3xl border border-white/[0.08] bg-slate-900/50 p-6 transition hover:border-cyan-400/35 hover:bg-slate-900/80 sm:p-7">
                  <div>
                    <div className="mb-5 flex items-center gap-3.5">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-400 transition group-hover:scale-105 group-hover:bg-cyan-400/15">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                        {service.title[locale]}
                      </h3>
                    </div>

                    <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                      {service.description[locale]}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5">
                    {service.deliverables.map((item) => (
                      <span
                        key={item.en}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-slate-200"
                      >
                        {item[locale]}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
