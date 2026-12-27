"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { profileData } from "@/lib/data";
import { ArrowDownToLine, MapPin } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  HalftoneNodeBadge,
  KineticHighlight,
  MotionTicks,
  SignatureReticle,
  SparkleStar,
} from "@/components/motion/orbital-graphics";

export function ProfileSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-hero-reveal], [data-hero-portrait], [data-hero-callout], [data-orbit-node]", {
          opacity: 1,
          clearProps: "transform",
        });
        gsap.set("[data-kinetic-bg]", { scaleX: 1 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from("[data-hero-reveal]", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
        })
          .from(
            "[data-kinetic-bg]",
            {
              scaleX: 0,
              duration: 0.5,
              ease: "power2.out",
            },
            "-=0.45"
          )
          .from(
            "[data-hero-portrait]",
            {
              scale: 0.95,
              y: 18,
              opacity: 0,
              duration: 0.75,
            },
            "-=0.55"
          )
          .from(
            "[data-orbit-ring]",
            {
              strokeDashoffset: 1400,
              opacity: 0,
              duration: 1.0,
              ease: "power2.out",
            },
            "-=0.6"
          )
          .from(
            "[data-hero-callout]",
            {
              x: -16,
              opacity: 0,
              duration: 0.5,
              stagger: 0.1,
            },
            "-=0.7"
          )
          .from(
            "[data-orbit-node]",
            {
              scale: 0.6,
              opacity: 0,
              duration: 0.45,
              stagger: 0.08,
              ease: "back.out(1.7)",
            },
            "-=0.55"
          );

        // Gentle continuous ambient float on orbiting nodes & spheres
        gsap.to("[data-float-slow]", {
          y: -8,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          stagger: { each: 0.45, from: "random" },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="profile"
      className="w-full bg-[#000000] text-[#ffffff] px-6 pt-24 pb-16 md:py-[88px] md:px-12 relative overflow-hidden"
    >
      {/* Ambient Electric-Lime Glow + Halftone Dot Matrix Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] w-[640px] h-[640px] rounded-full bg-[#76b900]/[0.08] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-full lg:w-[62%] h-full bg-halftone-lime halftone-fade-radial opacity-65"
      />

      {/* Sweeping Orbital SVG Ring */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 520"
        fill="none"
        className="pointer-events-none hidden md:block absolute inset-0 w-full h-full opacity-75"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="heroOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#99e600" stopOpacity="0.1" />
            <stop offset="45%" stopColor="#99e600" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#76b900" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <ellipse
          data-orbit-ring
          cx="790"
          cy="265"
          rx="410"
          ry="138"
          transform="rotate(-11 790 265)"
          stroke="url(#heroOrbitGrad)"
          strokeWidth="1.5"
          strokeDasharray="1400"
          strokeDashoffset="0"
        />
      </svg>

      <div className="max-w-[1280px] mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-8 xl:gap-10 relative z-10">
        {/* Left Column: Copy & Actions */}
        <div className="flex-1 w-full max-w-xl flex flex-col items-start gap-5">
          <div className="flex flex-col gap-2">
            <h1
              data-hero-reveal
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#ffffff] leading-tight m-0"
            >
              {profileData.name}
            </h1>
            <h2
              data-hero-reveal
              className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-zinc-200 m-0"
            >
              {profileData.title}
            </h2>
          </div>

          <p
            data-hero-reveal
            className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300 m-0"
          >
            Building{" "}
            <KineticHighlight variant="cream">
              autonomous agentic systems
            </KineticHighlight>
            , production RAG pipelines, and LLM-powered infrastructure.
          </p>

          <div
            data-hero-reveal
            className="flex items-center gap-2 text-xs sm:text-sm text-zinc-400 font-semibold tracking-wider uppercase"
          >
            <MapPin className="h-4 w-4 text-[#99e600]" aria-hidden="true" />
            <span>{profileData.location}</span>
          </div>

          <div
            data-hero-reveal
            className="flex flex-row items-center gap-3.5 flex-wrap pt-2"
          >
            {/* Primary Halftone-Shaded Electric-Lime CTA */}
            <Link
              href={profileData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn relative overflow-hidden bg-gradient-to-r from-[#84cc16] via-[#99e600] to-[#a3e635] text-[#09090b] font-black text-xs sm:text-sm uppercase tracking-wider px-6 h-[46px] rounded-full inline-flex items-center justify-center gap-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 shrink-0 border border-[#bef264]/70"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-halftone-node opacity-40"
              />
              <ArrowDownToLine
                className="relative z-10 h-4 w-4 stroke-[2.5] group-hover/btn:translate-y-0.5 transition-transform"
                aria-hidden="true"
              />
              <span className="relative z-10">Resume</span>
            </Link>

            {/* Spacious Social Action Buttons (46x46px hit targets) */}
            <div className="flex items-center gap-3 shrink-0">
              {profileData.contacts.map((contact) => (
                <Link
                  key={contact.label}
                  href={contact.value}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#0c0c0e] border border-[#27272a] hover:border-[#99e600] text-zinc-200 hover:text-[#09090b] hover:bg-[#99e600] h-[46px] w-[46px] rounded-full flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shrink-0"
                  aria-label={contact.label}
                  title={contact.label}
                >
                  <contact.icon className="h-[18px] w-[18px]" />
                </Link>
              ))}
            </div>
          </div>

          {/* Signature Corner Reticle */}
          <div data-hero-reveal className="pt-4">
            <SignatureReticle />
          </div>
        </div>

        {/* Middle Column: Minimal Orbital Proof Callouts (Desktop XL+) */}
        <div className="hidden xl:flex flex-col justify-center gap-9 w-[260px] shrink-0 py-6 select-none relative">
          {/* Orbiting Halftone Node */}
          <div
            data-orbit-node
            data-float-slow
            className="absolute -top-6 -left-4 z-20"
          >
            <HalftoneNodeBadge label="AGENTS" tilt="-rotate-6" />
          </div>

          {/* Callout 1 */}
          <div data-hero-callout className="flex items-center justify-end gap-3">
            <div className="text-right">
              <p className="text-xs font-semibold text-zinc-200 m-0 leading-snug">
                Multi-Agent Workflows
              </p>
              <p className="text-xs text-zinc-500 m-0 leading-snug">
                LangGraph &amp; MCP
              </p>
            </div>
            <div className="flex items-center shrink-0">
              <div className="w-6 h-px bg-gradient-to-r from-zinc-800 to-[#99e600]/80" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#99e600]" />
            </div>
          </div>

          {/* Callout 2 */}
          <div data-hero-callout className="flex items-center justify-end gap-3 pr-4">
            <div className="text-right">
              <p className="text-xs font-semibold text-zinc-200 m-0 leading-snug">
                94.2% Grounded RAG
              </p>
              <p className="text-xs text-zinc-500 m-0 leading-snug">
                Hybrid RRF + NLI
              </p>
            </div>
            <div className="flex items-center shrink-0">
              <div className="w-8 h-px bg-gradient-to-r from-zinc-800 to-[#99e600]/80" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#99e600]" />
            </div>
          </div>

          {/* Callout 3 */}
          <div data-hero-callout className="flex items-center justify-end gap-3">
            <div className="text-right">
              <p className="text-xs font-semibold text-zinc-200 m-0 leading-snug">
                Real-Time Voice AI
              </p>
              <p className="text-xs text-zinc-500 m-0 leading-snug">
                LiveKit &amp; Redis
              </p>
            </div>
            <div className="flex items-center shrink-0">
              <div className="w-6 h-px bg-gradient-to-r from-zinc-800 to-[#99e600]/80" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#99e600]" />
            </div>
          </div>

          {/* Orbiting Halftone Node */}
          <div
            data-orbit-node
            data-float-slow
            className="absolute -bottom-6 left-2 z-20"
          >
            <HalftoneNodeBadge label="RAG" tilt="rotate-3" />
          </div>
        </div>

        {/* Right Column: Framed CAD Portrait + Orbital Accents */}
        <div
          data-hero-portrait
          className="w-full sm:w-[320px] md:w-[350px] shrink-0 pt-6 sm:pt-4 relative"
        >
          {/* Top-left 4-point Sparkle Star */}
          <div
            data-orbit-node
            className="absolute top-1 -left-3 sm:-top-2 sm:-left-4 z-20 animate-sparkle"
          >
            <SparkleStar size={26} color="#99e600" />
          </div>

          {/* Top-right Motion Ticks */}
          <div
            data-orbit-node
            className="absolute -top-1 -right-2 sm:-top-4 sm:-right-4 z-20"
          >
            <MotionTicks color="#99e600" />
          </div>

          {/* Orbiting SYSTEMS Halftone Node on right edge */}
          <div
            data-orbit-node
            data-float-slow
            className="hidden sm:block absolute bottom-10 -right-5 z-20"
          >
            <HalftoneNodeBadge label="SYSTEMS" tilt="-rotate-3" />
          </div>

          {/* Floating 3D-shaded Lime Spheres */}
          <div
            data-orbit-node
            data-float-slow
            aria-hidden="true"
            className="hidden sm:block absolute -bottom-5 right-10 w-5 h-5 rounded-full bg-gradient-to-br from-[#d9f99d] via-[#84cc16] to-[#3f6212] z-20"
          />
          <div
            data-orbit-node
            data-float-slow
            aria-hidden="true"
            className="hidden sm:block absolute -bottom-8 right-4 w-3 h-3 rounded-full bg-gradient-to-br from-[#d9f99d] via-[#84cc16] to-[#3f6212] z-20"
          />

          <div className="relative group/photo">
            {/* Form A Overlapping Border Badge */}
            <div className="absolute -bottom-3.5 left-6 sm:left-8 z-20 bg-[#000000] border border-[#27272a] group-hover/photo:border-[#99e600] transition-colors px-3 py-1 rounded-[2px] flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full bg-[#99e600] animate-pulse shrink-0"
                aria-hidden="true"
              />
              <span className="text-[11px] font-semibold text-zinc-200 tracking-wider uppercase">
                Available for AI Roles
              </span>
            </div>

            {/* CAD Frame */}
            <div className="relative aspect-[4/5] w-full bg-[#09090b] border border-[#27272a] group-hover/photo:border-[#99e600]/80 transition-colors rounded-[2px] overflow-hidden">
              <Image
                src="/sujeetgund-portrait.png"
                alt={profileData.name}
                fill
                priority
                sizes="(max-width: 640px) 100vw, 350px"
                className="object-cover object-top"
              />

              {/* Subtle Bottom Dark Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
