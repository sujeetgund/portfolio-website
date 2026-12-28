"use client";

import { useState, useEffect, useRef } from "react";
import { Check, Copy, Mail, X } from "lucide-react";
import { LuArrowUpRight } from "react-icons/lu";
import { ImLinkedin } from "react-icons/im";
import { profileData } from "@/lib/data";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  KineticHighlight,
  SparkleStar,
} from "@/components/motion/orbital-graphics";

const WIDGET_TIMEOUT = 25000; // 25 seconds
const DISMISS_DURATION = 3 * 24 * 60 * 60 * 1000; // 3 days memory
const LOCAL_STORAGE_KEY = "contactWidgetDismissedTimestamp";

export function OpenToWorkModal() {
  const [isVisible, setIsVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const emailLink =
    profileData.contacts.find((c) => c.label === "Email")?.value ||
    "mailto:sujeetgund@gmail.com";
  const emailAddress = emailLink.replace(/^mailto:/i, "");
  const connectLink =
    profileData.contacts.find((c) => c.label === "LinkedIn")?.value ||
    "https://linkedin.com/in/sujeetgund";

  useEffect(() => {
    const dismissedTimestamp = localStorage.getItem(LOCAL_STORAGE_KEY);
    const now = new Date().getTime();

    if (
      dismissedTimestamp &&
      now - Number(dismissedTimestamp) < DISMISS_DURATION
    ) {
      return;
    }

    const timer = setTimeout(() => {
      setIsVisible(true);
    }, WIDGET_TIMEOUT);

    return () => clearTimeout(timer);
  }, []);

  useGSAP(
    () => {
      if (!isVisible || !cardRef.current) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(cardRef.current, {
          y: 28,
          opacity: 0,
          scale: 0.96,
          duration: 0.45,
          clearProps: "transform,opacity",
        }).from(
          "[data-modal-kinetic] [data-kinetic-bg]",
          {
            scaleX: 0,
            duration: 0.4,
            ease: "power2.out",
          },
          "-=0.2"
        );
      });
    },
    { scope: cardRef, dependencies: [isVisible] }
  );

  const handleDismiss = () => {
    const now = new Date().getTime();
    localStorage.setItem(LOCAL_STORAGE_KEY, String(now));
    setIsVisible(false);
  };

  const handleConnect = (type: "email" | "linkedin") => {
    handleDismiss();
    if (type === "email") {
      window.location.href = emailLink;
    } else {
      window.open(connectLink, "_blank", "noopener,noreferrer");
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = emailLink;
    }
  };

  if (!isVisible) return null;

  return (
    <div
      ref={cardRef}
      role="dialog"
      aria-label="Contact Sujeet Gund"
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-6 sm:right-6 z-[999] sm:w-[368px] bg-[#09090b]/95 backdrop-blur-xl border border-[#27272a] hover:border-[#99e600]/70 transition-colors p-5 sm:p-6 rounded-[6px] overflow-hidden group"
    >
      {/* Halftone & Orbital Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-halftone-lime-dense halftone-fade-corner opacity-40 group-hover:opacity-65 transition-opacity duration-300"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -bottom-12 w-36 h-36 rounded-full border border-[#99e600]/20 animate-orbit-slow"
      />

      <div className="relative z-10 flex flex-col gap-4">
        {/* Top Row: Status Eyebrow + Spacious Dismiss */}
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-widest text-[#99e600]">
            <span
              className="w-2 h-2 rounded-full bg-[#99e600] animate-pulse shrink-0"
              aria-hidden="true"
            />
            <span>Available for AI Roles</span>
          </div>

          <button
            type="button"
            onClick={handleDismiss}
            className="h-8 w-8 rounded-full border border-[#27272a] bg-[#0c0c0e] text-zinc-400 hover:text-[#09090b] hover:bg-[#99e600] hover:border-[#99e600] flex items-center justify-center transition-all cursor-pointer shrink-0"
            aria-label="Dismiss contact widget"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Kinetic Headline & Concise Copy */}
        <div className="flex flex-col gap-2">
          

          <p className="text-xs sm:text-sm leading-relaxed text-zinc-400 m-0">
            Building an AI product or hiring a GenAI Engineer? Reach out
            directly.
          </p>
        </div>

        {/* Spacious Pill Actions + Quick Copy Email */}
        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => handleConnect("email")}
            className="group/btn relative overflow-hidden flex-1 bg-gradient-to-r from-[#84cc16] via-[#99e600] to-[#a3e635] text-[#09090b] font-black text-xs uppercase tracking-wider h-[42px] rounded-full flex items-center justify-center gap-1.5 transition-all hover:-translate-y-0.5 border border-[#bef264]/70 cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-halftone-node opacity-40"
            />
            <Mail className="relative z-10 w-3.5 h-3.5 stroke-[2.5]" />
            <span className="relative z-10">Email</span>
          </button>

          <button
            type="button"
            onClick={() => handleConnect("linkedin")}
            className="group/ln flex-1 bg-[#0c0c0e] hover:bg-[#141417] text-zinc-200 hover:text-[#99e600] border border-[#27272a] hover:border-[#99e600] font-semibold text-xs h-[42px] rounded-full flex items-center justify-center gap-1.5 transition-all cursor-pointer"
          >
            <ImLinkedin className="w-3.5 h-3.5 text-[#99e600]" />
            <span>LinkedIn</span>
            <LuArrowUpRight className="w-3.5 h-3.5 opacity-75 group-hover/ln:translate-x-0.5 group-hover/ln:-translate-y-0.5 transition-transform" />
          </button>

         
        </div>
      </div>
    </div>
  );
}
