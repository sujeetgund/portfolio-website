"use client";

import { useRef } from "react";
import { experienceData } from "@/lib/data";
import { formatDateRange } from "@/lib/date-utils";
import Link from "next/link";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import { LuArrowUpRight } from "react-icons/lu";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  MotionTicks,
  SparkleStar,
} from "@/components/motion/orbital-graphics";

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-exp-header]", {
          y: 18,
          opacity: 0,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });

        gsap.from("[data-exp-card]", {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="w-full bg-[#f2f4ef] bg-dot-matrix-light py-[60px] md:py-[80px] px-6 md:px-12 border-b border-[#dfe3d8] relative overflow-hidden"
    >
      {/* Paper Grain + Background Orbital Ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-paper-grain"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 w-[420px] h-[420px] rounded-full border border-[#76b900]/15"
      />

      <div className="max-w-[1280px] mx-auto w-full relative z-10">
        {/* Section Header */}
        <div data-exp-header className="mb-8 md:mb-10">
          <div className="flex items-center gap-2.5 mb-2">
            <SparkleStar size={18} color="#76b900" className="animate-sparkle" />
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#5a8d00]">
              Career Timeline
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#1a1a1a] leading-tight m-0">
            Work Experience
          </h2>
        </div>

        {/* Split Contrast Cards */}
        <div className="flex flex-col gap-6">
          {experienceData.map((companyItem, cIdx) => (
            <div key={cIdx} className="flex flex-col gap-6">
              {companyItem.roles.map((roleItem, rIdx) => (
                <div
                  key={rIdx}
                  data-exp-card
                  className="bg-[#ffffff] border border-[#cccccc] hover:border-[#76b900] rounded-[4px] relative transition-colors duration-200 group overflow-hidden"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Left Column: Dark Halftone Metadata Panel */}
                    <div className="lg:col-span-4 bg-[#09090b] text-white p-6 sm:p-8 flex flex-col justify-between gap-5 relative overflow-hidden border-b lg:border-b-0 lg:border-r border-[#27272a]">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-halftone-lime-dense halftone-fade-corner opacity-50 group-hover:opacity-85 transition-opacity duration-300"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-12 -bottom-12 w-40 h-40 rounded-full border border-[#99e600]/25 animate-orbit-slow"
                      />
                      <MotionTicks
                        color="#99e600"
                        className="absolute top-4 right-4 scale-75 opacity-45"
                      />

                      <div className="relative z-10 flex flex-col gap-4">
                        <div className="flex items-center gap-2.5">
                          {companyItem.logo && (
                            <Image
                              src={companyItem.logo}
                              alt={companyItem.company}
                              width={26}
                              height={26}
                              className="w-6.5 h-6.5 rounded-[2px] object-contain shrink-0 bg-white p-0.5"
                            />
                          )}
                          {companyItem.companyUrl ? (
                            <Link
                              href={companyItem.companyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-base font-bold text-white hover:text-[#99e600] transition-colors inline-flex items-center gap-1 group/company"
                            >
                              <span>{companyItem.company}</span>
                              <LuArrowUpRight className="h-4 w-4 text-[#99e600] opacity-80 group-hover/company:opacity-100 transition-opacity" />
                            </Link>
                          ) : (
                            <span className="text-base font-bold text-white">
                              {companyItem.company}
                            </span>
                          )}
                        </div>

                        <div>
                          <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-tight m-0">
                            {roleItem.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 mt-2 text-xs font-semibold tabular-nums text-[#99e600]">
                            <span>
                              {formatDateRange(
                                roleItem.startDate,
                                roleItem.endDate
                              )}
                            </span>
                            <span className="text-zinc-600">•</span>
                            <span className="text-zinc-400">
                              {companyItem.location}
                            </span>
                          </div>
                        </div>
                      </div>

                      {roleItem.description && (
                        <p className="relative z-10 text-xs sm:text-sm leading-relaxed text-zinc-400 m-0">
                          {roleItem.description}
                        </p>
                      )}
                    </div>

                    {/* Right Column: Engineering Impact & Lime-Tinted Metric Badges */}
                    <div className="lg:col-span-8 p-6 sm:p-8 bg-[#ffffff] relative">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 right-0 w-44 h-44 bg-halftone-light halftone-fade-corner opacity-0 group-hover:opacity-75 transition-opacity duration-300"
                      />
                      <div className="relative z-10">
                        <div className="text-[11px] font-bold uppercase tracking-widest text-[#5a8d00] mb-4">
                          Core Engineering Impact
                        </div>
                        <ul className="space-y-3.5 m-0 p-0 list-none">
                          {roleItem.bulletPoints?.map((bp, bIdx) => (
                            <li
                              key={bIdx}
                              className="flex items-start gap-3 text-sm text-[#3f3f46] leading-relaxed"
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-[1px] bg-[#76b900] mt-2 shrink-0"
                                aria-hidden="true"
                              />
                              <div className="flex-1">
                                <ReactMarkdown
                                  components={{
                                    strong: ({ node, ...props }) => (
                                      <span
                                        {...props}
                                        className="inline-flex items-center font-bold text-xs sm:text-sm text-[#2d5a00] bg-[#f7fee7] border border-[#bef264] px-1.5 py-0.5 rounded-[2px] tabular-nums mx-0.5"
                                      />
                                    ),
                                    p: ({ node, ...props }) => (
                                      <span {...props} />
                                    ),
                                  }}
                                >
                                  {bp}
                                </ReactMarkdown>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
