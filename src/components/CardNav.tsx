"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight, ChevronRight } from "lucide-react";
import { navLinks, profileData } from "@/lib/data";

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll state for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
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
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 h-16 md:h-[68px] bg-[#000000]/95 backdrop-blur-md border-b border-[#27272a] ${
          isScrolled ? "shadow-xl" : "shadow-md"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 h-full flex items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <Link
            href="/"
            className="text-sm md:text-base font-extrabold tracking-tight text-[#ffffff] hover:text-[#76b900] transition-colors select-none uppercase shrink-0"
          >
            Sujeet Gund
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 mx-auto">
            {navLinks.map((link, idx) => (
              <Link
                key={idx}
                href={link.href}
                className="text-xs sm:text-sm font-medium text-zinc-300 hover:text-[#76b900] transition-colors py-1 relative group"
              >
                <span>{link.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#76b900] transition-all duration-200 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Desktop Right Cluster (CTA Button) */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
              href={linkedInLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#76b900] hover:bg-[#5a8d00] text-black font-bold text-xs sm:text-sm px-4 py-2 h-[38px] rounded-[2px] inline-flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
            </Link>
          </div>

          {/* Mobile / Tablet Controls */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <Link
              href={linkedInLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex bg-[#76b900] hover:bg-[#5a8d00] text-black font-bold text-xs px-3.5 py-1.5 h-[34px] rounded-[2px] items-center gap-1 transition-colors shadow-sm"
            >
              <span>Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
            </Link>
            <button
              className="flex items-center justify-center h-[34px] w-[34px] rounded-[2px] bg-[#121215] border border-[#27272a] text-zinc-300 hover:text-[#76b900] hover:border-[#76b900] transition-colors"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open mobile menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      <div
        className={`fixed inset-0 bg-[#000000]/80 backdrop-blur-sm z-[60] transition-opacity duration-300 lg:hidden ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Mobile Navigation Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-[85%] max-w-[340px] bg-[#0c0c0e] border-l border-[#27272a] z-[70] transform transition-transform duration-300 ease-out lg:hidden flex flex-col shadow-2xl ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="h-16 border-b border-[#27272a] flex items-center justify-between px-6 bg-[#121215] shrink-0">
          <span className="text-sm font-extrabold uppercase tracking-wider text-[#ffffff]">
            Sujeet Gund
          </span>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="h-8 w-8 rounded-[2px] border border-[#27272a] bg-[#0c0c0e] text-zinc-400 hover:text-white hover:border-[#76b900] flex items-center justify-center transition-colors"
            aria-label="Close mobile menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Content Body */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col justify-between gap-6">
          {/* Navigation Links */}
          <nav className="flex flex-col gap-2">
            <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest mb-1">
              Navigation
            </span>
            {navLinks.map((link, idx) => {
              const num = String(idx + 1).padStart(2, "0");
              return (
                <Link
                  key={idx}
                  href={link.href}
                  className="flex items-center justify-between text-sm font-bold tracking-tight text-zinc-200 hover:text-[#76b900] transition-colors py-2.5 px-3.5 rounded-[2px] bg-[#121215] border border-[#27272a] hover:border-[#76b900] group"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-[#76b900] tabular-nums">
                      {num}.
                    </span>
                    <span>{link.label}</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-zinc-500 group-hover:text-[#76b900] group-hover:translate-x-1 transition-all" />
                </Link>
              );
            })}
          </nav>

          {/* Direct Social Contact Cluster */}
          <div className="flex flex-col gap-3 pt-5 border-t border-[#27272a]">
            <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest">
              Direct Contact
            </span>
            <div className="flex flex-col gap-2">
              {profileData.contacts.map((contact, idx) => (
                <Link
                  key={idx}
                  href={contact.value}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-zinc-300 hover:text-white hover:border-[#76b900] bg-[#121215] hover:bg-[#1a1a1e] border border-[#27272a] rounded-[2px] px-3.5 py-2.5 transition-all flex items-center justify-between group shadow-sm"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-2.5">
                    <contact.icon className="h-4 w-4 text-[#76b900]" />
                    <span>{contact.label}</span>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 group-hover:text-[#76b900] transition-colors" />
                </Link>
              ))}
            </div>

            <Link
              href={linkedInLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 bg-[#76b900] text-black hover:bg-[#5a8d00] text-xs sm:text-sm font-bold py-2.5 rounded-[2px] transition-colors inline-flex items-center justify-center gap-2 w-full text-center shadow-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
