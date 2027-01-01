"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LuArrowUpRight } from "react-icons/lu";
import { projectsData } from "@/lib/data";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  KineticHighlight,
  MotionTicks,
  SparkleStar,
} from "@/components/motion/orbital-graphics";

export default function NotFound() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-404-reveal]", {
          y: 22,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          clearProps: "opacity,transform",
        })
          .from(
            "[data-404-kinetic] [data-kinetic-bg]",
            {
              scaleX: 0,
              duration: 0.45,
              ease: "power2.out",
            },
            "-=0.35"
          )
          .from(
            "[data-404-orbit]",
            {
              strokeDashoffset: 1200,
              opacity: 0,
              duration: 0.9,
              ease: "power2.out",
            },
            "-=0.5"
          );

        gsap.to("[data-404-float]", {
          y: -8,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          stagger: { each: 0.4, from: "random" },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#000000] text-[#ffffff] font-body flex flex-col items-center justify-center px-6 py-16 relative overflow-hidden"
    >
      {/* Ambient Electric-Lime Glow & Halftone Field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-8%] w-[560px] h-[560px] rounded-full bg-[#76b900]/[0.09] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-halftone-lime halftone-fade-radial opacity-45"
      />

      {/* Sweeping Orbital SVG Ring */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 600"
        fill="none"
        className="pointer-events-none hidden md:block absolute inset-0 w-full h-full opacity-65"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="notFoundOrbit" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#99e600" stopOpacity="0.08" />
            <stop offset="50%" stopColor="#99e600" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#76b900" stopOpacity="0.16" />
          </linearGradient>
        </defs>
        <ellipse
          data-404-orbit
          cx="600"
          cy="300"
          rx="440"
          ry="165"
          transform="rotate(-10 600 300)"
          stroke="url(#notFoundOrbit)"
          strokeWidth="1.5"
          strokeDasharray="1200"
          strokeDashoffset="0"
        />
      </svg>

      {/* Main Card */}
      <div className="max-w-[680px] w-full bg-[#09090b]/95 border border-[#27272a] hover:border-[#99e600]/60 transition-colors rounded-[6px] p-8 sm:p-12 relative z-10 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 w-64 h-64 bg-halftone-lime-dense halftone-fade-corner opacity-45"
        />

        {/* Floating 3D-Shaded Lime Spheres */}
        <div
          data-404-float
          aria-hidden="true"
          className="hidden sm:block absolute top-8 right-12 w-7 h-7 rounded-full bg-gradient-to-br from-[#ecfccb] via-[#99e600] to-[#3f6212]"
        />
        <div
          data-404-float
          aria-hidden="true"
          className="hidden sm:block absolute top-16 right-8 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#ecfccb] via-[#84cc16] to-[#365314]"
        />

        <div className="relative z-10 flex flex-col items-start gap-6">
          {/* Eyebrow */}
          <div data-404-reveal className="flex items-center gap-2.5">
            <SparkleStar
              size={16}
              color="#99e600"
              className="animate-sparkle"
            />
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#99e600]">
              Route Not Found
            </span>
          </div>

          {/* 404 Numeral + MotionTicks */}
          <div data-404-reveal className="flex items-start gap-3">
            <h1 className="text-7xl sm:text-8xl font-black leading-none tracking-tighter text-[#99e600] tabular-nums m-0">
              404
            </h1>
            <MotionTicks color="#99e600" className="mt-2 scale-90" />
          </div>

          {/* Kinetic Headline */}
          <h2
            data-404-reveal
            data-404-kinetic
            className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#ffffff] leading-snug m-0"
          >
            This route is{" "}
            <KineticHighlight variant="cream">off the graph.</KineticHighlight>
          </h2>

          <p
            data-404-reveal
            className="text-sm sm:text-base leading-relaxed text-zinc-400 max-w-md m-0"
          >
            The page you requested doesn&apos;t exist or moved. Jump back to
            the portfolio or explore one of the shipped systems below.
          </p>

          {/* Primary Pill CTAs */}
          <div
            data-404-reveal
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <Link
              href="/"
              className="group relative overflow-hidden bg-gradient-to-r from-[#84cc16] via-[#99e600] to-[#a3e635] text-[#09090b] font-black text-xs sm:text-sm uppercase tracking-wider px-6 h-[44px] rounded-full inline-flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5 border border-[#bef264]/70"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-halftone-node opacity-40"
              />
              <ArrowLeft className="relative z-10 h-4 w-4 stroke-[2.5] group-hover:-translate-x-0.5 transition-transform" />
              <span className="relative z-10">Return Home</span>
            </Link>

            <Link
              href="/projects"
              className="group bg-[#0c0c0e] hover:bg-[#141417] text-zinc-200 hover:text-[#99e600] border border-[#27272a] hover:border-[#99e600] font-semibold text-xs sm:text-sm px-5 h-[44px] rounded-full inline-flex items-center justify-center gap-1.5 transition-all"
            >
              <span>All Projects</span>
              <LuArrowUpRight className="h-4 w-4 text-[#99e600] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>

          
        </div>
      </div>
    </div>
  );
}
