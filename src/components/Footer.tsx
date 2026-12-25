import { getTranslations } from "next-intl/server";
import { Mail, MessageCircle } from "lucide-react";
import { FacebookIcon, GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { Link } from "@/i18n/navigation";
import { personalInfo, type Locale } from "@/data/portfolio";

export async function Footer({ locale }: { locale: Locale }) {
  const tFooter = await getTranslations({ locale, namespace: "Footer" });
  const tNav = await getTranslations({ locale, namespace: "Nav" });

  const socials = [
    { label: "GitHub", href: personalInfo.social.github, icon: GitHubIcon },
    { label: "LinkedIn", href: personalInfo.social.linkedin, icon: LinkedInIcon },
    { label: "WhatsApp", href: personalInfo.social.whatsapp, icon: MessageCircle },
    { label: "Facebook", href: personalInfo.social.facebook, icon: FacebookIcon },
    { label: "Email", href: `mailto:${personalInfo.email}`, icon: Mail },
  ];

  const links = [
    { label: tNav("about"), href: "/#about" },
    { label: tNav("services"), href: "/#services" },
    { label: tNav("process"), href: "/#process" },
    { label: tNav("skills"), href: "/#skills" },
    { label: tNav("projects"), href: "/projects" },
    { label: tNav("contact"), href: "/#contact" },
  ];

  return (
    <footer className="mt-auto border-t border-white/[0.08] bg-[#02050e]">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              dir="ltr"
              className="inline-block font-display text-2xl font-bold tracking-tight text-white"
            >
              {personalInfo.brand}
              <span className="text-cyan-400">{personalInfo.brandAccent}</span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
              {personalInfo.bio[locale]}
            </p>
          </div>

          <div>
            <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-slate-400">
              {tFooter("quickLinks")}
            </h3>
            <ul className="grid grid-cols-2 gap-y-2 text-sm text-slate-300">
              {links.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition hover:text-cyan-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-slate-400">
              {tFooter("connect")}
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {socials.map((item) => {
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
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-300"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; 2026{" "}
            <span dir="ltr" className="inline-block">
              {personalInfo.brand}
              {personalInfo.brandAccent}
            </span>
            . {tFooter("rights")}
          </p>
          <p className="font-mono text-[11px] text-slate-500">
            {tFooter("builtWith")}
          </p>
        </div>
      </div>
    </footer>
  );
}
