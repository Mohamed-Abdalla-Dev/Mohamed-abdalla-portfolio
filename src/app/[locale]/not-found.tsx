import { useTranslations } from "next-intl";
import { ArrowLeft, FolderKanban } from "lucide-react";
import { Link } from "@/i18n/navigation";

export default function NotFoundPage() {
  const t = useTranslations("NotFound");

  return (
    <main
      id="main-content"
      className="flex flex-1 flex-col items-center justify-center px-4 py-36 text-center"
    >
      <p className="font-mono text-sm font-semibold tracking-widest text-cyan-400">
        {t("code")}
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
        {t("title")}
      </h1>
      <p className="mt-4 max-w-md text-base text-slate-400">{t("desc")}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
        >
          <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" />
          <span>{t("backHome")}</span>
        </Link>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-300"
        >
          <FolderKanban className="h-4 w-4" />
          <span>{t("viewProjects")}</span>
        </Link>
      </div>
    </main>
  );
}
