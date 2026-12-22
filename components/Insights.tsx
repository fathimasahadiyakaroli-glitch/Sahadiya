import { ArrowUpRight, BookOpenText } from "lucide-react";
import { BLOG_POSTS, SITE_CONFIG } from "@/lib/data";
import { GlassButton } from "./GlassButton";
import { Reveal } from "./Reveal";

export function Insights() {
  return (
    <section
      id="insights"
      className="relative border-t border-white/10 bg-[#131720]/25 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#A6E3D0] uppercase">
              Insights &amp; Articles &nbsp;·&nbsp; fathimasahadiya.com
            </p>
            <h2 className="mt-3 font-heading text-2xl leading-[1.2] font-bold tracking-tight text-[#F5F5F5] sm:text-3xl lg:text-4xl">
              Published Writing on SEO, AI &amp; Copywriting.
            </h2>
          </Reveal>

          <Reveal delay={0.05}>
            <GlassButton
              href={SITE_CONFIG.blogUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="sm"
            >
              Visit Full Blog
              <ArrowUpRight className="h-4 w-4 text-[#A6E3D0]" />
            </GlassButton>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BLOG_POSTS.map((post, idx) => (
            <Reveal key={post.href} delay={idx * 0.05}>
              <a
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between rounded-[22px] border border-white/10 bg-[#131720]/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#A6E3D0]/35 hover:bg-[#161b26]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#A6E3D0]/25 bg-[#A6E3D0]/10 px-2.5 py-1 text-[11px] font-medium text-[#A6E3D0]">
                      {post.category}
                    </span>
                    <BookOpenText
                      className="h-4 w-4 text-[#A3AAB5]/70 transition-colors group-hover:text-[#A6E3D0]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-heading text-base leading-snug font-semibold text-[#F5F5F5] transition-colors group-hover:text-[#A6E3D0]">
                    {post.title}
                  </h3>
                </div>

                <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#A3AAB5] transition-colors group-hover:text-[#F5F5F5]">
                  <span>Read on fathimasahadiya.com</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#A6E3D0]" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
