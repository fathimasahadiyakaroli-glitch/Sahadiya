"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import { SERVICES, SITE_CONFIG } from "@/lib/data";
import { cn } from "@/lib/utils";
import { GlassButton } from "./GlassButton";
import { Reveal } from "./Reveal";

type FormValues = {
  fullName: string;
  email: string;
  businessName: string;
  service: string;
  details: string;
  companyWebsite: string; // Honeypot
};

type SubmitStatus =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success"; message: string }
  | {
      type: "error";
      message: string;
      configRequired?: boolean;
      fieldErrors?: Record<string, string>;
    };

const INITIAL_FORM: FormValues = {
  fullName: "",
  email: "",
  businessName: "",
  service: SERVICES[0].title,
  details: "",
  companyWebsite: "",
};

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  "Comprehensive Digital Marketing Strategy",
];

export function Contact() {
  const [form, setForm] = useState<FormValues>(INITIAL_FORM);
  const [status, setStatus] = useState<SubmitStatus>({ type: "idle" });
  const mountedAtRef = useRef<number>(0);

  useEffect(() => {
    mountedAtRef.current = Date.now();

    const handleSelectService = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail) {
        setForm((prev) => ({ ...prev, service: customEvent.detail }));
      }
    };

    window.addEventListener("select-service", handleSelectService);
    return () =>
      window.removeEventListener("select-service", handleSelectService);
  }, []);

  const updateField = (field: keyof FormValues, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (status.type === "error" && status.fieldErrors?.[field]) {
      const nextErrors = { ...status.fieldErrors };
      delete nextErrors[field];
      setStatus({ ...status, fieldErrors: nextErrors });
    }
  };

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (form.businessName.trim().length < 2) {
      errors.businessName = "Please enter your business or brand name.";
    }
    if (!form.service) {
      errors.service = "Please select a required service.";
    }
    if (form.details.trim().length < 15) {
      errors.details =
        "Please describe your project goals (at least 15 characters).";
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setStatus({
        type: "error",
        message: "Please complete all required fields correctly.",
        fieldErrors: clientErrors,
      });
      return;
    }

    setStatus({ type: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          startedAt: mountedAtRef.current,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        configRequired?: boolean;
        fieldErrors?: Record<string, string>;
      };

      if (response.ok && data.ok) {
        setStatus({
          type: "success",
          message:
            data.message ||
            "Thank you! Your enquiry has been sent successfully.",
        });
        setForm({ ...INITIAL_FORM, service: form.service });
        mountedAtRef.current = Date.now();
        return;
      }

      setStatus({
        type: "error",
        message:
          data.error ||
          "Unable to send your enquiry right now. Please try WhatsApp or direct email.",
        configRequired: data.configRequired,
        fieldErrors: data.fieldErrors,
      });
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while sending your enquiry. Please use WhatsApp or email directly.",
      });
    }
  };

  const fieldError = (key: string) =>
    status.type === "error" ? status.fieldErrors?.[key] : undefined;

  return (
    <section
      id="contact"
      className="relative border-t border-white/10 bg-[#131720]/35 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left Column: Direct Conversion Channels */}
        <Reveal className="lg:col-span-5">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#A6E3D0] uppercase">
            09 &nbsp;/&nbsp; Contact &amp; Enquiries
          </p>
          <h2 className="mt-4 font-heading text-3xl leading-[1.15] font-bold tracking-tight text-[#F5F5F5] sm:text-4xl lg:text-[44px]">
            Let&apos;s Discuss Your Next Growth Step.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A3AAB5]">
            Share your business goals, timeline, and marketing priorities.
            Whether you need SEO clarity, strategic content, or a conversion-ready
            website, let&apos;s map out the right approach.
          </p>

          <div className="mt-8 space-y-4">
            {/* WhatsApp Direct Card */}
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#131720] p-4 transition-all hover:border-[#A6E3D0]/45"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#A6E3D0]/25 bg-[#A6E3D0]/10 text-[#A6E3D0]">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-heading text-sm font-semibold text-[#F5F5F5]">
                    WhatsApp Consultation
                  </p>
                  <p className="text-xs text-[#A3AAB5]">
                    {SITE_CONFIG.phoneDisplay} · Quick project chat
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-[#A3AAB5] transition-colors group-hover:text-[#A6E3D0]" />
            </a>

            {/* Direct Email Card */}
            <a
              href={`mailto:${SITE_CONFIG.email}?subject=Digital%20Marketing%20Project%20Enquiry`}
              className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#131720] p-4 transition-all hover:border-[#A6E3D0]/45"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#F5F5F5]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-heading text-sm font-semibold text-[#F5F5F5]">
                    {SITE_CONFIG.email}
                  </p>
                  <p className="text-xs text-[#A3AAB5]">
                    Direct email for project enquiries
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-[#A3AAB5] transition-colors group-hover:text-[#A6E3D0]" />
            </a>

            {/* LinkedIn Card */}
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#131720] p-4 transition-all hover:border-[#A6E3D0]/45"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#B6A0FF]/25 bg-[#B6A0FF]/10 text-[#B6A0FF]">
                  <span className="font-heading text-sm font-bold">in</span>
                </div>
                <div>
                  <p className="font-heading text-sm font-semibold text-[#F5F5F5]">
                    Connect on LinkedIn
                  </p>
                  <p className="text-xs text-[#A3AAB5]">
                    Fathima Sahadiya · Professional Profile
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-[#A3AAB5] transition-colors group-hover:text-[#A6E3D0]" />
            </a>
          </div>

          <div className="mt-7 inline-flex items-center gap-2.5 text-sm text-[#A3AAB5]">
            <MapPin className="h-4 w-4 text-[#A6E3D0]" aria-hidden="true" />
            <span>Based in {SITE_CONFIG.location} · Serving India &amp; Remote</span>
          </div>
        </Reveal>

        {/* Right Column: Validated Enquiry Form */}
        <Reveal delay={0.08} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[28px] border border-white/12 bg-[#131720]/90 p-6 shadow-[0_28px_70px_-22px_rgba(0,0,0,0.85)] sm:p-9"
          >
            {/* Honeypot spam protection */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="companyWebsite">Company Website</label>
              <input
                id="companyWebsite"
                name="companyWebsite"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.companyWebsite}
                onChange={(e) => updateField("companyWebsite", e.target.value)}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-2 block text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase"
                >
                  Full Name <span className="text-[#A6E3D0]">*</span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your full name"
                  value={form.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  aria-invalid={Boolean(fieldError("fullName"))}
                  className={cn(
                    "w-full rounded-xl border bg-[#0B0D12]/80 px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#A3AAB5]/50 transition-colors focus:border-[#A6E3D0] focus:outline-none",
                    fieldError("fullName") ? "border-red-400/70" : "border-white/12"
                  )}
                />
                {fieldError("fullName") && (
                  <p className="mt-1.5 text-xs text-red-400">
                    {fieldError("fullName")}
                  </p>
                )}
              </div>

              {/* Email Address */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase"
                >
                  Email Address <span className="text-[#A6E3D0]">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  aria-invalid={Boolean(fieldError("email"))}
                  className={cn(
                    "w-full rounded-xl border bg-[#0B0D12]/80 px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#A3AAB5]/50 transition-colors focus:border-[#A6E3D0] focus:outline-none",
                    fieldError("email") ? "border-red-400/70" : "border-white/12"
                  )}
                />
                {fieldError("email") && (
                  <p className="mt-1.5 text-xs text-red-400">
                    {fieldError("email")}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {/* Business Name */}
              <div>
                <label
                  htmlFor="businessName"
                  className="mb-2 block text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase"
                >
                  Business Name <span className="text-[#A6E3D0]">*</span>
                </label>
                <input
                  id="businessName"
                  name="businessName"
                  type="text"
                  required
                  autoComplete="organization"
                  placeholder="Your company or brand"
                  value={form.businessName}
                  onChange={(e) => updateField("businessName", e.target.value)}
                  aria-invalid={Boolean(fieldError("businessName"))}
                  className={cn(
                    "w-full rounded-xl border bg-[#0B0D12]/80 px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#A3AAB5]/50 transition-colors focus:border-[#A6E3D0] focus:outline-none",
                    fieldError("businessName")
                      ? "border-red-400/70"
                      : "border-white/12"
                  )}
                />
                {fieldError("businessName") && (
                  <p className="mt-1.5 text-xs text-red-400">
                    {fieldError("businessName")}
                  </p>
                )}
              </div>

              {/* Required Service */}
              <div>
                <label
                  htmlFor="service"
                  className="mb-2 block text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase"
                >
                  Required Service <span className="text-[#A6E3D0]">*</span>
                </label>
                <select
                  id="service"
                  name="service"
                  value={form.service}
                  onChange={(e) => updateField("service", e.target.value)}
                  className="w-full rounded-xl border border-white/12 bg-[#0B0D12] px-4 py-3 text-sm text-[#F5F5F5] transition-colors focus:border-[#A6E3D0] focus:outline-none"
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option} className="bg-[#0B0D12]">
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Project Details */}
            <div className="mt-5">
              <label
                htmlFor="details"
                className="mb-2 block text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase"
              >
                Project Details <span className="text-[#A6E3D0]">*</span>
              </label>
              <textarea
                id="details"
                name="details"
                rows={4}
                required
                placeholder="Tell me briefly about your business, website (if any), and what goals you want to achieve..."
                value={form.details}
                onChange={(e) => updateField("details", e.target.value)}
                aria-invalid={Boolean(fieldError("details"))}
                className={cn(
                  "w-full resize-y rounded-xl border bg-[#0B0D12]/80 px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#A3AAB5]/50 transition-colors focus:border-[#A6E3D0] focus:outline-none",
                  fieldError("details") ? "border-red-400/70" : "border-white/12"
                )}
              />
              {fieldError("details") && (
                <p className="mt-1.5 text-xs text-red-400">
                  {fieldError("details")}
                </p>
              )}
            </div>

            {/* Feedback Banner */}
            {status.type === "success" && (
              <div
                role="status"
                className="mt-5 flex items-start gap-3 rounded-2xl border border-[#A6E3D0]/35 bg-[#A6E3D0]/10 p-4 text-sm text-[#F5F5F5]"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#A6E3D0]"
                  aria-hidden="true"
                />
                <span>{status.message}</span>
              </div>
            )}

            {status.type === "error" && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-400/35 bg-amber-400/10 p-4 text-sm text-[#F5F5F5]"
              >
                <AlertCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-amber-300"
                  aria-hidden="true"
                />
                <div>
                  <p>{status.message}</p>
                  {status.configRequired && (
                    <p className="mt-1.5 text-xs text-[#A3AAB5]">
                      For site owners: add{" "}
                      <code className="text-[#A6E3D0]">RESEND_API_KEY</code> and{" "}
                      <code className="text-[#A6E3D0]">CONTACT_TO_EMAIL</code>{" "}
                      (or{" "}
                      <code className="text-[#A6E3D0]">CONTACT_WEBHOOK_URL</code>)
                      in <code className="text-[#A6E3D0]">.env.local</code> to
                      enable live email delivery.
                    </p>
                  )}
                </div>
              </div>
            )}

            <div className="mt-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <GlassButton
                type="submit"
                variant="primary"
                size="lg"
                disabled={status.type === "submitting"}
              >
                {status.type === "submitting"
                  ? "Sending Enquiry..."
                  : "Send Project Enquiry"}
                <Send className="h-4 w-4" aria-hidden="true" />
              </GlassButton>
              <span className="text-xs text-[#A3AAB5]">
                Protected against spam · Clear response within 1–2 business days
              </span>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
