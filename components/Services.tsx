"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Layout,
  PenTool,
  Search,
  Share2,
  Sparkles,
  X,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/lib/data";
import { GlassButton } from "./GlassButton";
import { Reveal } from "./Reveal";

const ICON_MAP: Record<ServiceItem["iconName"], React.ComponentType<{ className?: string }>> = {
  Search,
  Sparkles,
  Share2,
  PenTool,
  BookOpen,
  Layout,
};

export function Services() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedService(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleInquireService = (serviceTitle: string) => {
    setSelectedService(null);
    window.dispatchEvent(
      new CustomEvent("select-service", { detail: serviceTitle })
    );
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="services"
      className="relative border-t border-white/10 bg-[#131720]/35 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#A6E3D0] uppercase">
            02 &nbsp;/&nbsp; Services
          </p>
          <h2 className="mt-4 font-heading text-3xl leading-[1.15] font-bold tracking-tight text-[#F5F5F5] sm:text-4xl lg:text-[44px]">
            Strategic Digital Services for Growing Businesses.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A3AAB5] sm:text-lg">
            Focused capabilities designed to help brands build search
            visibility, communicate clearly, and convert digital attention into
            real business enquiries.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <Reveal key={service.id} delay={idx * 0.05}>
                <article className="group relative flex h-full flex-col justify-between rounded-[24px] border border-white/10 bg-[#131720]/85 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#A6E3D0]/35 hover:bg-[#161b26] hover:shadow-[0_24px_50px_-22px_rgba(0,0,0,0.85)]">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#A6E3D0]/20 bg-[#A6E3D0]/10 text-[#A6E3D0] transition-colors duration-300 group-hover:border-[#A6E3D0]/45 group-hover:bg-[#A6E3D0]/15">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-heading text-xs font-semibold tracking-[0.16em] text-[#A3AAB5]/70">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-6 font-heading text-xl font-semibold tracking-tight text-[#F5F5F5]">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#A3AAB5] sm:text-[15px]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-white/8 pt-5">
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#A6E3D0] transition-colors hover:text-[#F5F5F5]"
                    >
                      Learn More
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Accessible Service Scope Modal */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0D12]/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-[28px] border border-white/15 bg-[#131720] p-6 shadow-[0_32px_80px_-16px_rgba(0,0,0,0.9)] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedService(null)}
              aria-label="Close service details"
              className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-[#A3AAB5] transition-colors hover:border-white/30 hover:text-[#F5F5F5]"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="text-xs font-semibold tracking-[0.16em] text-[#A6E3D0] uppercase">
              Service {selectedService.number}
            </span>
            <h3
              id="service-modal-title"
              className="mt-2 pr-10 font-heading text-2xl font-bold text-[#F5F5F5]"
            >
              {selectedService.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#A3AAB5] sm:text-base">
              {selectedService.description}
            </p>

            <div className="mt-6 rounded-2xl border border-white/10 bg-[#0B0D12]/65 p-5">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#F5F5F5] uppercase">
                Key Focus Areas
              </p>
              <ul className="mt-3 space-y-2.5">
                {selectedService.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#A3AAB5]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#A6E3D0]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#A3AAB5]">
              <strong className="font-medium text-[#F5F5F5]">Best suited for: </strong>
              {selectedService.idealFor}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <GlassButton
                type="button"
                variant="primary"
                size="md"
                onClick={() => handleInquireService(selectedService.title)}
              >
                Discuss This Service
                <ArrowUpRight className="h-4 w-4" />
              </GlassButton>
              <GlassButton
                type="button"
                variant="secondary"
                size="md"
                onClick={() => setSelectedService(null)}
              >
                Close
              </GlassButton>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
