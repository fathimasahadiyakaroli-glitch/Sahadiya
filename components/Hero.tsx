import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";
import { FlutedPrismImage } from "./FlutedPrismImage";
import { GlassButton } from "./GlassButton";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      {/* Subtle architectural background ambiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(166,227,208,0.09)_0%,rgba(182,160,255,0.05)_42%,transparent_72%)] blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Left Column: Editorial Positioning & Conversion CTAs */}
        <div className="lg:col-span-7">
          {/* Availability Indicator */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#A6E3D0]/25 bg-[#131720]/90 px-4 py-2 text-xs font-medium tracking-wide text-[#A6E3D0] sm:text-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A6E3D0] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#A6E3D0]" />
            </span>
            {SITE_CONFIG.availability}
          </div>

          {/* Identity & Role Eyebrow */}
          <p className="mb-4 text-xs font-medium tracking-[0.14em] text-[#A3AAB5] uppercase sm:text-sm">
            {SITE_CONFIG.fullName} &nbsp;·&nbsp;{" "}
            <span className="text-[#F5F5F5]/90">
              Digital Marketing Strategist | SEO Specialist | Content Creator | Copywriter
            </span>
          </p>

          {/* H1 Headline */}
          <h1 className="font-heading text-4xl leading-[1.05] font-bold tracking-tight text-[#F5F5F5] sm:text-5xl lg:text-6xl xl:text-[66px]">
            Turning Ideas Into{" "}
            <span className="bg-gradient-to-r from-[#F5F5F5] via-[#A6E3D0] to-[#B6A0FF] bg-clip-text text-transparent">
              Digital Growth.
            </span>
          </h1>

          {/* Supporting Headline */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A3AAB5] sm:text-lg sm:leading-relaxed">
            I&apos;m Fathima Sahadiya, a Digital Marketing Strategist and Creative
            Content Creator helping businesses build visibility, connect with
            their audience, and grow through strategic digital experiences.
          </p>

          {/* Location & Focus Meta */}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#A3AAB5]">
            <span className="inline-flex items-center gap-2 text-[#F5F5F5]/90">
              <MapPin className="h-4 w-4 text-[#A6E3D0]" aria-hidden="true" />
              {SITE_CONFIG.location}
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-white/25 sm:inline-block" />
            <span>Working with brands across Kerala &amp; India</span>
          </div>

          {/* Conversion CTA Row */}
          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <GlassButton href="#contact" variant="primary" size="lg">
              Let&apos;s Discuss Your Project
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </GlassButton>
            <GlassButton href="#projects" variant="secondary" size="lg">
              Explore My Work
              <ArrowUpRight className="h-4 w-4 text-[#A6E3D0] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </GlassButton>
          </div>
        </div>

        {/* Right Column: Fluted Prism Hover Portrait */}
        <div className="lg:col-span-5">
          <FlutedPrismImage
            src="/images/hero-portrait.webp"
            alt="Fathima Sahadiya, Digital Marketing Strategist and SEO Specialist in Malappuram, Kerala"
            caption="Fathima Sahadiya"
            subcaption="Digital Marketing Strategist · Malappuram, Kerala"
          />
        </div>
      </div>
    </section>
  );
}
