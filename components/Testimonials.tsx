import { ExternalLink, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#A6E3D0] uppercase">
              07 &nbsp;/&nbsp; Client Feedback
            </p>
            <h2 className="mt-4 font-heading text-3xl leading-[1.15] font-bold tracking-tight text-[#F5F5F5] sm:text-4xl lg:text-[44px]">
              What People Say About Working Together.
            </h2>
          </div>

          <span className="inline-flex w-fit items-center rounded-full border border-[#A6E3D0]/25 bg-[#A6E3D0]/10 px-3.5 py-1.5 text-xs font-medium text-[#A6E3D0]">
            Real Client Review + Reserved Slots
          </span>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <article
                className={cn(
                  "flex h-full flex-col justify-between rounded-[24px] p-7 transition-colors",
                  item.isPlaceholder
                    ? "border border-dashed border-white/15 bg-[#131720]/50"
                    : "border border-[#A6E3D0]/25 bg-[#131720]/90 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.85)]"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <Quote
                      className={cn(
                        "h-6 w-6",
                        item.isPlaceholder
                          ? "text-[#A6E3D0]/50"
                          : "text-[#A6E3D0]"
                      )}
                      aria-hidden="true"
                    />
                    <span
                      className={cn(
                        "rounded-full border px-3 py-1 text-[11px] font-medium",
                        item.isPlaceholder
                          ? "border-white/10 bg-[#0B0D12]/80 text-[#A3AAB5]"
                          : "border-[#A6E3D0]/30 bg-[#A6E3D0]/10 text-[#A6E3D0]"
                      )}
                    >
                      {item.isPlaceholder ? "Placeholder Slot" : "Verified Client"}
                    </span>
                  </div>

                  <p
                    className={cn(
                      "mt-5 text-sm leading-relaxed sm:text-[15px]",
                      item.isPlaceholder ? "text-[#A3AAB5]" : "text-[#F5F5F5]/95"
                    )}
                  >
                    &ldquo;{item.feedback}&rdquo;
                  </p>
                </div>

                <div className="mt-7 flex items-center justify-between gap-3 border-t border-white/8 pt-5">
                  <div className="flex items-center gap-3.5">
                    <div
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#A6E3D0]/25 bg-[#0B0D12] font-heading text-xs font-semibold text-[#A6E3D0]"
                    >
                      {item.initials}
                    </div>
                    <div>
                      <p className="font-heading text-sm font-semibold text-[#F5F5F5]">
                        {item.clientName}
                      </p>
                      <p className="text-xs text-[#A3AAB5]">
                        {item.businessName}
                      </p>
                      <p className="mt-0.5 text-[11px] font-medium text-[#A6E3D0]/85">
                        Service: {item.serviceProvided}
                      </p>
                    </div>
                  </div>

                  {item.clientUrl && (
                    <a
                      href={item.clientUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${item.clientName}'s website`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#0B0D12]/80 text-[#A3AAB5] transition-colors hover:border-[#A6E3D0]/45 hover:text-[#A6E3D0]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
