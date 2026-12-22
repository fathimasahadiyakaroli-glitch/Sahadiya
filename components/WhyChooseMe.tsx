import { WHY_CARDS } from "@/lib/data";
import { Reveal } from "./Reveal";

export function WhyChooseMe() {
  return (
    <section id="why-me" className="relative py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#A6E3D0] uppercase">
            05 &nbsp;/&nbsp; Strategic Advantage
          </p>
          <h2 className="mt-4 font-heading text-3xl leading-[1.15] font-bold tracking-tight text-[#F5F5F5] sm:text-4xl lg:text-[44px]">
            Why Businesses Need More Than Just Marketing.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A3AAB5] sm:text-lg">
            Tactics without positioning create noise. Working with a dedicated
            strategist aligns your voice, search presence, and customer journey.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {WHY_CARDS.map((card, idx) => (
            <Reveal key={card.title} delay={idx * 0.06}>
              <article className="group relative h-full overflow-hidden rounded-[24px] border border-white/10 bg-[#131720]/80 p-7 transition-all duration-300 hover:border-[#A6E3D0]/35 sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-[#A6E3D0]/6 blur-2xl transition-opacity duration-500 group-hover:bg-[#A6E3D0]/12"
                />
                <span className="font-heading text-xs font-semibold tracking-[0.16em] text-[#A6E3D0]">
                  {card.tag}
                </span>
                <h3 className="mt-4 font-heading text-xl font-bold tracking-tight text-[#F5F5F5] sm:text-2xl">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A3AAB5] sm:text-base">
                  {card.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
