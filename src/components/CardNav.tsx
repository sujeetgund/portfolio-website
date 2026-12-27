"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navLinks, profileData } from "@/lib/data";

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Handle scroll progress bar
  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, window.scrollY / docHeight) : 0;
      setScrollProgress(progress);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isMobileMenuOpen]);

  const linkedInLink =
    profileData.contacts.find((c) => c.label === "LinkedIn")?.value ||
    "https://linkedin.com/in/sujeetgund";

  return (
    <>
      {/* Primary Navigation Bar */}
      <header className="fixed top-0 left-0 w-full z-50 h-16 md:h-[70px] bg-[#000000]/90 backdrop-blur-md border-b border-[#1f1f23]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 h-full flex items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <Link
            href="/"
            className="text-sm md:text-base font-extrabold tracking-tight text-[#ffffff] hover:text-[#99e600] transition-colors select-none uppercase shrink-0"
          >
            Sujeet Gund
          </Link>

          {/* Desktop Navigation Pill Track */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#0c0c0e] border border-[#27272a] rounded-full px-2.5 py-1.5 mx-auto">
            {navLinks.map((link, idx) => (
              <Link
                key={idx}
                href={link.href}
                className="text-xs sm:text-sm font-semibold text-zinc-300 hover:text-[#99e600] hover:bg-[#99e600]/10 rounded-full px-4 py-1.5 transition-all duration-200 relative"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Right Cluster (Halftone Electric-Lime CTA) */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
              href={linkedInLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden bg-gradient-to-r from-[#84cc16] to-[#99e600] text-[#09090b] font-black text-xs uppercase tracking-wider px-5 h-[38px] rounded-full inline-flex items-center gap-1.5 transition-all duration-200 hover:-translate-y-0.5 border border-[#bef264]/70"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-halftone-node opacity-40"
              />
              <span className="relative z-10">Let&apos;s Connect</span>
              <ArrowUpRight className="relative z-10 h-4 w-4 stroke-[2.5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>

          {/* Mobile / Tablet Controls */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <Link
              href={linkedInLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex bg-[#99e600] hover:bg-[#a3e635] text-[#09090b] font-extrabold text-xs uppercase tracking-wider px-4 h-[36px] rounded-full items-center gap-1 transition-colors"
            >
              <span>Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
            </Link>
            <button
              className="inline-flex items-center gap-2 h-[38px] px-3.5 rounded-full bg-[#0c0c0e] border border-[#27272a] text-zinc-200 hover:text-[#99e600] hover:border-[#99e600] transition-colors cursor-pointer"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open mobile menu"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider">
                Menu
              </span>
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Live Scroll Progress Accent Line */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#76b900] via-[#99e600] to-[#bef264] transition-[width] duration-75"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </header>

      {/* Mobile Drawer Backdrop */}
      <div
        className={`fixed inset-0 bg-[#000000]/80 backdrop-blur-md z-[60] transition-opacity duration-300 lg:hidden ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Creative Kinetic Mobile Navigation Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-[88%] max-w-[360px] bg-[#000000] border-l border-[#27272a] z-[70] transform transition-transform duration-300 ease-out lg:hidden flex flex-col overflow-hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Background Halftone & Orbital Arc */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 w-72 h-72 bg-halftone-lime halftone-fade-corner opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 w-64 h-64 rounded-full border border-[#99e600]/20"
        />

        {/* Drawer Header */}
        <div className="h-16 border-b border-[#1f1f23] flex items-center justify-between px-6 shrink-0 relative z-10">
          <span className="text-sm font-extrabold uppercase tracking-wider text-[#ffffff]">
            Sujeet Gund
          </span>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="h-9 w-9 rounded-full border border-[#27272a] bg-[#0c0c0e] text-zinc-300 hover:text-[#09090b] hover:bg-[#99e600] hover:border-[#99e600] flex items-center justify-center transition-all cursor-pointer"
            aria-label="Close mobile menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Content Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col justify-between gap-6 relative z-10">
          {/* Staggered Editorial Navigation Links */}
          <nav className="flex flex-col gap-2">
            <span className="text-[11px] font-bold text-[#99e600] uppercase tracking-widest mb-1">
              Explore
            </span>
            {navLinks.map((link, idx) => {
              const num = String(idx + 1).padStart(2, "0");
              return (
                <Link
                  key={idx}
                  href={link.href}
                  style={{
                    transitionDelay: isMobileMenuOpen ? `${idx * 35}ms` : "0ms",
                  }}
                  className={`group flex items-center justify-between py-3 px-4 rounded-[4px] bg-[#0c0c0e] border border-[#1f1f23] hover:border-[#99e600] hover:bg-[#121215] transition-all duration-300 ${
                    isMobileMenuOpen
                      ? "translate-x-0 opacity-100"
                      : "translate-x-4 opacity-0"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-3.5">
                    <span className="text-xs font-black tabular-nums px-2 py-0.5 rounded-[2px] bg-[#141417] text-[#99e600] group-hover:bg-[#99e600] group-hover:text-[#09090b] transition-colors">
                      {num}
                    </span>
                    <span className="text-base font-extrabold tracking-tight text-zinc-100 group-hover:text-[#99e600] transition-colors">
                      {link.label}
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-[#99e600] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </Link>
              );
            })}
          </nav>

          {/* Bottom Dock: Availability + Spacious Socials + Halftone CTA */}
          <div className="flex flex-col gap-4 pt-5 border-t border-[#1f1f23]">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-zinc-400">
              <span
                className="w-2 h-2 rounded-full bg-[#99e600] animate-pulse"
                aria-hidden="true"
              />
              <span>Available for AI Roles</span>
            </div>

            <div className="flex items-center gap-3">
              {profileData.contacts.map((contact, idx) => (
                <Link
                  key={idx}
                  href={contact.value}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#0c0c0e] border border-[#27272a] hover:border-[#99e600] text-zinc-200 hover:text-[#09090b] hover:bg-[#99e600] h-[46px] w-[46px] rounded-full flex items-center justify-center transition-all shrink-0"
                  aria-label={contact.label}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <contact.icon className="h-[18px] w-[18px]" />
                </Link>
              ))}
            </div>

            <Link
              href={linkedInLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden bg-gradient-to-r from-[#84cc16] via-[#99e600] to-[#a3e635] text-[#09090b] text-xs sm:text-sm font-black uppercase tracking-wider h-[46px] rounded-full transition-all inline-flex items-center justify-center gap-2 w-full border border-[#bef264]/70"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-halftone-node opacity-40"
              />
              <span className="relative z-10">Let&apos;s Connect</span>
              <ArrowUpRight className="relative z-10 h-4 w-4 stroke-[2.5]" />
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
