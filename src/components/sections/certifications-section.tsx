"use client";

import { certificationsData } from "@/lib/data";
import { Section } from "@/components/section";
import { SectionHeader } from "@/components/section-header";
import Link from "next/link";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";

export function CertificationsSection() {
  return (
    <Section id="certifications">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 w-full">
        <SectionHeader title="Certifications" />
        <TooltipProvider delayDuration={150}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificationsData.map((cert, index) => (
              <Tooltip key={index}>
                <TooltipTrigger asChild>
                  <Link
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between bg-[#ffffff] border border-[#cccccc] hover:border-[#76b900] p-6 rounded-[2px] transition-all relative cursor-pointer"
                  >
                    {/* Signature corner hover accent */}
                    <div className="absolute top-0 right-0 w-[12px] h-[12px] bg-transparent group-hover:bg-[#76b900] transition-colors rounded-tr-[2px]" />

                    {/* Row 1: Certificate Title */}
                    <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#1a1a1a] group-hover:text-[#76b900] transition-colors leading-snug mb-3 m-0">
                      {cert.name}
                    </h3>

                    {/* Row 2: Issuer */}
                    <p className="text-sm font-medium text-[#757575] group-hover:text-[#404040] transition-colors m-0">
                      Issued by {cert.issuer}
                    </p>
                  </Link>
                </TooltipTrigger>
                <TooltipContent
                  side="bottom"
                  align="start"
                  className="max-w-[340px] truncate text-xs bg-[#0c0c0e] text-[#e4e4e7] border border-[#27272a] px-3 py-1.5 shadow-xl rounded-[4px]"
                >
                  {cert.url}
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </TooltipProvider>
      </div>
    </Section>
  );
}
