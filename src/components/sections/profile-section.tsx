"use client";

import Image from "next/image";
import Link from "next/link";
import { profileData } from "@/lib/data";
import { ArrowDownToLine, MapPin } from "lucide-react";

export function ProfileSection() {
  return (
    <section
      id="profile"
      className="w-full bg-[#000000] text-[#ffffff] px-6 py-[60px] md:py-[80px] md:px-12 relative overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto flex flex-col-reverse lg:flex-row items-center lg:items-center justify-between gap-12 lg:gap-16 relative z-10">
        {/* Left Column: Copy & Actions */}
        <div className="flex-1 w-full flex flex-col items-start gap-5">
          {/* Name & Title */}
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#ffffff] leading-tight m-0">
              {profileData.name}
            </h1>
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-zinc-200 m-0">
              {profileData.title}
            </h2>
          </div>

          {/* Value Pitch */}
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-400 max-w-xl m-0">
            {profileData.subtitle}
          </p>

          {/* Location Line */}
          <div className="flex items-center gap-2 text-xs sm:text-sm text-zinc-500 font-semibold tracking-wider uppercase">
            <MapPin className="h-4 w-4 text-[#76b900]" aria-hidden="true" />
            <span>{profileData.location}</span>
          </div>

          {/* CTAs with Dark CAD Buttons */}
          <div className="flex flex-row items-center gap-3 flex-wrap pt-2">
            {/* Primary CTA button */}
            <Link
              href={profileData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#76b900] hover:bg-[#5a8d00] text-black font-bold text-xs sm:text-sm px-6 h-[44px] rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors shrink-0 shadow-sm"
            >
              <ArrowDownToLine
                className="h-4 w-4 stroke-[2.5]"
                aria-hidden="true"
              />
              <span>Resume</span>
            </Link>

            {/* Secondary CTA buttons (Dark CAD on Black) */}
            <div className="flex items-center gap-2 shrink-0">
              {profileData.contacts.map((contact) => (
                <Link
                  key={contact.label}
                  href={contact.value}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#121215] hover:bg-[#1a1a1e] text-zinc-300 hover:text-[#76b900] border border-[#27272a] hover:border-[#76b900] h-[44px] w-[44px] rounded-[2px] flex items-center justify-center transition-colors shrink-0 shadow-sm"
                  aria-label={contact.label}
                >
                  <contact.icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Framed CAD Portrait with Form A Overlapping Perimeter Badge */}
        <div className="w-full sm:w-[320px] md:w-[360px] shrink-0 pt-4">
          <div className="relative group/photo">
            {/* Form A Overlapping Border Badge */}
            <div className="absolute -top-3.5 left-6 sm:left-8 z-20 bg-[#000000] border border-[#27272a] group-hover/photo:border-[#76b900] transition-colors px-3 py-1 rounded-[2px] shadow-sm flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full bg-[#76b900] animate-pulse shrink-0"
                aria-hidden="true"
              />
              <span className="text-[11px] sm:text-xs font-semibold text-white tracking-wider uppercase">
                Available for AI Roles
              </span>
            </div>

            {/* Precision Framed Image Container */}
            <div className="bg-[#121215] border border-[#27272a] group-hover/photo:border-[#76b900] rounded-[2px] overflow-hidden relative transition-colors duration-200 shadow-xl aspect-[4/5] w-full">
              <Image
                src="/sujeetgund-portrait.png"
                alt={profileData.name}
                fill
                priority
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
