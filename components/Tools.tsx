import React from "react";
import { TOOL_GROUPS, type ToolGroup } from "@/lib/data";
import { Reveal } from "./Reveal";

type ToolId = ToolGroup["tools"][number]["id"];

function ToolLogo({ id }: { id: ToolId }) {
  switch (id) {
    case "ga4":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" fill="none">
          <rect x="16" y="3" width="4.5" height="18" rx="2.25" fill="#F9AB00" />
          <rect x="9.75" y="9" width="4.5" height="12" rx="2.25" fill="#E37400" />
          <circle cx="5.5" cy="18.75" r="2.25" fill="#E37400" />
        </svg>
      );
    case "gsc":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" fill="none">
          <circle cx="10.5" cy="10.5" r="6.5" stroke="#A6E3D0" strokeWidth="2.2" />
          <path d="M15.5 15.5L20 20" stroke="#F5F5F5" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M8 12L9.8 10L11.4 11.4L13.5 8.5" stroke="#B6A0FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "trends":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" fill="none">
          <path d="M3 16.5L8.5 11L13 14.5L20.5 6.5" stroke="#A6E3D0" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 6.5H20.5V11.5" stroke="#B6A0FF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "gads":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" fill="none">
          <path d="M4.5 18.5L10.5 6.5" stroke="#FBBC04" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M19.5 18.5L13.5 6.5" stroke="#4285F4" strokeWidth="4.2" strokeLinecap="round" />
          <circle cx="5.2" cy="18.2" r="2.3" fill="#34A853" />
        </svg>
      );
    case "meta":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" fill="none">
          <path
            d="M4.5 14.5C4.5 10.5 6.8 7.5 9.2 7.5C11.4 7.5 12.6 10 14 12.2C15.4 14.4 16.5 16.5 18.3 16.5C20 16.5 21 15 21 13C21 10.2 19.2 7.5 16.8 7.5C14.7 7.5 13.4 9.6 12 12C10.6 14.4 9.4 16.5 7.4 16.5C5.6 16.5 4.5 15.6 4.5 14.5Z"
            stroke="#0081FB"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "canva":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" fill="none">
          <circle cx="12" cy="12" r="9.5" fill="url(#canvaGrad)" />
          <path
            d="M15.2 9.4C14.5 8.6 13.4 8.2 12.2 8.2C9.8 8.2 8.2 10 8.2 12.2C8.2 14.4 9.8 16 12.2 16C13.6 16 14.8 15.3 15.4 14.3"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="canvaGrad" x1="3" y1="3" x2="21" y2="21">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
        </svg>
      );
    case "wordpress":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" fill="none">
          <circle cx="12" cy="12" r="9.2" stroke="#A3AAB5" strokeWidth="1.8" />
          <path d="M6.8 9L9.8 17.5L12 11.4L14.2 17.5L17.2 9" stroke="#F5F5F5" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "chatgpt":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" fill="none">
          <circle cx="12" cy="12" r="8.5" stroke="#A6E3D0" strokeWidth="1.6" strokeDasharray="3.5 2.5" />
          <path d="M12 6.5V17.5M6.8 9.5L17.2 14.5M17.2 9.5L6.8 14.5" stroke="#A6E3D0" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}

export function Tools() {
  return (
    <section
      id="tools"
      className="relative border-t border-white/10 bg-[#131720]/35 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#A6E3D0] uppercase">
            06 &nbsp;/&nbsp; Tools &amp; Expertise
          </p>
          <h2 className="mt-4 font-heading text-3xl leading-[1.15] font-bold tracking-tight text-[#F5F5F5] sm:text-4xl lg:text-[44px]">
            Platforms &amp; Stack Supporting Every Strategy.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A3AAB5] sm:text-lg">
            Industry-standard analytics, search, advertising, content, and web
            platforms used to research, build, and refine campaigns.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {TOOL_GROUPS.map((group, groupIndex) => (
            <Reveal key={group.category} delay={groupIndex * 0.06}>
              <div className="h-full rounded-[24px] border border-white/10 bg-[#131720]/80 p-6 sm:p-7">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#A6E3D0] uppercase">
                  {group.category}
                </p>

                <div className="mt-5 grid gap-3.5">
                  {group.tools.map((tool) => (
                    <div
                      key={tool.name}
                      className="flex items-center gap-4 rounded-2xl border border-white/8 bg-[#0B0D12]/65 px-4 py-3.5 transition-colors hover:border-[#A6E3D0]/30"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#131720]">
                        <ToolLogo id={tool.id} />
                      </div>
                      <div>
                        <h3 className="font-heading text-sm font-semibold text-[#F5F5F5] sm:text-base">
                          {tool.name}
                        </h3>
                        <p className="text-xs text-[#A3AAB5] sm:text-sm">
                          {tool.role}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
