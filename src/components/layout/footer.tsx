"use client";

import { useRef } from "react";
import Link from "next/link";
import { navLinks, profileData } from "@/lib/data";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { KineticHighlight } from "@/components/motion/orbital-graphics";

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
            once: true,
          },
        });

        tl.from("[data-footer-reveal]", {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "opacity,transform",
        }).from(
          "[data-footer-kinetic] [data-kinetic-bg]",
          {
            scaleX: 0,
            duration: 0.45,
            ease: "power2.out",
          },
          "-=0.35"
        );
      });
    },
    { scope: footerRef }
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const linkedInContact = profileData.contacts.find(
    (c) => c.label === "LinkedIn"
  );

  return (
    <footer
      ref={footerRef}
      className="w-full bg-[#000000] border-t border-[#1f1f23] text-[#ffffff] py-10 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Subtle Halftone Corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-96 h-full bg-halftone-lime halftone-fade-corner opacity-30"
      />

      <div className="max-w-[1280px] mx-auto w-full flex flex-col gap-8 relative z-10">
        {/* Compact Kinetic CTA Row */}
        <div
          data-footer-reveal
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#1f1f23]"
        >
          <div className="flex flex-col gap-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#99e600]">
              <span
                className="w-2 h-2 rounded-full bg-[#99e600] animate-pulse"
                aria-hidden="true"
              />
              <span>Available for AI Roles</span>
            </div>

            <h2
              data-footer-kinetic
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#ffffff] leading-snug m-0"
            >
              Let&apos;s build{" "}
              <KineticHighlight variant="cream">
                something intelligent.
              </KineticHighlight>
            </h2>
          </div>

          {/* Spacious Social Pills + Primary CTA */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="flex items-center gap-2.5">
              {profileData.contacts.map((contact) => (
                <Link
                  key={contact.label}
                  href={contact.value}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#0c0c0e] border border-[#27272a] hover:border-[#99e600] text-zinc-200 hover:text-[#09090b] hover:bg-[#99e600] h-[44px] w-[44px] rounded-full flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shrink-0"
                  aria-label={contact.label}
                  title={contact.label}
                >
                  <contact.icon className="h-[18px] w-[18px]" />
                </Link>
              ))}
            </div>

            <Link
              href={
                linkedInContact?.value || "https://linkedin.com/in/sujeetgund"
              }
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden bg-gradient-to-r from-[#84cc16] via-[#99e600] to-[#a3e635] text-[#09090b] text-xs sm:text-sm font-black uppercase tracking-wider px-6 h-[44px] rounded-full transition-all duration-200 hover:-translate-y-0.5 inline-flex items-center justify-center gap-2 shrink-0 border border-[#bef264]/70"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-halftone-node opacity-40"
              />
              <span className="relative z-10">Let&apos;s Connect</span>
              <ArrowUpRight className="relative z-10 h-4 w-4 stroke-[2.5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Compact Bottom Bar: Copyright, Quick Links, Back to Top */}
        <div
          data-footer-reveal
          className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-500"
        >
          <p className="m-0">
            &copy; {new Date().getFullYear()} Sujeet Gund. All rights reserved.
          </p>

          <nav className="hidden md:flex items-center gap-5">
            {navLinks.slice(1).map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs font-medium text-zinc-400 hover:text-[#99e600] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-300 hover:text-[#09090b] bg-[#0c0c0e] hover:bg-[#99e600] border border-[#27272a] hover:border-[#99e600] px-4 py-2 rounded-full transition-all cursor-pointer"
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
