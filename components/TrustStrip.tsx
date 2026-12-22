import { FOCUS_STRIP_ITEMS } from "@/lib/data";

export function TrustStrip() {
  return (
    <section
      aria-label="Core areas of expertise"
      className="marquee-wrapper relative overflow-hidden border-y border-white/10 bg-[#131720]/65 py-5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0B0D12] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0B0D12] to-transparent sm:w-28"
      />

      <div className="animate-marquee-slow items-center">
        {[0, 1, 2, 3].map((repeatIndex) => (
          <div
            key={repeatIndex}
            aria-hidden={repeatIndex > 0}
            className="flex shrink-0 items-center"
          >
            {FOCUS_STRIP_ITEMS.map((item) => (
              <div key={`${repeatIndex}-${item}`} className="flex items-center">
                <span className="px-6 font-heading text-sm font-medium tracking-[0.14em] text-[#F5F5F5]/85 uppercase sm:px-9 sm:text-base">
                  {item}
                </span>
                <span className="text-[#A6E3D0]/60" aria-hidden="true">
                  |
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
