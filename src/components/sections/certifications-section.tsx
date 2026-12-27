"use client";

import { useRef } from "react";
import { certificationsData } from "@/lib/data";
import { Section } from "@/components/section";
import { SectionHeader } from "@/components/section-header";
import Link from "next/link";
import { LuArrowUpRight } from "react-icons/lu";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";
import { gsap, useGSAP } from "@/lib/gsap";
import { SparkleStar } from "@/components/motion/orbital-graphics";

export function CertificationsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-cert-card]", {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 86%",
            once: true,
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <Section id="certifications" className="bg-[#f2f4ef] border-b border-[#dfe3d8]">
      {/* Paper Grain + Halftone Diagonal Wash + Background Orbital Ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-paper-grain"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[520px] h-[520px] bg-halftone-light halftone-fade-corner opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 w-[440px] h-[440px] rounded-full border border-[#76b900]/15"
      />
      <div
        ref={containerRef}
        className="max-w-[1280px] mx-auto px-6 md:px-12 w-full relative z-10"
      >
        <div className="flex items-center gap-2.5 mb-2">
          <SparkleStar size={18} color="#76b900" className="animate-sparkle" />
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#5a8d00]">
            Verified Credentials
          </span>
        </div>
        <SectionHeader title="Certifications" />

        <TooltipProvider delayDuration={150}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificationsData.map((cert, index) => {
              const certNum = String(index + 1).padStart(2, "0");

              return (
                <Tooltip key={index}>
                  <TooltipTrigger asChild>
                    <Link
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cert-card
                      className="group flex flex-col justify-between bg-[#ffffff] text-[#1a1a1a] border border-[#cccccc] hover:border-[#76b900] p-6 sm:p-7 rounded-[4px] transition-all duration-300 relative cursor-pointer overflow-hidden hover:-translate-y-0.5 min-h-[168px]"
                    >
                      {/* Unified Halftone & Orbital Seal Background */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 right-0 w-44 h-44 bg-halftone-light halftone-fade-corner opacity-40 group-hover:opacity-90 transition-opacity duration-300"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-10 -bottom-10 w-32 h-32 rounded-full border border-[#76b900]/15 group-hover:border-[#76b900]/45 transition-colors"
                      />

                      {/* Top Row: Index + Issuer + Verify Affordance */}
                      <div className="relative z-10 flex items-center justify-between gap-3 mb-5">
                        <div className="flex items-center gap-2.5">
                          <span className="text-xs font-black tabular-nums px-2 py-0.5 rounded-[2px] bg-[#09090b] text-[#99e600] group-hover:bg-[#76b900] group-hover:text-[#09090b] transition-colors">
                            {certNum}
                          </span>
                          <span className="text-xs font-bold uppercase tracking-wider text-[#52525b] group-hover:text-[#18181b] transition-colors">
                            {cert.issuer}
                          </span>
                        </div>

                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#5a8d00] opacity-75 group-hover:opacity-100 transition-opacity">
                          <span className="hidden sm:inline">Verify</span>
                          <LuArrowUpRight
                            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>

                      {/* Bottom Row: Certificate Title & Optional Rank Highlight */}
                      <div className="relative z-10 flex flex-col gap-2.5">
                        <h3 className="text-base sm:text-lg font-extrabold tracking-tight leading-snug m-0 text-[#1a1a1a] group-hover:text-[#5a8d00] transition-colors">
                          {cert.name}
                        </h3>

                        {cert.highlight && (
                          <span className="inline-flex items-center w-fit text-xs font-bold tabular-nums text-[#2d5a00] bg-[#f7fee7] border border-[#bef264] px-2.5 py-0.5 rounded-[2px]">
                            {cert.highlight}
                          </span>
                        )}
                      </div>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent
                    side="bottom"
                    align="start"
                    className="max-w-[340px] truncate text-xs bg-[#0c0c0e] text-[#e4e4e7] border border-[#27272a] px-3 py-1.5 rounded-[2px]"
                  >
                    {cert.url}
                  </TooltipContent>
                </Tooltip>
              );
            })}
          </div>
        </TooltipProvider>
      </div>
    </Section>
  );
}
