import { ArrowRight, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";
import { GlassButton } from "./GlassButton";
import { Reveal } from "./Reveal";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-white/15 bg-gradient-to-br from-[#131720] via-[#10141D] to-[#0B0D12] px-6 py-14 text-center shadow-[0_32px_90px_-24px_rgba(0,0,0,0.9)] sm:px-12 sm:py-20 lg:px-20">
            {/* Controlled Ambient Accents */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 left-1/4 h-72 w-72 rounded-full bg-[#A6E3D0]/12 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 right-1/4 h-72 w-72 rounded-full bg-[#B6A0FF]/12 blur-3xl"
            />

            <div className="relative z-10 mx-auto max-w-3xl">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#A6E3D0] uppercase">
                Ready to Grow With Intention
              </p>

              <h2 className="mt-4 font-heading text-3xl leading-[1.12] font-bold tracking-tight text-[#F5F5F5] sm:text-4xl lg:text-5xl">
                Your Business Has Potential. Let&apos;s Build Its Digital
                Presence.
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#A3AAB5] sm:text-lg">
                Have a business idea, a growing brand, or a digital marketing
                challenge? Let&apos;s discuss how the right strategy can help
                you move forward.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <GlassButton href="#contact" variant="primary" size="lg">
                  Start a Conversation
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </GlassButton>
                <GlassButton
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="lg"
                >
                  Connect on LinkedIn
                  <ExternalLink className="h-4 w-4 text-[#A6E3D0]" />
                </GlassButton>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
