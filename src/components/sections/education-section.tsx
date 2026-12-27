"use client";

import { useRef } from "react";
import { educationData } from "@/lib/data";
import { Section } from "@/components/section";
import { SectionHeader } from "@/components/section-header";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  MotionTicks,
  SparkleStar,
} from "@/components/motion/orbital-graphics";

export function EducationSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-edu-card]", {
          y: 22,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 84%",
            once: true,
          },
        });

        const cgpaEls = gsap.utils.toArray<HTMLElement>("[data-cgpa-value]");
        cgpaEls.forEach((el) => {
          const raw = el.dataset.cgpaValue || "";
          const target = parseFloat(raw);
          if (Number.isNaN(target)) return;
          const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
          const counter = { val: 0 };

          gsap.to(counter, {
            val: target,
            duration: 1.0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
            onUpdate: () => {
              el.textContent = counter.val.toFixed(decimals);
            },
          });
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <Section id="education" className="bg-[#f8f9f6] bg-dot-matrix-light">
      {/* Paper Grain + Soft Electric-Lime Top-Right Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-paper-grain"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[-6%] w-[380px] h-[380px] rounded-full bg-[#a3e635]/15 blur-[90px]"
      />
      <div
        ref={containerRef}
        className="max-w-[1280px] mx-auto px-6 md:px-12 w-full relative z-10"
      >
        <div className="flex items-center gap-2.5 mb-2">
          <SparkleStar size={18} color="#76b900" className="animate-sparkle" />
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#5a8d00]">
            Academic Foundation
          </span>
        </div>
        <SectionHeader title="Education" />

        <div className="mt-8 flex flex-col gap-8">
          {educationData.map((edu, index) => {
            const cgpaMatch = edu.details
              ? edu.details.match(/([0-9.]+)/)
              : null;
            const cgpaValue = cgpaMatch ? cgpaMatch[1] : edu.details;

            return (
              <div
                key={index}
                data-edu-card
                className="bg-[#ffffff] border border-[#cccccc] hover:border-[#76b900] transition-colors rounded-[4px] relative group"
              >
                {/* Form A: Overlapping Border Status Badge */}
                <div className="absolute -top-3.5 left-6 sm:left-8 z-20 bg-[#ffffff] border border-[#cccccc] group-hover:border-[#76b900] transition-colors px-3 py-0.5 sm:py-1 rounded-[2px] flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full bg-[#76b900] animate-pulse shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] sm:text-xs font-semibold text-[#1a1a1a] tracking-wider uppercase">
                    <span className="hidden sm:inline">
                      Currently Pursuing ·{" "}
                    </span>
                    2023 – 2028
                  </span>
                </div>

                {/* Card Interior: White Degree Column on Left, Dark Halftone CGPA Block on Right */}
                <div className="flex flex-col md:flex-row items-stretch justify-between overflow-hidden rounded-[3px]">
                  {/* Left Column: Degree & University */}
                  <div className="flex-1 p-6 sm:p-8 pt-8 sm:pt-9 flex flex-col justify-center gap-2 relative">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 w-48 h-full bg-halftone-light halftone-fade-radial opacity-0 group-hover:opacity-75 transition-opacity duration-300"
                    />
                    <h3 className="relative z-10 text-xl sm:text-2xl font-extrabold text-[#1a1a1a] m-0 tracking-tight leading-snug group-hover:text-[#5a8d00] transition-colors">
                      {edu.degree}
                    </h3>
                    <p className="relative z-10 text-base sm:text-lg font-medium text-[#555555] m-0">
                      {edu.institution}
                    </p>
                  </div>

                  {/* Right Column: Dark Halftone & Orbital CGPA Showcase */}
                  {cgpaValue && (
                    <div className="md:w-[270px] shrink-0 bg-[#09090b] text-white p-6 sm:p-8 flex md:flex-col items-center md:items-end justify-between md:justify-center relative overflow-hidden border-t md:border-t-0 md:border-l border-[#27272a]">
                      {/* Halftone & Orbital Ring */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-halftone-lime-dense halftone-fade-corner opacity-55 group-hover:opacity-90 transition-opacity duration-300"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -left-10 -bottom-10 w-36 h-36 rounded-full border border-[#99e600]/25 animate-orbit-slow"
                      />
                      <MotionTicks
                        color="#99e600"
                        className="hidden md:block absolute top-3 left-3 opacity-45 scale-75"
                      />

                      <div className="relative z-10 flex items-baseline gap-1">
                        <span
                          data-cgpa-value={cgpaValue}
                          className="text-4xl sm:text-5xl font-black text-[#99e600] leading-none tracking-tight tabular-nums"
                        >
                          {cgpaValue}
                        </span>
                        <span className="text-xs font-bold text-zinc-500 tabular-nums">
                          / 10
                        </span>
                      </div>
                      <span className="relative z-10 text-[11px] font-bold text-zinc-400 uppercase tracking-widest mt-0 md:mt-1.5">
                        Cumulative GPA
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
