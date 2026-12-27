"use client";

import React from "react";
import { cn } from "@/lib/utils";

/**
 * 4-point electric-lime star sparkle from the reference graphic.
 */
export function SparkleStar({
  className,
  size = 24,
  color = "#99e600",
}: {
  className?: string;
  size?: number;
  color?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <path
        d="M16 1C17.2 10.5 21.5 14.8 31 16C21.5 17.2 17.2 21.5 16 31C14.8 21.5 10.5 14.8 1 16C10.5 14.8 14.8 10.5 16 1Z"
        fill={color}
      />
    </svg>
  );
}

/**
 * Twin angled electric-lime motion ticks (//) from the reference graphic.
 */
export function MotionTicks({
  className,
  color = "#99e600",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      width="32"
      height="28"
      viewBox="0 0 32 28"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <polygon points="3,2 10,0 13,22 8,24" fill={color} />
      <polygon points="18,6 28,2 23,25 18,24" fill={color} />
    </svg>
  );
}

/**
 * Halftone-shaded electric-lime pill/cloud badge inspired by AGENTS / RAG / SYSTEMS nodes.
 */
export function HalftoneNodeBadge({
  label,
  className,
  tilt = "-rotate-6",
}: {
  label: string;
  className?: string;
  tilt?: string;
}) {
  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center px-3.5 py-1.5 rounded-full select-none overflow-hidden border border-[#a3e635]/60",
        "bg-gradient-to-br from-[#bef264] via-[#84cc16] to-[#4d7c0f]",
        tilt,
        className,
      )}
    >
      {/* Halftone dot edge shading */}
      <div
        className="absolute inset-0 bg-halftone-node opacity-45 pointer-events-none"
        aria-hidden="true"
      />
      <span className="relative z-10 text-[11px] font-black italic tracking-wider uppercase text-[#09090b] leading-none">
        {label}
      </span>
    </div>
  );
}

/**
 * Tilted kinetic highlight strip (like the off-white "BUILD IT." block in reference).
 */
export function KineticHighlight({
  children,
  variant = "cream",
  className,
}: {
  children: React.ReactNode;
  variant?: "cream" | "lime";
  className?: string;
}) {
  return (
    <span
      className={cn("relative inline-block px-2 py-0.5 ml-1 mr-0", className)}
    >
      <span
        data-kinetic-bg
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -skew-x-6 rounded-[2px] origin-left",
          variant === "cream" ? "bg-[#fafaf5]" : "bg-[#99e600]",
        )}
      />
      <span className="relative z-10 font-black italic tracking-tight text-[#09090b]">
        {children}
      </span>
    </span>
  );
}

/**
 * Corner L-bracket signature reticle ("┌ SUJEET GUND | sujeetgund.in").
 */
export function SignatureReticle({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative inline-flex items-center gap-2.5 pl-3 pt-2 select-none",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#76b900]"
      />
      <span className="text-xs font-extrabold tracking-wider uppercase text-white">
        SUJEET GUND
      </span>
      <span className="text-zinc-600 text-xs" aria-hidden="true">
        |
      </span>
      <span className="text-xs font-medium text-zinc-400 tracking-wide">
        sujeetgund.in
      </span>
    </div>
  );
}

/**
 * Volumetric SVG cloud with electric-lime gradient & halftone dot edge shading,
 * directly inspired by the reference artwork.
 */
export function HalftoneCloud({
  label,
  className,
  size = "sm",
  onClick,
}: {
  label?: string;
  className?: string;
  size?: "sm" | "md";
  onClick?: () => void;
}) {
  const uid = React.useId().replace(/:/g, "");
  const width = size === "md" ? 176 : 132;
  const height = size === "md" ? 96 : 74;

  const content = (
    <div
      className={cn(
        "relative inline-flex items-center justify-center select-none",
        onClick && "cursor-pointer group/cloud",
        className,
      )}
      style={{ width, height }}
    >
      <svg
        viewBox="0 0 220 124"
        fill="none"
        className="w-full h-full overflow-visible drop-shadow-[0_10px_24px_rgba(132,204,22,0.22)]"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`cloudGrad-${uid}`} cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#e2ff70" />
            <stop offset="48%" stopColor="#99e600" />
            <stop offset="85%" stopColor="#65a30d" />
            <stop offset="100%" stopColor="#3f6212" />
          </radialGradient>
          <pattern
            id={`halftone-${uid}`}
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.35" fill="#09090b" fillOpacity="0.45" />
          </pattern>
          <linearGradient
            id={`halftoneMaskGrad-${uid}`}
            x1="20%"
            y1="15%"
            x2="88%"
            y2="90%"
          >
            <stop offset="0%" stopColor="black" stopOpacity="0" />
            <stop offset="55%" stopColor="black" stopOpacity="0.15" />
            <stop offset="100%" stopColor="white" stopOpacity="1" />
          </linearGradient>
          <mask id={`halftoneMask-${uid}`}>
            <rect
              width="220"
              height="124"
              fill={`url(#halftoneMaskGrad-${uid})`}
            />
          </mask>
        </defs>

        {/* Puffy multi-lobed cloud silhouette */}
        <path
          d="M58 104C32 104 14 87 14 66C14 48 28 34 46 32C53 14 72 4 94 6C110 7 123 16 130 28C142 18 160 18 173 28C184 37 188 50 186 62C199 67 206 78 204 90C201 102 188 108 170 108C152 108 134 106 116 106C96 106 76 104 58 104Z"
          fill={`url(#cloudGrad-${uid})`}
        />
        {/* Halftone dot shadow overlay on lower/outer curve */}
        <path
          d="M58 104C32 104 14 87 14 66C14 48 28 34 46 32C53 14 72 4 94 6C110 7 123 16 130 28C142 18 160 18 173 28C184 37 188 50 186 62C199 67 206 78 204 90C201 102 188 108 170 108C152 108 134 106 116 106C96 106 76 104 58 104Z"
          fill={`url(#halftone-${uid})`}
          mask={`url(#halftoneMask-${uid})`}
        />
      </svg>

      {label && (
        <span className="absolute inset-0 flex items-center justify-center pt-1 text-[11px] sm:text-xs font-black italic tracking-wider uppercase text-[#09090b] -rotate-6 pointer-events-none">
          {label}
        </span>
      )}
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="focus:outline-none bg-transparent border-0 p-0"
        aria-label={label || "Scroll down"}
      >
        {content}
      </button>
    );
  }

  return content;
}

/**
 * Large closing halftone cloud centerpiece ("THINK IT. BUILD IT. MAKE IT ACT.")
 * flanked by orbital ring and AGENTS / RAG / SYSTEMS clouds.
 */
export function FooterCloudShowcase() {
  const uid = React.useId().replace(/:/g, "");

  return (
    <div className="relative w-full max-w-[980px] mx-auto pt-8 pb-4 flex items-center justify-center select-none">
      {/* Sweeping Orbital Ring behind clouds */}
      <svg
        viewBox="0 0 980 340"
        fill="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-85"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={`orbitLg-${uid}`}
            x1="0%"
            y1="50%"
            x2="100%"
            y2="50%"
          >
            <stop offset="0%" stopColor="#99e600" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#99e600" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#99e600" stopOpacity="0.25" />
          </linearGradient>
        </defs>
        <ellipse
          data-footer-cloud-orbit
          cx="490"
          cy="170"
          rx="455"
          ry="104"
          transform="rotate(-9 490 170)"
          stroke={`url(#orbitLg-${uid})`}
          strokeWidth="2"
          strokeDasharray="1800"
          strokeDashoffset="0"
        />
      </svg>

      {/* Left Orbiting Cloud: AGENTS */}
      <div
        data-footer-float
        className="hidden sm:block absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-20"
      >
        <HalftoneCloud label="AGENTS" size="sm" />
      </div>

      {/* Right Orbiting Clouds: RAG & SYSTEMS */}
      <div
        data-footer-float
        className="hidden sm:block absolute right-4 md:right-8 top-4 z-20"
      >
        <HalftoneCloud label="RAG" size="sm" />
      </div>
      <div
        data-footer-float
        className="hidden sm:block absolute right-2 md:right-6 bottom-6 z-20"
      >
        <HalftoneCloud label="SYSTEMS" size="sm" />
      </div>

      {/* Center Large Cloud ("THINK IT. BUILD IT. MAKE IT ACT.") */}
      <div
        data-footer-cloud-main
        className="relative w-[320px] sm:w-[460px] md:w-[540px] aspect-[540/300] flex items-center justify-center z-10"
      >
        {/* Top-left Sparkle & Top-right Motion Ticks */}
        <SparkleStar
          size={30}
          color="#99e600"
          className="absolute top-2 left-2 sm:left-6 animate-sparkle z-20"
        />
        <MotionTicks
          color="#99e600"
          className="absolute top-0 right-4 sm:right-12 z-20"
        />

        <svg
          viewBox="0 0 540 300"
          fill="none"
          className="w-full h-full overflow-visible drop-shadow-[0_18px_48px_rgba(132,204,22,0.22)]"
          aria-hidden="true"
        >
          <defs>
            <radialGradient
              id={`mainCloudGrad-${uid}`}
              cx="40%"
              cy="32%"
              r="68%"
            >
              <stop offset="0%" stopColor="#d9ff66" />
              <stop offset="52%" stopColor="#99e600" />
              <stop offset="86%" stopColor="#65a30d" />
              <stop offset="100%" stopColor="#365314" />
            </radialGradient>
            <pattern
              id={`mainHalftone-${uid}`}
              width="7"
              height="7"
              patternUnits="userSpaceOnUse"
            >
              <circle
                cx="2.5"
                cy="2.5"
                r="1.75"
                fill="#09090b"
                fillOpacity="0.52"
              />
            </pattern>
            <radialGradient
              id={`mainHalftoneMaskGrad-${uid}`}
              cx="48%"
              cy="46%"
              r="54%"
            >
              <stop offset="55%" stopColor="black" stopOpacity="0" />
              <stop offset="84%" stopColor="white" stopOpacity="0.65" />
              <stop offset="100%" stopColor="white" stopOpacity="1" />
            </radialGradient>
            <mask id={`mainHalftoneMask-${uid}`}>
              <rect
                width="540"
                height="300"
                fill={`url(#mainHalftoneMaskGrad-${uid})`}
              />
            </mask>
          </defs>

          {/* Multi-lobed hero cloud silhouette */}
          <path
            d="M126 254C64 254 24 216 24 166C24 128 48 98 84 90C96 42 142 16 196 24C224 28 248 44 262 66C286 30 336 22 374 44C400 58 416 84 416 112C458 112 498 136 512 174C526 212 504 250 458 258C422 264 390 254 366 246C340 264 302 272 266 264C236 276 196 274 168 256C154 255 140 254 126 254Z"
            fill={`url(#mainCloudGrad-${uid})`}
          />
          {/* Halftone dot edge shading */}
          <path
            d="M126 254C64 254 24 216 24 166C24 128 48 98 84 90C96 42 142 16 196 24C224 28 248 44 262 66C286 30 336 22 374 44C400 58 416 84 416 112C458 112 498 136 512 174C526 212 504 250 458 258C422 264 390 254 366 246C340 264 302 272 266 264C236 276 196 274 168 256C154 255 140 254 126 254Z"
            fill={`url(#mainHalftone-${uid})`}
            mask={`url(#mainHalftoneMask-${uid})`}
          />
        </svg>

        {/* Bold Tilted Typography Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center -rotate-6 pt-2 pointer-events-none">
          <span className="text-2xl sm:text-4xl md:text-[42px] font-black italic tracking-tight text-[#09090b] leading-[1.02]">
            THINK IT.
          </span>
          <span className="bg-[#fafaf5] px-4 py-0.5 my-1 -skew-x-6 rounded-[2px] text-2xl sm:text-4xl md:text-[42px] font-black italic tracking-tight text-[#09090b] leading-[1.02]">
            BUILD IT.
          </span>
          <span className="text-2xl sm:text-4xl md:text-[42px] font-black italic tracking-tight text-[#09090b] leading-[1.02]">
            MAKE IT ACT.
          </span>
        </div>

        {/* Two small floating 3D lime spheres at bottom-right */}
        <div
          data-footer-float
          aria-hidden="true"
          className="absolute bottom-2 right-16 sm:right-24 w-6 h-6 rounded-full bg-gradient-to-br from-[#e2ff70] via-[#84cc16] to-[#365314] z-20"
        />
        <div
          data-footer-float
          aria-hidden="true"
          className="absolute -bottom-1 right-10 sm:right-16 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#e2ff70] via-[#84cc16] to-[#365314] z-20"
        />
      </div>
    </div>
  );
}
