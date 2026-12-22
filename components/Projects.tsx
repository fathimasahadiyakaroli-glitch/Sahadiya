"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Info, Layers, X } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { GlassButton } from "./GlassButton";
import { Reveal } from "./Reveal";

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="projects"
      className="relative border-t border-white/10 bg-[#131720]/30 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#A6E3D0] uppercase">
              04 &nbsp;/&nbsp; Selected Work &amp; Concepts
            </p>
            <h2 className="mt-4 font-heading text-3xl leading-[1.15] font-bold tracking-tight text-[#F5F5F5] sm:text-4xl lg:text-[44px]">
              Creative Thinking. Strategic Execution.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A3AAB5] sm:text-lg">
              Illustrative portfolio case-study structures across SEO, social
              campaigns, content systems, copywriting, and web development.
              Clearly labelled as replaceable placeholders until live client
              case studies are published.
            </p>
          </Reveal>

          {/* Category Filter Pills */}
          <Reveal delay={0.08}>
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const selected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(category)}
                    className={cn(
                      "rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 sm:text-sm",
                      selected
                        ? "border-[#A6E3D0]/60 bg-[#A6E3D0]/15 text-[#A6E3D0] shadow-[0_0_20px_-8px_rgba(166,227,208,0.5)]"
                        : "border-white/10 bg-[#131720]/70 text-[#A3AAB5] hover:border-white/25 hover:text-[#F5F5F5]"
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={index * 0.05}
              className={cn(
                filteredProjects.length % 2 === 1 && index === 0
                  ? "md:col-span-2"
                  : ""
              )}
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-white/12 bg-[#131720]/85 transition-all duration-300 hover:border-[#A6E3D0]/35 hover:shadow-[0_28px_60px_-24px_rgba(0,0,0,0.9)]">
                {/* Large Thumbnail */}
                <div
                  className={cn(
                    "relative w-full overflow-hidden bg-[#0B0D12]",
                    filteredProjects.length % 2 === 1 && index === 0
                      ? "aspect-[16/9] md:aspect-[21/9]"
                      : "aspect-[16/10]"
                  )}
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes={
                      filteredProjects.length % 2 === 1 && index === 0
                        ? "(max-width: 768px) 94vw, 1200px"
                        : "(max-width: 768px) 94vw, 580px"
                    }
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#131720] via-transparent to-[#0B0D12]/35 opacity-80"
                  />

                  {/* Top Badges */}
                  <div className="absolute inset-x-5 top-5 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-white/15 bg-[#0B0D12]/75 px-3.5 py-1.5 text-xs font-medium text-[#F5F5F5] backdrop-blur-md">
                      {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B6A0FF]/35 bg-[#0B0D12]/75 px-3 py-1 text-[11px] font-medium text-[#B6A0FF] backdrop-blur-md">
                      <Layers className="h-3 w-3" aria-hidden="true" />
                      Placeholder Case Study
                    </span>
                  </div>
                </div>

                {/* Card Details */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <h3 className="font-heading text-xl font-bold tracking-tight text-[#F5F5F5] sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A3AAB5] sm:text-[15px]">
                      {project.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#A3AAB5] sm:text-sm">
                      <div>
                        <span className="text-[#F5F5F5]/60">Role: </span>
                        <span className="font-medium text-[#F5F5F5]">
                          {project.role}
                        </span>
                      </div>
                    </div>

                    {/* Tools Badges */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-white/10 bg-[#0B0D12]/70 px-3 py-1 text-xs text-[#A3AAB5]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-white/8 pt-5">
                    <span className="text-xs text-[#A3AAB5]/75">
                      Template ready for live metrics
                    </span>
                    <GlassButton
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => setActiveProject(project)}
                    >
                      View Project
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#A6E3D0]" />
                    </GlassButton>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Accessible Project Preview Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0D12]/82 p-4 backdrop-blur-md"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-white/15 bg-[#131720] p-6 shadow-[0_32px_80px_-16px_rgba(0,0,0,0.9)] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project preview"
              className="absolute top-5 right-5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0B0D12]/80 text-[#A3AAB5] transition-colors hover:border-white/35 hover:text-[#F5F5F5]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0B0D12]">
              <Image
                src={activeProject.image}
                alt={activeProject.imageAlt}
                fill
                sizes="(max-width: 768px) 92vw, 640px"
                className="object-cover"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-[#A6E3D0]/30 bg-[#A6E3D0]/10 px-3 py-1 text-xs font-medium text-[#A6E3D0]">
                {activeProject.category}
              </span>
              <span className="rounded-full border border-[#B6A0FF]/35 bg-[#B6A0FF]/10 px-3 py-1 text-xs font-medium text-[#B6A0FF]">
                Placeholder Case Study
              </span>
            </div>

            <h3
              id="project-modal-title"
              className="mt-4 font-heading text-2xl font-bold text-[#F5F5F5] sm:text-3xl"
            >
              {activeProject.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#A3AAB5] sm:text-base">
              {activeProject.summary}
            </p>

            <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#B6A0FF]/25 bg-[#B6A0FF]/8 p-4 text-xs leading-relaxed text-[#A3AAB5] sm:text-sm">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-[#B6A0FF]"
                aria-hidden="true"
              />
              <span>{activeProject.placeholderNote}</span>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#0B0D12]/65 p-5">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#F5F5F5] uppercase">
                  Strategic Scope
                </p>
                <ul className="mt-3 space-y-2.5">
                  {activeProject.scopeHighlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-sm text-[#A3AAB5]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#A6E3D0]"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0B0D12]/65 p-5">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#F5F5F5] uppercase">
                  Role &amp; Toolkit
                </p>
                <p className="mt-3 text-sm font-medium text-[#F5F5F5]">
                  {activeProject.role}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeProject.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/10 bg-[#131720] px-3 py-1 text-xs text-[#A3AAB5]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <GlassButton
                href="#contact"
                variant="primary"
                size="md"
                onClick={() => setActiveProject(null)}
              >
                Request a Similar Strategy
                <ArrowUpRight className="h-4 w-4" />
              </GlassButton>
              <GlassButton
                type="button"
                variant="secondary"
                size="md"
                onClick={() => setActiveProject(null)}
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
