"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQS } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="relative border-t border-white/10 bg-[#131720]/30 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <Reveal className="lg:col-span-5">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#A6E3D0] uppercase">
            08 &nbsp;/&nbsp; Questions &amp; Clarity
          </p>
          <h2 className="mt-4 font-heading text-3xl leading-[1.15] font-bold tracking-tight text-[#F5F5F5] sm:text-4xl lg:text-[42px]">
            Frequently Asked Questions.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A3AAB5]">
            Clear answers for business owners exploring SEO, content strategy,
            social media marketing, copywriting, or web development.
          </p>
        </Reveal>

        <div className="space-y-3.5 lg:col-span-7">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <Reveal key={item.question} delay={index * 0.04}>
                <div
                  className={cn(
                    "overflow-hidden rounded-[20px] border transition-colors duration-200",
                    isOpen
                      ? "border-[#A6E3D0]/35 bg-[#131720]"
                      : "border-white/10 bg-[#131720]/65 hover:border-white/20"
                  )}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(index)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="font-heading text-base font-semibold text-[#F5F5F5] sm:text-lg">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                          isOpen
                            ? "rotate-45 border-[#A6E3D0]/45 bg-[#A6E3D0]/15 text-[#A6E3D0]"
                            : "border-white/15 bg-white/[0.03] text-[#A3AAB5]"
                        )}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        animate={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { height: "auto", opacity: 1 }
                        }
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-white/8 px-6 pt-4 pb-6 text-sm leading-relaxed text-[#A3AAB5] sm:text-base">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
