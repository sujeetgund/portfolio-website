"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LuArrowUpRight } from "react-icons/lu";
import { VscGithub } from "react-icons/vsc";
import { RxExternalLink } from "react-icons/rx";
import ReactMarkdown from "react-markdown";
import { projectsData } from "@/lib/data";

// Abstract Procedural Backgrounds per Project (Pure CSS/SVG Geometry)
function ProjectProceduralBackdrop({ slug }: { slug: string }) {
  if (slug === "grounded-ai") {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Emerald & Obsidian Radial Atmosphere */}
        <div className="absolute -top-12 -left-12 w-80 h-80 bg-[radial-gradient(circle,rgba(118,185,0,0.22)_0%,rgba(18,24,10,0.1)_50%,transparent_75%)]" />
        {/* Hairline Coordinate Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#76b9000a_1px,transparent_1px),linear-gradient(to_bottom,#76b9000a_1px,transparent_1px)] bg-[size:32px_32px]" />
        {/* Concentric Verification Geometry */}
        <div className="absolute -right-8 -bottom-8 w-48 h-48 rounded-full border border-[#76b900]/15" />
        <div className="absolute -right-16 -bottom-16 w-64 h-64 rounded-full border border-dashed border-[#76b900]/10" />
      </div>
    );
  }

  if (slug === "rzp-merchant") {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Dual Cyan & Emerald Protocol Glow */}
        <div className="absolute -top-12 -left-12 w-80 h-80 bg-[radial-gradient(circle,rgba(6,182,212,0.2)_0%,rgba(118,185,0,0.12)_45%,transparent_75%)]" />
        {/* Fine Architectural Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#06b6d408_1px,transparent_1px),linear-gradient(to_bottom,#06b6d408_1px,transparent_1px)] bg-[size:32px_32px]" />
        {/* Autonomous Protocol Orbits */}
        <div className="absolute -right-10 -bottom-10 w-52 h-36 rounded-full border border-cyan-400/15 -rotate-12" />
        <div className="absolute -right-6 -bottom-6 w-36 h-52 rounded-full border border-[#76b900]/15 rotate-45" />
      </div>
    );
  }

  // MailMind: Dual-path routing (Amber to Emerald)
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Split Spectrum: Amber Decision Source + Emerald Automated Dispatch */}
      <div className="absolute -top-12 -left-12 w-64 h-64 bg-[radial-gradient(circle,rgba(245,158,11,0.18)_0%,transparent_70%)]" />
      <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-[radial-gradient(circle,rgba(118,185,0,0.18)_0%,transparent_70%)]" />
      {/* State Machine Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px]" />
      <div className="absolute right-8 top-12 w-28 h-28 rounded-full border border-zinc-800" />
    </div>
  );
}

export function ProjectsPage() {
  return (
    <div className="w-full bg-[#000000] text-[#ffffff] font-body min-h-screen">
      <div className="max-w-[1280px] mx-auto w-full px-4 sm:px-6 md:px-12 pt-24 sm:pt-28 md:pt-32 pb-24">
        
        {/* Back Link */}
        <Link
          href="/"
          className="text-zinc-500 hover:text-[#76b900] text-xs sm:text-sm font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors mb-6 group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Portfolio</span>
        </Link>

        {/* Page Header */}
        <div className="mb-12 border-b border-[#27272a] pb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#ffffff] m-0">
            All Projects Archive
          </h1>
          <p className="mt-3 text-base sm:text-lg text-zinc-400 m-0 max-w-2xl leading-relaxed">
            Production multi-agent workflows, self-correcting RAG engines, and autonomous tool-calling systems engineered for real-world reliability.
          </p>
        </div>

        {/* Horizontal Integrated HUD Cards Stack */}
        <div className="flex flex-col gap-6">
          {projectsData.map((project, index) => {
            const projectNum = String(index + 1).padStart(2, "0");

            return (
              <div
                key={index}
                className="bg-[#0c0c0e] border border-[#27272a] hover:border-[#76b900] rounded-[2px] relative group transition-colors duration-200 flex flex-col lg:flex-row shadow-xl overflow-hidden"
              >
                {/* Signature 12px CAD Corner Square */}
                <div className="absolute top-0 right-0 w-[12px] h-[12px] bg-transparent group-hover:bg-[#76b900] transition-colors duration-200 z-30 pointer-events-none" />

                {/* LEFT: Integrated Technical HUD Viewport (~320px on lg) */}
                <div className="lg:w-[320px] shrink-0 relative min-h-[160px] lg:min-h-[200px] p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#27272a] flex flex-col justify-center overflow-hidden bg-[#09090b]">
                  {/* Procedural Abstract Background */}
                  <ProjectProceduralBackdrop slug={project.slug} />

                  {/* Watermark Serial Number */}
                  <div className="absolute right-4 top-3 text-6xl sm:text-7xl font-black tabular-nums tracking-tighter text-white/[0.07] group-hover:text-white/[0.16] transition-colors select-none pointer-events-none">
                    {projectNum}
                  </div>

                  {/* HUD Info: Title & Tagline */}
                  <div className="relative z-10 flex flex-col gap-1.5">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group/title inline-flex items-center gap-2 text-xl sm:text-2xl font-bold tracking-tight text-white hover:text-[#76b900] transition-colors w-fit m-0"
                    >
                      <span>{project.title}</span>
                      <LuArrowUpRight className="h-5 w-5 text-[#76b900] opacity-75 group-hover/title:opacity-100 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-all" />
                    </Link>
                    {project.tagline && (
                      <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider m-0">
                        {project.tagline}
                      </p>
                    )}
                  </div>
                </div>

                {/* RIGHT: Architectural Details & Cohesive Action Group */}
                <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-[#0c0c0e]">
                  <div className="flex flex-col gap-4">
                    {/* Description with Highlighted Metric Chips */}
                    <div className="text-sm sm:text-base leading-relaxed text-[#d4d4d8] font-normal m-0 max-w-prose">
                      <ReactMarkdown
                        components={{
                          strong: ({ node, ...props }) => (
                            <span
                              {...props}
                              className="inline-flex items-center font-semibold text-xs sm:text-sm text-[#76b900] bg-[#141417] border border-[#27272a] px-2 py-0.5 rounded-[2px] tabular-nums mx-0.5 shadow-xs"
                            />
                          ),
                          p: ({ node, ...props }) => <span {...props} />,
                        }}
                      >
                        {project.description}
                      </ReactMarkdown>
                    </div>

                    {/* Technical Chips */}
                    {project.tech && project.tech.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.tech.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="bg-[#121215] border border-[#27272a] hover:border-[#76b900]/50 text-zinc-300 hover:text-[#76b900] text-xs font-medium px-2.5 py-1 rounded-[2px] transition-colors cursor-default select-none"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Cohesive Action Group (Primary first, secondary next, naturally aligned) */}
                  <div className="pt-4 border-t border-[#1f1f23] flex flex-wrap items-center gap-3">
                    {project.slug && (
                      <Link
                        href={`/projects/${project.slug}`}
                        className="bg-[#76b900] hover:bg-[#5a8d00] text-black font-bold text-xs sm:text-sm px-5 py-2.5 h-[38px] rounded-[2px] inline-flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                      >
                        <span>Case Study</span>
                        <LuArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                      </Link>
                    )}

                    {project.github && (
                      <Link
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#121215] hover:bg-[#1a1a1e] text-zinc-300 hover:text-[#76b900] border border-[#27272a] hover:border-[#76b900] font-semibold text-xs sm:text-sm px-4 py-2.5 h-[38px] rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
                      >
                        <VscGithub className="h-4 w-4 text-[#76b900]" />
                        <span>Source Code</span>
                      </Link>
                    )}

                    {project.live && (
                      <Link
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#121215] hover:bg-[#1a1a1e] text-zinc-300 hover:text-[#76b900] border border-[#27272a] hover:border-[#76b900] font-semibold text-xs sm:text-sm px-4 py-2.5 h-[38px] rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
                      >
                        <RxExternalLink className="h-4 w-4 text-[#76b900]" />
                        <span>Live Demo</span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
