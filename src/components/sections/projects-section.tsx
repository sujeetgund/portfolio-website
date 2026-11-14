"use client";

import Link from "next/link";
import { VscGithub } from "react-icons/vsc";
import { RxExternalLink } from "react-icons/rx";
import { LuArrowUpRight } from "react-icons/lu";
import ReactMarkdown from "react-markdown";
import { projectsData } from "@/lib/data";

type Project = (typeof projectsData)[0];

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="w-full bg-[#000000] text-[#ffffff] py-[80px] px-6 md:px-12"
    >
      <div className="max-w-[1280px] mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-16">
          <div>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#ffffff] m-0">
              Featured Projects
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#a1a1aa] m-0 max-w-prose">
              Production multi-agent workflows, self-correcting RAG engines, and autonomous tool-calling systems.
            </p>
          </div>
          <Link
            href="/projects"
            className="text-xs sm:text-sm font-semibold text-[#a1a1aa] hover:text-[#76b900] transition-colors inline-flex items-center gap-1.5 shrink-0 uppercase tracking-wider group"
          >
            <span>All Projects Archive</span>
            <LuArrowUpRight className="h-4 w-4 text-[#76b900] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* Project Rows */}
        <div className="flex flex-col border-t border-[#27272a]">
          {projectsData.map((project: Project, index: number) => {
            const projectNum = String(index + 1).padStart(2, "0");
            return (
              <div
                key={index}
                className="flex flex-col lg:flex-row gap-6 lg:gap-12 py-12 border-b border-[#27272a] hover:border-[#76b900]/50 transition-colors group"
              >
                {/* Enhanced Watermark Serial Number */}
                <div className="lg:w-[140px] shrink-0 flex items-start">
                  <span className="text-6xl sm:text-7xl lg:text-8xl font-black tabular-nums tracking-tighter leading-none text-zinc-600 group-hover:text-[#76b900] transition-colors duration-300 select-none">
                    {projectNum}
                  </span>
                </div>

                {/* Content Block */}
                <div className="flex-1 flex flex-col gap-4">
                  {/* Interactive Title & Subtitle */}
                  <div className="flex flex-col gap-1.5">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group/title inline-flex items-center gap-2 text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-[#ffffff] hover:text-[#76b900] transition-colors w-fit m-0"
                    >
                      <span>{project.title}</span>
                      <LuArrowUpRight className="h-5 w-5 text-[#76b900] opacity-75 group-hover/title:opacity-100 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-all" />
                    </Link>
                    {project.tagline && (
                      <p className="text-xs sm:text-sm font-semibold text-[#a1a1aa] uppercase tracking-wider m-0">
                        {project.tagline}
                      </p>
                    )}
                  </div>

                  {/* Description with Highlighted Metric Chips */}
                  <div className="text-sm sm:text-base font-normal leading-relaxed text-[#d4d4d8] m-0 max-w-prose">
                    <ReactMarkdown
                      components={{
                        strong: ({ node, ...props }) => (
                          <span
                            {...props}
                            className="inline-flex items-center font-semibold text-xs sm:text-sm text-[#76b900] bg-[#141417] border border-[#27272a] px-2 py-0.5 rounded-[2px] tabular-nums mx-0.5 shadow-sm"
                          />
                        ),
                        p: ({ node, ...props }) => <span {...props} />,
                      }}
                    >
                      {project.description}
                    </ReactMarkdown>
                  </div>

                  {/* Technical Chips with 2px CAD Geometry */}
                  {project.tech && project.tech.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {project.tech.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="bg-[#121215] border border-[#27272a] hover:border-[#76b900]/50 text-[#d4d4d8] hover:text-[#76b900] text-xs font-medium tracking-wide px-2.5 py-1 rounded-[2px] transition-colors cursor-default select-none"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Actions Block with 2px Geometry */}
                <div className="lg:w-[200px] shrink-0 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-stretch gap-3 mt-4 lg:mt-0 justify-start">
                  {project.slug && (
                    <Link
                      href={`/projects/${project.slug}`}
                      className="bg-[#76b900] hover:bg-[#5a8d00] text-black font-bold text-xs sm:text-sm px-4 py-2.5 h-[40px] rounded-[2px] inline-flex items-center justify-center gap-1.5 transition-colors w-full sm:w-auto lg:w-full shrink-0 shadow-sm"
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
                      className="bg-[#121215] hover:bg-[#1a1a1e] text-[#ffffff] border border-[#27272a] hover:border-[#76b900] hover:text-[#76b900] font-semibold text-xs sm:text-sm px-4 py-2.5 h-[40px] rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors w-full sm:w-auto lg:w-full shrink-0 shadow-sm"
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
                      className="bg-[#121215] hover:bg-[#1a1a1e] text-[#ffffff] border border-[#27272a] hover:border-[#76b900] hover:text-[#76b900] font-semibold text-xs sm:text-sm px-4 py-2.5 h-[40px] rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors w-full sm:w-auto lg:w-full shrink-0 shadow-sm"
                    >
                      <RxExternalLink className="h-4 w-4 text-[#76b900]" />
                      <span>Live Demo</span>
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
