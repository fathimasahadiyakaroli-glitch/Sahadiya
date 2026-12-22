import { PROCESS_STEPS } from "@/lib/data";
import { Reveal } from "./Reveal";

export function Process() {
  return (
    <section id="approach" className="relative py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#A6E3D0] uppercase">
            03 &nbsp;/&nbsp; Strategic Process
          </p>
          <h2 className="mt-4 font-heading text-3xl leading-[1.15] font-bold tracking-tight text-[#F5F5F5] sm:text-4xl lg:text-[44px]">
            Marketing That Starts With Understanding.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A3AAB5] sm:text-lg">
            A clear, disciplined four-stage workflow that replaces guesswork
            with intentional research, cohesive execution, and continuous
            refinement.
          </p>
        </Reveal>

        {/* Horizontal Timeline on Desktop / Vertical Timeline on Mobile */}
        <div className="relative mt-14">
          {/* Desktop horizontal connector line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-7 right-12 left-12 hidden h-[1px] bg-gradient-to-r from-[#A6E3D0]/50 via-[#B6A0FF]/40 to-white/15 lg:block"
          />

          {/* Mobile vertical connector line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 bottom-6 left-[23px] w-[1px] bg-gradient-to-b from-[#A6E3D0]/55 via-[#B6A0FF]/40 to-white/10 lg:hidden"
          />

          <div className="grid gap-8 lg:grid-cols-4 lg:gap-6">
            {PROCESS_STEPS.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.08}>
                <div className="relative flex gap-5 lg:flex-col lg:gap-6">
                  {/* Step Node */}
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#A6E3D0]/35 bg-[#0B0D12] font-heading text-sm font-bold text-[#A6E3D0] shadow-[0_0_0_6px_#0B0D12] lg:h-14 lg:w-14 lg:text-base">
                    {step.number}
                  </div>

                  {/* Step Card */}
                  <div className="flex-1 rounded-[22px] border border-white/10 bg-[#131720]/75 p-6 transition-colors duration-300 hover:border-[#A6E3D0]/30">
                    <span className="text-[11px] font-semibold tracking-[0.14em] text-[#B6A0FF] uppercase">
                      {step.focus}
                    </span>
                    <h3 className="mt-2 font-heading text-xl font-semibold text-[#F5F5F5]">
                      {step.number} — {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A3AAB5] sm:text-[15px]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
