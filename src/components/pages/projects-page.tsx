"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LuArrowUpRight } from "react-icons/lu";
import { VscGithub } from "react-icons/vsc";
import { RxExternalLink } from "react-icons/rx";
import ReactMarkdown from "react-markdown";
import { projectsData } from "@/lib/data";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  KineticHighlight,
  SparkleStar,
} from "@/components/motion/orbital-graphics";

const FILTERS = ["All", "FastAPI", "Next.js", "pgvector"] as const;
type FilterOption = (typeof FILTERS)[number];

/**
 * Subtle halftone + orbital atmosphere layered behind real project content (no empty illustration boxes).
 */
function ProjectAtmosphere({ slug }: { slug: string }) {
  if (slug === "grounded-ai") {
    return (
      <>
        <div className="pointer-events-none absolute -top-12 -left-12 w-72 h-72 bg-[radial-gradient(circle,rgba(153,230,0,0.22)_0%,transparent_72%)]" />
        <div className="pointer-events-none absolute inset-0 bg-halftone-lime-dense halftone-fade-corner opacity-45 group-hover:opacity-75 transition-opacity duration-300" />
        <div className="pointer-events-none absolute -right-14 -bottom-14 w-48 h-48 rounded-full border border-[#99e600]/25 animate-orbit-slow" />
      </>
    );
  }

  if (slug === "rzp-merchant") {
    return (
      <>
        <div className="pointer-events-none absolute -top-12 -left-12 w-72 h-72 bg-[radial-gradient(circle,rgba(6,182,212,0.18)_0%,rgba(153,230,0,0.14)_50%,transparent_75%)]" />
        <div className="pointer-events-none absolute inset-0 bg-halftone-lime halftone-fade-corner opacity-45 group-hover:opacity-75 transition-opacity duration-300" />
        <div className="pointer-events-none absolute -right-12 -bottom-12 w-44 h-44 rounded-full border border-cyan-400/25 animate-orbit-slow" />
      </>
    );
  }

  return (
    <>
      <div className="pointer-events-none absolute -top-12 -left-12 w-64 h-64 bg-[radial-gradient(circle,rgba(245,158,11,0.18)_0%,rgba(153,230,0,0.14)_55%,transparent_75%)]" />
      <div className="pointer-events-none absolute inset-0 bg-halftone-lime halftone-fade-corner opacity-45 group-hover:opacity-75 transition-opacity duration-300" />
      <div className="pointer-events-none absolute -right-12 -bottom-12 w-44 h-44 rounded-full border border-[#99e600]/25 animate-orbit-slow" />
    </>
  );
}

export function ProjectsPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projectsData;
    return projectsData.filter((p) => p.tech.includes(activeFilter));
  }, [activeFilter]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-archive-header]", {
          y: 20,
          opacity: 0,
          duration: 0.6,
          clearProps: "opacity,transform",
        })
          .from(
            "[data-archive-kinetic] [data-kinetic-bg]",
            {
              scaleX: 0,
              duration: 0.5,
              ease: "power2.out",
            },
            "-=0.35"
          )
          .from(
            "[data-archive-card]",
            {
              y: 24,
              opacity: 0,
              duration: 0.55,
              stagger: 0.1,
              clearProps: "opacity,transform",
            },
            "-=0.35"
          );
      });
    },
    { scope: pageRef }
  );

  const spotlightProject = filteredProjects[0];
  const secondaryProjects = filteredProjects.slice(1);

  return (
    <div
      ref={pageRef}
      className="w-full bg-[#000000] text-[#ffffff] font-body min-h-screen relative overflow-hidden"
    >
      {/* Ambient Electric-Lime Glow + Halftone Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-8%] w-[520px] h-[520px] rounded-full bg-[#76b900]/[0.07] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-full md:w-[55%] h-[420px] bg-halftone-lime halftone-fade-corner opacity-35"
      />

      <div className="max-w-[1280px] mx-auto w-full px-4 sm:px-6 md:px-12 pt-24 sm:pt-28 md:pt-32 pb-24 relative z-10">
        {/* Top Navigation Row */}
        <div
          data-archive-header
          className="flex items-center justify-between gap-4 mb-8"
        >
          <Link
            href="/"
            className="text-zinc-200 hover:text-[#09090b] bg-[#0c0c0e] hover:bg-[#99e600] border border-[#27272a] hover:border-[#99e600] text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 px-4 py-2 rounded-full transition-all group w-fit"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Portfolio</span>
          </Link>

          <span className="text-xs font-bold uppercase tracking-widest text-zinc-400 tabular-nums">
            {String(filteredProjects.length).padStart(2, "0")} Systems
          </span>
        </div>

        {/* Editorial Hero Header + Interactive Filter Bar */}
        <div
          data-archive-header
          className="mb-10 border-b border-[#1f1f23] pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <SparkleStar
                size={18}
                color="#99e600"
                className="animate-sparkle"
              />
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#99e600]">
                Engineering Archive
              </span>
            </div>
            <h1
              data-archive-kinetic
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#ffffff] leading-tight m-0"
            >
              Systems{" "}
              <KineticHighlight variant="cream">
                shipped to production.
              </KineticHighlight>
            </h1>
            <p className="mt-3 text-base sm:text-lg text-zinc-400 m-0 max-w-2xl leading-relaxed">
              Multi-agent workflows, self-correcting RAG engines, and autonomous
              tool-calling architectures built for real-world reliability.
            </p>
          </div>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`text-xs font-bold uppercase tracking-wider px-4 h-[38px] rounded-full transition-all cursor-pointer border ${
                    isActive
                      ? "bg-[#99e600] text-[#09090b] border-[#bef264]"
                      : "bg-[#0c0c0e] text-zinc-300 border-[#27272a] hover:border-[#99e600] hover:text-[#99e600]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Information-Dense Layout: Full-Width Spotlight (01) + 2-Column Split (02, 03) */}
        <div className="flex flex-col gap-6">
          {spotlightProject && (
            <div
              data-archive-card
              className="bg-[#09090b] border border-[#1f1f23] hover:border-[#99e600] rounded-[6px] group transition-colors duration-300 overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left 5 Cols: Identity, Index & Atmospheric Backdrop (Compact, zero dead space) */}
              <div className="lg:col-span-5 bg-[#050507] p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#1f1f23] flex flex-col justify-between gap-6 relative overflow-hidden">
                <ProjectAtmosphere slug={spotlightProject.slug} />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="text-xs font-black tabular-nums px-2.5 py-1 rounded-[2px] bg-[#99e600] text-[#09090b]">
                    01
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-400">
                    Featured System
                  </span>
                </div>

                <div className="relative z-10 flex flex-col gap-2">
                  <Link
                    href={`/projects/${spotlightProject.slug}`}
                    className="group/title inline-flex items-center gap-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-white hover:text-[#99e600] transition-colors w-fit m-0"
                  >
                    <span>{spotlightProject.title}</span>
                    <LuArrowUpRight className="h-6 w-6 text-[#99e600] opacity-80 group-hover/title:opacity-100 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-all" />
                  </Link>
                  {spotlightProject.tagline && (
                    <p className="text-xs sm:text-sm font-semibold text-zinc-400 uppercase tracking-wider m-0">
                      {spotlightProject.tagline}
                    </p>
                  )}
                </div>
              </div>

              {/* Right 7 Cols: Description, Stack & Pill CTAs */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-4">
                  <div className="text-sm sm:text-base leading-relaxed text-[#d4d4d8] m-0">
                    <ReactMarkdown
                      components={{
                        strong: ({ node, ...props }) => (
                          <span
                            {...props}
                            className="inline box-decoration-clone font-bold text-xs sm:text-sm text-[#99e600] bg-[#84cc16]/10 border border-[#84cc16]/35 px-1.5 py-[1px] rounded-[2px] tabular-nums"
                          />
                        ),
                        p: ({ node, ...props }) => <span {...props} />,
                      }}
                    >
                      {spotlightProject.description}
                    </ReactMarkdown>
                  </div>

                  {spotlightProject.tech && spotlightProject.tech.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {spotlightProject.tech.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="bg-[#121215] border border-[#27272a] hover:border-[#99e600]/60 text-zinc-300 hover:text-[#99e600] text-xs font-medium px-3 py-1 rounded-full transition-colors cursor-default select-none"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Action Pills */}
                <div className="pt-5 border-t border-[#1f1f23] flex flex-wrap items-center gap-3">
                  {spotlightProject.slug && (
                    <Link
                      href={`/projects/${spotlightProject.slug}`}
                      className="group/btn relative overflow-hidden bg-gradient-to-r from-[#84cc16] via-[#99e600] to-[#a3e635] text-[#09090b] font-black text-xs sm:text-sm uppercase tracking-wider px-6 h-[44px] rounded-full inline-flex items-center justify-center gap-1.5 transition-all hover:-translate-y-0.5 border border-[#bef264]/70"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-halftone-node opacity-40"
                      />
                      <span className="relative z-10">Case Study</span>
                      <LuArrowUpRight className="relative z-10 h-4 w-4 stroke-[2.5] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </Link>
                  )}
                  {spotlightProject.github && (
                    <Link
                      href={spotlightProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#0c0c0e] hover:bg-[#141417] text-zinc-200 hover:text-[#99e600] border border-[#27272a] hover:border-[#99e600] font-semibold text-xs sm:text-sm px-5 h-[44px] rounded-full inline-flex items-center justify-center gap-2 transition-all"
                    >
                      <VscGithub className="h-4 w-4 text-[#99e600]" />
                      <span>Source Code</span>
                    </Link>
                  )}
                  {spotlightProject.live && (
                    <Link
                      href={spotlightProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#0c0c0e] hover:bg-[#141417] text-zinc-200 hover:text-[#99e600] border border-[#27272a] hover:border-[#99e600] font-semibold text-xs sm:text-sm px-5 h-[44px] rounded-full inline-flex items-center justify-center gap-2 transition-all"
                    >
                      <RxExternalLink className="h-4 w-4 text-[#99e600]" />
                      <span>Live Demo</span>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Secondary Projects: 2-Column Compact Editorial Cards */}
          {secondaryProjects.length > 0 && (
            <div
              className={`grid grid-cols-1 ${
                secondaryProjects.length > 1 ? "lg:grid-cols-2" : ""
              } gap-6`}
            >
              {secondaryProjects.map((project, idx) => {
                const projectNum = String(idx + 2).padStart(2, "0");

                return (
                  <div
                    key={project.slug}
                    data-archive-card
                    className="bg-[#09090b] border border-[#1f1f23] hover:border-[#99e600] rounded-[6px] group transition-colors duration-300 flex flex-col justify-between overflow-hidden"
                  >
                    {/* Compact Textured Title Header */}
                    <div className="bg-[#050507] p-6 sm:p-7 border-b border-[#1f1f23] relative overflow-hidden">
                      <ProjectAtmosphere slug={project.slug} />

                      <div className="relative z-10 flex items-center justify-between mb-4">
                        <span className="text-xs font-black tabular-nums px-2.5 py-0.5 rounded-[2px] bg-[#99e600] text-[#09090b]">
                          {projectNum}
                        </span>
                      </div>

                      <div className="relative z-10 flex flex-col gap-1.5">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="group/title inline-flex items-center gap-2 text-xl sm:text-2xl font-extrabold tracking-tight text-white hover:text-[#99e600] transition-colors w-fit m-0"
                        >
                          <span>{project.title}</span>
                          <LuArrowUpRight className="h-5 w-5 text-[#99e600] opacity-75 group-hover/title:opacity-100 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-all" />
                        </Link>
                        {project.tagline && (
                          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider m-0">
                            {project.tagline}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Content & Pill Actions */}
                    <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between gap-6">
                      <div className="flex flex-col gap-4">
                        <div className="text-sm sm:text-base leading-relaxed text-[#d4d4d8] m-0">
                          <ReactMarkdown
                            components={{
                              strong: ({ node, ...props }) => (
                                <span
                                  {...props}
                                  className="inline-flex items-center font-bold text-xs sm:text-sm text-[#99e600] bg-[#84cc16]/10 border border-[#84cc16]/35 px-2 py-0.5 rounded-[2px] tabular-nums mx-0.5"
                                />
                              ),
                              p: ({ node, ...props }) => <span {...props} />,
                            }}
                          >
                            {project.description}
                          </ReactMarkdown>
                        </div>

                        {project.tech && project.tech.length > 0 && (
                          <div className="flex flex-wrap gap-2 pt-1">
                            {project.tech.map((tech, tIdx) => (
                              <span
                                key={tIdx}
                                className="bg-[#121215] border border-[#27272a] hover:border-[#99e600]/60 text-zinc-300 hover:text-[#99e600] text-xs font-medium px-3 py-1 rounded-full transition-colors cursor-default select-none"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="pt-5 border-t border-[#1f1f23] flex flex-wrap items-center gap-3">
                        {project.slug && (
                          <Link
                            href={`/projects/${project.slug}`}
                            className="group/btn relative overflow-hidden bg-gradient-to-r from-[#84cc16] via-[#99e600] to-[#a3e635] text-[#09090b] font-black text-xs sm:text-sm uppercase tracking-wider px-5 h-[42px] rounded-full inline-flex items-center justify-center gap-1.5 transition-all hover:-translate-y-0.5 border border-[#bef264]/70"
                          >
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-halftone-node opacity-40"
                            />
                            <span className="relative z-10">Case Study</span>
                            <LuArrowUpRight className="relative z-10 h-4 w-4 stroke-[2.5] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                          </Link>
                        )}
                        {project.github && (
                          <Link
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#0c0c0e] hover:bg-[#141417] text-zinc-200 hover:text-[#99e600] border border-[#27272a] hover:border-[#99e600] font-semibold text-xs sm:text-sm px-5 h-[42px] rounded-full inline-flex items-center justify-center gap-2 transition-all"
                          >
                            <VscGithub className="h-4 w-4 text-[#99e600]" />
                            <span>Source Code</span>
                          </Link>
                        )}
                        {project.live && (
                          <Link
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#0c0c0e] hover:bg-[#141417] text-zinc-200 hover:text-[#99e600] border border-[#27272a] hover:border-[#99e600] font-semibold text-xs sm:text-sm px-5 h-[42px] rounded-full inline-flex items-center justify-center gap-2 transition-all"
                          >
                            <RxExternalLink className="h-4 w-4 text-[#99e600]" />
                            <span>Live Demo</span>
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
