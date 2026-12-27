"use client";

import { useRef } from "react";
import { skillsData } from "@/lib/data";
import { Section } from "@/components/section";
import { SectionHeader } from "@/components/section-header";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  HalftoneNodeBadge,
  MotionTicks,
  SparkleStar,
} from "@/components/motion/orbital-graphics";

export function SkillsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-skill-card]", {
          y: 24,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            once: true,
          },
        });

        gsap.from("[data-skill-chip]", {
          scale: 0.9,
          opacity: 0,
          duration: 0.35,
          stagger: 0.02,
          ease: "back.out(1.4)",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 82%",
            once: true,
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <Section id="skills" className="bg-grid-cream border-t border-b border-[#e5e5dc]">
      {/* Subtle Paper Grain + Radial Lime Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-paper-grain"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#bef264]/20 blur-[90px]"
      />
      <div
        ref={containerRef}
        className="max-w-[1280px] mx-auto px-6 md:px-12 w-full relative z-10"
      >
        <div className="flex items-center gap-2.5 mb-2">
          <SparkleStar size={18} color="#76b900" className="animate-sparkle" />
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#5a8d00]">
            Technical Stack
          </span>
        </div>
        <SectionHeader title="Skills" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((category, index) => {
            const bentoSpan =
              index === 0
                ? "md:col-span-2 lg:col-span-2"
                : index === 1
                ? "md:col-span-1 lg:col-span-1"
                : index === 2
                ? "md:col-span-1 lg:col-span-1"
                : "md:col-span-2 lg:col-span-2";

            const isFlagship = index === 0;
            const isLimeTint = index === 3;
            const cellNum = String(index + 1).padStart(2, "0");

            return (
              <div
                key={index}
                data-skill-card
                className={`${bentoSpan} p-6 sm:p-8 rounded-[4px] relative group flex flex-col justify-between overflow-hidden transition-all duration-300 ${
                  isFlagship
                    ? "bg-[#09090b] text-white border border-[#27272a] hover:border-[#99e600]"
                    : isLimeTint
                    ? "bg-[#f7fee7] text-[#09090b] border border-[#bef264] hover:border-[#76b900]"
                    : "bg-[#ffffff] text-[#1a1a1a] border border-[#cccccc] hover:border-[#76b900]"
                }`}
              >
                {/* Background Halftone & Orbital Geometry */}
                {isFlagship ? (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-halftone-lime-dense halftone-fade-corner opacity-45 group-hover:opacity-75 transition-opacity duration-300"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-14 -bottom-14 w-56 h-56 rounded-full border border-[#99e600]/25 animate-orbit-slow"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-6 -bottom-6 w-36 h-36 rounded-full border border-dashed border-[#99e600]/30"
                    />
                    <div className="hidden sm:block absolute top-5 right-6 z-20">
                      <HalftoneNodeBadge label="CORE FOCUS" tilt="-rotate-3" />
                    </div>
                  </>
                ) : isLimeTint ? (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 right-0 w-56 h-56 bg-halftone-light halftone-fade-corner opacity-90"
                    />
                    <MotionTicks
                      color="#76b900"
                      className="absolute bottom-4 right-5 opacity-45 group-hover:opacity-90 transition-opacity"
                    />
                  </>
                ) : (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 right-0 w-44 h-44 bg-halftone-light halftone-fade-corner opacity-0 group-hover:opacity-85 transition-opacity duration-300"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-10 -bottom-10 w-32 h-32 rounded-full border border-[#76b900]/15 group-hover:border-[#76b900]/45 transition-colors"
                    />
                  </>
                )}

                <div className="relative z-10">
                  <div className="flex items-center gap-2.5 mb-5">
                    <span
                      className={`text-xs font-black tabular-nums px-2 py-0.5 rounded-[2px] ${
                        isFlagship
                          ? "bg-[#99e600] text-[#09090b]"
                          : isLimeTint
                          ? "bg-[#09090b] text-[#99e600]"
                          : "bg-[#f4f4f5] text-[#52525b] group-hover:bg-[#76b900] group-hover:text-white transition-colors"
                      }`}
                    >
                      {cellNum}
                    </span>
                    <h3
                      className={`text-lg sm:text-xl font-extrabold tracking-tight m-0 transition-colors ${
                        isFlagship
                          ? "text-white group-hover:text-[#99e600]"
                          : "text-[#1a1a1a] group-hover:text-[#5a8d00]"
                      }`}
                    >
                      {category.category}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2 sm:gap-2.5">
                    {category.skills.map((skill, i) => (
                      <span
                        key={i}
                        data-skill-chip
                        className={`text-xs sm:text-sm font-semibold tracking-normal px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-[2px] transition-all cursor-default select-none hover:-translate-y-0.5 ${
                          isFlagship
                            ? "bg-[#141417] border border-[#27272a] text-zinc-200 hover:border-[#99e600] hover:bg-[#99e600] hover:text-[#09090b]"
                            : isLimeTint
                            ? "bg-white/90 border border-[#a3e635]/60 text-[#18181b] hover:border-[#09090b] hover:bg-[#09090b] hover:text-[#99e600]"
                            : "bg-[#ffffff] border border-[#d4d4d8] text-[#18181b] hover:border-[#76b900] hover:text-[#2d5a00] hover:bg-[#f8faf6]"
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
