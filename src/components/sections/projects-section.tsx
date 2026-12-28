"use client";

import { useRef } from "react";
import Link from "next/link";
import { VscGithub } from "react-icons/vsc";
import { RxExternalLink } from "react-icons/rx";
import { LuArrowUpRight } from "react-icons/lu";
import ReactMarkdown from "react-markdown";
import { projectsData } from "@/lib/data";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import {
  MotionTicks,
  SparkleStar,
} from "@/components/motion/orbital-graphics";

type Project = (typeof projectsData)[0];

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-projects-header]", {
          y: 20,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });

        const rows = gsap.utils.toArray<HTMLElement>("[data-project-row]");
        rows.forEach((row) => {
          gsap.from(row, {
            y: 26,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: row,
              start: "top 86%",
              once: true,
            },
          });

          const num = row.querySelector("[data-project-num]");
          if (num) {
            gsap.fromTo(
              num,
              { y: -10 },
              {
                y: 10,
                ease: "none",
                scrollTrigger: {
                  trigger: row,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.6,
                },
              }
            );
          }
        });
      });

      return () => ScrollTrigger.getAll().forEach((t) => t.refresh());
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="w-full bg-[#000000] text-[#ffffff] py-[80px] px-6 md:px-12 relative overflow-hidden"
    >
      {/* Ambient Halftone & Orbital Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full bg-[#76b900]/[0.06] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[460px] h-[460px] bg-halftone-lime halftone-fade-corner opacity-30"
      />

      <div className="max-w-[1280px] mx-auto w-full relative z-10">
        {/* Section Header */}
        <div
          data-projects-header
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-12"
        >
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <SparkleStar
                size={18}
                color="#99e600"
                className="animate-sparkle shrink-0"
              />
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#99e600]">
                Selected Systems
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#ffffff] m-0">
              Featured Projects
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#a1a1aa] m-0 max-w-prose">
              Production multi-agent workflows, self-correcting RAG engines, and autonomous tool-calling systems.
            </p>
          </div>

          <Link
            href="/projects"
            className="text-xs sm:text-sm font-bold text-zinc-200 hover:text-[#09090b] bg-[#0c0c0e] hover:bg-[#99e600] border border-[#27272a] hover:border-[#99e600] px-5 py-2.5 rounded-full transition-all inline-flex items-center gap-1.5 shrink-0 uppercase tracking-wider group w-fit"
          >
            <span>All Projects Archive</span>
            <LuArrowUpRight className="h-4 w-4 text-[#99e600] group-hover:text-[#09090b] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </Link>
        </div>

        {/* Halftone & Orbital Showcase Cards */}
        <div className="flex flex-col gap-6">
          {projectsData.map((project: Project, index: number) => {
            const projectNum = String(index + 1).padStart(2, "0");
            return (
              <div
                key={index}
                data-project-row
                className="relative flex flex-col lg:flex-row items-stretch gap-6 lg:gap-10 p-6 sm:p-8 rounded-[6px] bg-[#09090b] border border-[#1f1f23] hover:border-[#99e600] transition-colors duration-300 group overflow-hidden"
              >
                {/* Halftone Corner Reveal + Orbital Ring */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 w-72 h-full bg-halftone-lime-dense halftone-fade-radial opacity-25 group-hover:opacity-65 transition-opacity duration-300"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-16 -bottom-16 w-52 h-52 rounded-full border border-[#99e600]/15 group-hover:border-[#99e600]/45 animate-orbit-slow transition-colors"
                />

                {/* Serial Watermark Column */}
                <div className="lg:w-[150px] shrink-0 flex lg:flex-col items-center lg:items-start justify-between relative z-10">
                  <span
                    data-project-num
                    className="text-6xl sm:text-7xl lg:text-8xl font-black tabular-nums tracking-tighter leading-none text-zinc-700 group-hover:text-[#99e600] transition-colors duration-300 select-none will-change-transform"
                  >
                    {projectNum}
                  </span>
                  <MotionTicks
                    color="#99e600"
                    className="scale-75 opacity-30 group-hover:opacity-90 transition-opacity"
                  />
                </div>

                {/* Content Block */}
                <div className="flex-1 flex flex-col justify-center gap-4 relative z-10">
                  <div className="flex flex-col gap-1.5">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group/title inline-flex items-center gap-2 text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-[#ffffff] hover:text-[#99e600] transition-colors w-fit m-0"
                    >
                      <span>{project.title}</span>
                      <LuArrowUpRight className="h-5 w-5 text-[#99e600] opacity-75 group-hover/title:opacity-100 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-all" />
                    </Link>
                    {project.tagline && (
                      <p className="text-xs sm:text-sm font-semibold text-[#a1a1aa] uppercase tracking-wider m-0">
                        {project.tagline}
                      </p>
                    )}
                  </div>

                  {/* Description with Electric-Lime Metric Chips */}
                  <div className="text-sm sm:text-base font-normal leading-relaxed text-[#d4d4d8] m-0 max-w-prose">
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
                      {project.description}
                    </ReactMarkdown>
                  </div>

                  {/* Tech Stack Chips */}
                  {project.tech && project.tech.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-1">
                      {project.tech.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="bg-[#121215] border border-[#27272a] hover:border-[#99e600]/60 text-[#d4d4d8] hover:text-[#99e600] text-xs font-medium tracking-wide px-3 py-1 rounded-full transition-colors cursor-default select-none"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Actions Block (Pill CTAs) */}
                <div className="lg:w-[210px] shrink-0 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-stretch gap-3 mt-2 lg:mt-0 justify-center relative z-10">
                  {project.slug && (
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group/btn relative overflow-hidden bg-gradient-to-r from-[#84cc16] via-[#99e600] to-[#a3e635] text-[#09090b] font-black text-xs sm:text-sm uppercase tracking-wider px-5 h-[44px] rounded-full inline-flex items-center justify-center gap-1.5 transition-all hover:-translate-y-0.5 border border-[#bef264]/70 w-full sm:w-auto lg:w-full shrink-0"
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
                      className="bg-[#0c0c0e] hover:bg-[#141417] text-[#ffffff] border border-[#27272a] hover:border-[#99e600] hover:text-[#99e600] font-semibold text-xs sm:text-sm px-5 h-[42px] rounded-full inline-flex items-center justify-center gap-2 transition-all w-full sm:w-auto lg:w-full shrink-0"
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
                      className="bg-[#0c0c0e] hover:bg-[#141417] text-[#ffffff] border border-[#27272a] hover:border-[#99e600] hover:text-[#99e600] font-semibold text-xs sm:text-sm px-5 h-[42px] rounded-full inline-flex items-center justify-center gap-2 transition-all w-full sm:w-auto lg:w-full shrink-0"
                    >
                      <RxExternalLink className="h-4 w-4 text-[#99e600]" />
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
