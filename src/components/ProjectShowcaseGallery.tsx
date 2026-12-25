"use client";

import { useState } from "react";
import Image from "next/image";
import { Lock, MessageCircle, Monitor } from "lucide-react";
import type { Locale, ProjectScreen } from "@/data/portfolio";

interface ProjectShowcaseGalleryProps {
  title: string;
  liveUrl: string;
  fallbackImage: string;
  screens?: ProjectScreen[];
  locale: Locale;
  whatsappBaseUrl: string;
  labels: {
    privateBadge: string;
    adminDemoTitle: string;
    adminDemoSubtitle: string;
    adminDemoCta: string;
  };
}

export function ProjectShowcaseGallery({
  title,
  liveUrl,
  fallbackImage,
  screens,
  locale,
  whatsappBaseUrl,
  labels,
}: ProjectShowcaseGalleryProps) {
  const items: ProjectScreen[] =
    screens && screens.length > 0
      ? screens
      : [
          {
            id: "main",
            label: { en: title, ar: title },
            image: fallbackImage,
            caption: { en: "", ar: "" },
          },
        ];

  const [activeId, setActiveId] = useState(items[0].id);
  const activeScreen = items.find((item) => item.id === activeId) ?? items[0];
  const hasMultiple = items.length > 1;
  const hasAdminScreen = items.some((item) => item.isAdmin);

  const prefilledText =
    locale === "ar"
      ? `مرحباً محمد، أود تجربة لوحة التحكم الحية لمشروع: ${title}`
      : `Hi Mohamed, I'd love a live walkthrough of the admin dashboard for: ${title}`;

  const whatsappHref = `${whatsappBaseUrl}?text=${encodeURIComponent(prefilledText)}`;

  return (
    <div className="mb-12 space-y-4">
      {/* Screen Switcher Tabs (only shown for multi-screen platforms with Admin Dashboards) */}
      {hasMultiple && (
        <div
          role="tablist"
          aria-label={locale === "ar" ? "شاشات النظام" : "System views"}
          className="flex flex-wrap items-center justify-between gap-3"
        >
          <div className="inline-flex flex-wrap items-center gap-2 rounded-2xl border border-white/[0.08] bg-slate-900/75 p-1.5">
            {items.map((screen) => {
              const isActive = screen.id === activeScreen.id;
              return (
                <button
                  key={screen.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(screen.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    isActive
                      ? "bg-cyan-400 text-slate-950 shadow-md shadow-cyan-500/20"
                      : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  {screen.isAdmin ? (
                    <Lock className="h-3.5 w-3.5" />
                  ) : (
                    <Monitor className="h-3.5 w-3.5" />
                  )}
                  <span>{screen.label[locale]}</span>
                </button>
              );
            })}
          </div>

          {activeScreen.isAdmin && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <Lock className="h-3 w-3" />
              <span>{labels.privateBadge}</span>
            </span>
          )}
        </div>
      )}

      {/* Browser Frame Container */}
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/90 shadow-2xl">
        <div
          aria-hidden="true"
          className="flex items-center justify-between border-b border-white/[0.08] bg-slate-950/80 px-4 py-2.5"
        >
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400/80" />
          </div>
          <span
            dir="ltr"
            className="truncate font-mono text-[11px] text-slate-400"
          >
            {liveUrl.replace(/^https?:\/\//, "")}
          </span>
          <span className="w-10" />
        </div>

        <div className="relative w-full bg-slate-950">
          <Image
            key={activeScreen.id}
            src={activeScreen.image}
            alt={`${title} — ${activeScreen.label[locale]}`}
            width={1600}
            height={1000}
            priority
            sizes="(max-width: 1024px) 100vw, 1120px"
            className="h-auto w-full object-contain"
          />
        </div>

        {activeScreen.caption[locale] && (
          <div className="border-t border-white/[0.08] bg-slate-950/80 px-5 py-3.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
            {activeScreen.caption[locale]}
          </div>
        )}
      </div>

      {/* Subtle WhatsApp CTA for Private Admin Walkthrough */}
      {hasAdminScreen && (
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.05] px-5 py-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-300">
              <Lock className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                {labels.adminDemoTitle}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                {labels.adminDemoSubtitle}
              </p>
            </div>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-emerald-400 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-300 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{labels.adminDemoCta}</span>
          </a>
        </div>
      )}
    </div>
  );
}
