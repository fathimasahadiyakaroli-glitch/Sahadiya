import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { GlassButton } from "./GlassButton";
import { Reveal } from "./Reveal";

const STRENGTHS = [
  {
    title: "Research-Led Strategy",
    detail: "Grounds every creative decision in market, competitor, and search intent clarity.",
  },
  {
    title: "Audience-First Messaging",
    detail: "Crafts copy and content that speaks directly to real customer questions.",
  },
  {
    title: "Search & Editorial Synergy",
    detail: "Connects technical SEO visibility with engaging storytelling across channels.",
  },
  {
    title: "Conversion-Focused Structure",
    detail: "Aligns brand touchpoints to guide visitors toward meaningful business enquiries.",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Asymmetric Left Column: Editorial Workspace Visual */}
        <Reveal className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-[26px] border border-white/12 bg-[#131720] p-2.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[18px]">
              <Image
                src="/images/about-workspace.jpg"
                alt="Minimalist creative strategy workspace of Fathima Sahadiya featuring a dark slate desk, notebook, and glass prism"
                fill
                sizes="(max-width: 768px) 92vw, (max-width: 1200px) 42vw, 460px"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D12]/80 via-transparent to-transparent"
              />
              <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/10 bg-[#0B0D12]/70 px-4 py-3 backdrop-blur-md">
                <p className="text-[11px] font-medium tracking-[0.14em] text-[#A6E3D0] uppercase">
                  Strategic Foundation
                </p>
                <p className="mt-0.5 text-sm text-[#F5F5F5]">
                  Research, storytelling, and measurable brand direction.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Asymmetric Right Column: About Narrative & Strengths */}
        <Reveal delay={0.1} className="lg:col-span-7">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#A6E3D0] uppercase">
            01 &nbsp;/&nbsp; About Me
          </p>

          <h2 className="mt-4 font-heading text-3xl leading-[1.15] font-bold tracking-tight text-[#F5F5F5] sm:text-4xl lg:text-[44px]">
            More Than Marketing. A Strategic Approach to Growth.
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-[#A3AAB5] sm:text-[17px]">
            <p>
              I&apos;m Fathima Sahadiya, a Digital Marketing Strategist passionate
              about combining creativity, research, and strategy to create
              meaningful digital experiences.
            </p>
            <p>
              I believe successful marketing is not just about posting content or
              increasing followers. It is about understanding business goals,
              connecting with the right audience, and creating strategies that
              deliver measurable value.
            </p>
            <p>
              My approach combines SEO, content creation, social media
              marketing, and creative communication to help businesses
              strengthen their digital presence.
            </p>
          </div>

          {/* Core Strengths Grid */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {STRENGTHS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#131720]/70 p-4 transition-colors hover:border-[#A6E3D0]/30"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#A6E3D0]"
                    aria-hidden="true"
                  />
                  <h3 className="font-heading text-sm font-semibold text-[#F5F5F5]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A3AAB5]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-9">
            <GlassButton href="#approach" variant="secondary" size="md">
              Know More About Me
              <ArrowRight className="h-4 w-4 text-[#A6E3D0] transition-transform duration-300 group-hover:translate-x-0.5" />
            </GlassButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
