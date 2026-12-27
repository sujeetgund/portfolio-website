"use client";

import { useRef } from "react";
import { aboutData } from "@/lib/data";
import { SectionHeader } from "@/components/section-header";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  MotionTicks,
  SparkleStar,
} from "@/components/motion/orbital-graphics";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-about-reveal]", {
          y: 22,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });

        // Count-up for numeric stats
        const statEls = gsap.utils.toArray<HTMLElement>("[data-stat-value]");
        statEls.forEach((el) => {
          const raw = el.dataset.statValue || "";
          const match = raw.match(/^([0-9]+(?:\.[0-9]+)?)(.*)$/);
          if (!match) return;
          const target = parseFloat(match[1]);
          const suffix = match[2] || "";
          const decimals = match[1].includes(".")
            ? match[1].split(".")[1].length
            : 0;
          const counter = { val: 0 };

          gsap.to(counter, {
            val: target,
            duration: 1.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${counter.val.toFixed(decimals)}${suffix}`;
            },
          });
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="w-full bg-grid-cream border-b border-[#e5e5dc] py-[80px] px-6 md:px-12 relative overflow-hidden"
    >
      {/* Paper Grain + Halftone Corner Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-paper-grain"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-80 h-80 bg-halftone-light halftone-fade-corner opacity-70"
      />

      <div className="max-w-[1280px] mx-auto w-full relative z-10">
        <div data-about-reveal>
          <div className="flex items-center gap-2.5 mb-2">
            <SparkleStar size={18} color="#76b900" className="animate-sparkle" />
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#5a8d00]">
              Engineering Profile
            </span>
          </div>
          <SectionHeader title="About" />
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 mt-8">
          {/* Left Column: Title & Dark Halftone Stat Cards */}
          <div className="lg:w-5/12 flex flex-col gap-8">
            <h3
              data-about-reveal
              className="text-xl sm:text-2xl md:text-[26px] font-bold leading-snug text-[#1a1a1a] tracking-tight m-0"
            >
              {aboutData.title}
            </h3>

            <div className="grid grid-cols-2 gap-4 pt-2">
              {aboutData.stats.map((stat, idx) => (
                <div
                  key={idx}
                  data-about-reveal
                  className={`bg-[#09090b] text-white border border-[#27272a] hover:border-[#99e600] rounded-[4px] p-5 relative overflow-hidden group transition-colors ${
                    idx === 2 ? "col-span-2" : ""
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-halftone-lime-dense halftone-fade-corner opacity-45 group-hover:opacity-80 transition-opacity"
                  />
                  {idx === 0 && (
                    <MotionTicks
                      color="#99e600"
                      className="absolute top-2.5 right-2.5 scale-50 opacity-50"
                    />
                  )}
                  <div className="relative z-10 flex flex-col gap-1.5">
                    <span
                      data-stat-value={stat.value}
                      className="text-3xl sm:text-4xl font-black text-[#99e600] leading-none tracking-tight tabular-nums"
                    >
                      {stat.value}
                    </span>
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                      {stat.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Editorial Paragraphs */}
          <div className="lg:w-7/12 flex flex-col gap-6 max-w-prose">
            {aboutData.paragraphs.map((para, idx) => (
              <p
                key={idx}
                data-about-reveal
                className={`m-0 ${
                  idx === 0
                    ? "text-lg sm:text-xl leading-relaxed text-[#1a1a1a] font-semibold border-l-2 border-[#76b900] pl-4"
                    : "text-base leading-relaxed text-[#3f3f46]"
                }`}
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
