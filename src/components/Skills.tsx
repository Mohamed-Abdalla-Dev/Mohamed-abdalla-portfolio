import { getTranslations } from "next-intl/server";
import {
  ArrowLeftRight,
  Atom,
  Braces,
  Cloud,
  Code2,
  CreditCard,
  Database,
  FileCode2,
  Gauge,
  GitBranch,
  Globe,
  HardDrive,
  Laptop,
  Layers,
  Lock,
  MessageCircle,
  Package,
  Palette,
  SearchCheck,
  Server,
  Smartphone,
  Table2,
  Terminal,
  Triangle,
  Wrench,
} from "lucide-react";
import {
  skillGroups,
  type Locale,
  type SkillGroup,
  type SkillIconKey,
} from "@/data/portfolio";
import { Reveal } from "./Reveal";

const groupIconMap: Record<SkillGroup["id"], typeof Code2> = {
  frontend: Code2,
  backend: Database,
  tooling: Terminal,
};

const skillIconMap: Record<SkillIconKey, typeof Code2> = {
  nextjs: Layers,
  react: Atom,
  typescript: FileCode2,
  javascript: Braces,
  tailwind: Palette,
  html: Code2,
  responsive: Smartphone,
  seo: SearchCheck,
  postgres: Database,
  cloudDb: Cloud,
  serverActions: ArrowLeftRight,
  api: Server,
  auth: Lock,
  schema: Table2,
  payments: CreditCard,
  whatsapp: MessageCircle,
  git: GitBranch,
  vercel: Triangle,
  storage: HardDrive,
  vscode: Laptop,
  packages: Package,
  design: Wrench,
  i18n: Globe,
  devtools: Gauge,
};

const accentThemes: Record<
  SkillGroup["accent"],
  {
    topBar: string;
    topGlow: string;
    iconBox: string;
    pillHover: string;
    pillIcon: string;
  }
> = {
  cyan: {
    topBar: "from-cyan-400 via-cyan-300 to-teal-400",
    topGlow: "bg-cyan-400/15",
    iconBox: "border-cyan-400/25 bg-cyan-400/10 text-cyan-300",
    pillHover: "hover:border-cyan-400/40 hover:bg-cyan-400/[0.06]",
    pillIcon: "text-cyan-400",
  },
  emerald: {
    topBar: "from-emerald-400 via-teal-400 to-cyan-400",
    topGlow: "bg-emerald-400/15",
    iconBox: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
    pillHover: "hover:border-emerald-400/40 hover:bg-emerald-400/[0.06]",
    pillIcon: "text-emerald-400",
  },
  sky: {
    topBar: "from-sky-400 via-blue-400 to-cyan-400",
    topGlow: "bg-sky-400/15",
    iconBox: "border-sky-400/25 bg-sky-400/10 text-sky-300",
    pillHover: "hover:border-sky-400/40 hover:bg-sky-400/[0.06]",
    pillIcon: "text-sky-400",
  },
};

export async function Skills({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Skills" });

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-white/[0.06] bg-slate-950/60 py-20 sm:py-28"
    >
      {/* Subtle architectural background glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-0 start-1/2 h-64 w-[620px] -translate-x-1/2 rounded-full bg-cyan-500/[0.08] blur-[120px] rtl:translate-x-1/2" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="mx-auto mb-14 max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-cyan-400/25 bg-cyan-400/[0.07] px-3.5 py-1 font-mono text-xs uppercase tracking-widest text-cyan-300">
            {t("eyebrow")}
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl lg:text-[2.5rem]">
            {t("title")}
            <span className="text-cyan-400">{t("titleHighlight")}</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
            {t("subtitle")}
          </p>
        </Reveal>

        {/* 3 Spacious Glass Bento Columns: Frontend | Backend & Data | Tools & Workflow */}
        <div className="grid gap-6 lg:grid-cols-3">
          {skillGroups.map((group, idx) => {
            const GroupIcon = groupIconMap[group.id];
            const theme = accentThemes[group.accent];

            return (
              <Reveal key={group.id} delay={idx * 0.08}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0b1120]/90 shadow-xl transition duration-300 hover:border-white/15">
                  {/* Glowing top accent line */}
                  <div
                    aria-hidden="true"
                    className={`h-[3px] w-full bg-gradient-to-r ${theme.topBar}`}
                  />
                  {/* Soft ambient top glow inside card */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-12 start-1/2 h-28 w-56 -translate-x-1/2 rounded-full blur-3xl rtl:translate-x-1/2 ${theme.topGlow}`}
                  />

                  <div className="relative flex flex-1 flex-col p-5 sm:p-7">
                    {/* Card Header */}
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${theme.iconBox}`}
                      >
                        <GroupIcon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-white">
                        {group.title[locale]}
                      </h3>
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-slate-400">
                      {group.subtitle[locale]}
                    </p>

                    {/* 2-Column Clean Skill Pills Grid */}
                    <div className="mt-6 grid grid-cols-2 gap-2 sm:gap-2.5">
                      {group.items.map((item) => {
                        const ItemIcon = skillIconMap[item.icon];
                        return (
                          <div
                            key={item.label.en}
                            className={`flex min-w-0 items-center gap-2 rounded-xl border border-white/[0.08] bg-slate-950/75 px-2.5 py-2.5 text-xs font-medium text-slate-200 transition sm:gap-2.5 sm:px-3 sm:text-[13px] ${theme.pillHover}`}
                          >
                            <ItemIcon
                              className={`h-4 w-4 shrink-0 ${theme.pillIcon}`}
                            />
                            <span className="truncate">
                              {item.label[locale]}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
