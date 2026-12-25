"use client";

import { useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import emailjs from "@emailjs/browser";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import { personalInfo, type Locale } from "@/data/portfolio";
import { contactSchema } from "@/lib/contact-schema";
import { Reveal } from "./Reveal";

type FormStatus =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success" }
  | { type: "error"; message: string };

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const t = useTranslations("Contact");
  const locale = useLocale() as Locale;

  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<FormStatus>({ type: "idle" });
  const [errors, setErrors] = useState<FieldErrors>({});

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Custom E-Commerce Store",
    message: "",
    website: "", // Honeypot
  });

  const projectTypes = [
    { value: "Custom E-Commerce Store", label: t("typeFullstack") },
    { value: "Clinic / Appointment Booking System", label: t("typeDashboard") },
    { value: "Operations Dashboard / SaaS", label: t("typeEcommerce") },
    { value: "Hiring / Partnership / Other", label: t("typeOther") },
  ];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: open mail client if clipboard is blocked
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  const mapValidationMessage = (code: string): string => {
    switch (code) {
      case "name_short":
        return t("valNameShort");
      case "name_long":
        return t("valNameLong");
      case "email_invalid":
        return t("valEmailInvalid");
      case "message_short":
        return t("valMessageShort");
      case "message_long":
        return t("valMessageLong");
      default:
        return t("errorGeneric");
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});

    const parsed = contactSchema.safeParse(formData);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (field === "website") {
          // Silently treat honeypot submission as success
          setStatus({ type: "success" });
          return;
        }
        if (field === "name" || field === "email" || field === "message") {
          nextErrors[field] = mapValidationMessage(issue.message);
        }
      }
      setErrors(nextErrors);
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({ type: "error", message: t("errorConfig") });
      return;
    }

    setStatus({ type: "submitting" });

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: parsed.data.name,
          email: parsed.data.email,
          message: `[${parsed.data.projectType}]\n\n${parsed.data.message}`,
        },
        { publicKey },
      );

      setStatus({ type: "success" });
      setFormData({
        name: "",
        email: "",
        projectType: "Custom E-Commerce Store",
        message: "",
        website: "",
      });
    } catch {
      setStatus({ type: "error", message: t("errorGeneric") });
    }
  };

  return (
    <section
      id="contact"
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

        <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          {/* Direct Channels Column */}
          <Reveal className="space-y-4">
            <h3 className="font-display text-xl font-semibold text-white">
              {t("infoTitle")}
            </h3>

            {/* Email Card (clickable + Copy button) */}
            <div className="rounded-2xl border border-white/[0.08] bg-slate-900/60 p-4 transition hover:border-cyan-400/30">
              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex min-w-0 items-center gap-3.5 group"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">{t("emailLabel")}</p>
                    <p
                      dir="ltr"
                      className="truncate text-sm font-medium text-slate-100 transition group-hover:text-cyan-300"
                    >
                      {personalInfo.email}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? t("copied") : t("copy")}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-300">{t("copied")}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{t("copy")}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* WhatsApp Direct Chat Card */}
            <a
              href={personalInfo.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-slate-900/60 p-4 transition hover:border-emerald-400/35 hover:bg-slate-900/90"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-400">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">{t("whatsappLabel")}</p>
                  <p
                    dir="ltr"
                    className="truncate text-sm font-medium text-slate-100 transition group-hover:text-emerald-300"
                  >
                    {personalInfo.phone}
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                {t("chatNow")}
              </span>
            </a>

            {/* Location Card */}
            <div className="flex items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-slate-900/60 p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-400">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-400">{t("locationLabel")}</p>
                <p className="text-sm font-medium text-slate-100">
                  {personalInfo.location[locale]}
                </p>
              </div>
            </div>

            {/* Response Time Guarantee */}
            <div className="flex items-center gap-2.5 rounded-2xl border border-cyan-400/15 bg-cyan-400/[0.04] px-4 py-3 text-xs text-cyan-200">
              <Clock className="h-4 w-4 shrink-0 text-cyan-400" />
              <span>{personalInfo.responseTime[locale]}</span>
            </div>
          </Reveal>

          {/* Validated Project Brief Form */}
          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-white/[0.08] bg-slate-900/60 p-6 sm:p-8"
            >
              <h3 className="mb-6 font-display text-xl font-semibold text-white">
                {t("formTitle")}
              </h3>

              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, website: e.target.value }))
                  }
                />
              </div>

              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-slate-300"
                    >
                      {t("nameLabel")}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                      placeholder={t("namePlaceholder")}
                      aria-invalid={Boolean(errors.name)}
                      className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium text-slate-300"
                    >
                      {t("emailFieldLabel")}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      placeholder={t("emailPlaceholder")}
                      aria-invalid={Boolean(errors.email)}
                      className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-project-type"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    {t("projectTypeLabel")}
                  </label>
                  <select
                    id="contact-project-type"
                    name="projectType"
                    value={formData.projectType}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        projectType: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                  >
                    {projectTypes.map((opt) => (
                      <option
                        key={opt.value}
                        value={opt.value}
                        className="bg-slate-950 text-white"
                      >
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    {t("messageLabel")}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }))
                    }
                    placeholder={t("messagePlaceholder")}
                    aria-invalid={Boolean(errors.message)}
                    className="w-full resize-none rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Inline Status Banner (Replaces browser alert()) */}
                {status.type === "success" && (
                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-2xl border border-emerald-400/25 bg-emerald-400/10 p-4 text-sm text-emerald-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                    <div>
                      <p className="font-semibold text-emerald-100">
                        {t("successTitle")}
                      </p>
                      <p className="mt-0.5 text-xs text-emerald-200/90">
                        {t("successBody")}
                      </p>
                    </div>
                  </div>
                )}

                {status.type === "error" && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-2xl border border-rose-400/25 bg-rose-400/10 p-4 text-sm text-rose-200"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                    <div>
                      <p className="font-semibold text-rose-100">
                        {t("errorTitle")}
                      </p>
                      <p className="mt-0.5 text-xs text-rose-200/90">
                        {status.message}
                      </p>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status.type === "submitting"}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/15 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  {status.type === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>{t("sending")}</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>{t("submit")}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
