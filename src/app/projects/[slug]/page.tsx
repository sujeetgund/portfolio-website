import fs from "fs";
import path from "path";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { LuArrowUpRight } from "react-icons/lu";
import { VscGithub } from "react-icons/vsc";
import { RxExternalLink } from "react-icons/rx";
import ReactMarkdown from "react-markdown";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeHighlight from "rehype-highlight";
import rehypeKatex from "rehype-katex";
import { MermaidDiagram } from "@/components/ui/mermaid-diagram";
import matter from "gray-matter";
import "highlight.js/styles/github-dark.css";
import "katex/dist/katex.min.css";

import { buildProjectMetadata } from "@/lib/site-metadata";
import type { Metadata } from "next";
import { projectsData } from "@/lib/data";
import { ProjectMetrics } from "@/components/project-metrics";
import { ZoomableImage } from "@/components/ui/zoomable-image";
import { SparkleStar } from "@/components/motion/orbital-graphics";
import { Footer } from "@/components/layout/footer";
import { AgentTraceSimulator } from "@/components/mdx/agent-trace-simulator";
import { TechCallout } from "@/components/mdx/tech-callout";

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  const project = projectsData.find((p) => p.slug === slug);
  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return buildProjectMetadata({
    title: project.title,
    description: project.description,
    slug: slug,
    tech: project.tech,
  });
}

const extractText = (node: any): string => {
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (node && typeof node === "object" && "props" in node) {
    return extractText(node.props.children);
  }
  return "";
};

const components = {
  h2: (props: any) => (
    <h2
      className="text-xl sm:text-2xl md:text-[26px] font-bold mt-10 mb-4 text-[#1a1a1a] tracking-tight border-b border-[#e5e5e5] pb-3"
      {...props}
    />
  ),
  h3: (props: any) => (
    <h3 className="text-lg sm:text-xl font-bold mt-8 mb-3 text-[#1a1a1a] tracking-tight" {...props} />
  ),
  p: (props: any) => (
    <p className="text-base leading-relaxed text-[#333333] mb-6" {...props} />
  ),
  ul: (props: any) => (
    <ul
      className="list-disc pl-6 mb-6 text-base leading-relaxed text-[#333333] space-y-2"
      {...props}
    />
  ),
  ol: (props: any) => (
    <ol
      className="list-decimal pl-6 mb-6 text-base leading-relaxed text-[#333333] space-y-2"
      {...props}
    />
  ),
  li: (props: any) => <li className="mb-1" {...props} />,
  a: (props: any) => (
    <a
      className="text-[#0046a4] hover:text-[#002f6c] font-semibold underline decoration-[#0046a4]/30 hover:decoration-[#0046a4] transition-all"
      {...props}
    />
  ),
  strong: (props: any) => (
    <strong className="font-bold text-[#1a1a1a]" {...props} />
  ),
  blockquote: (props: any) => (
    <blockquote
      className="my-6 border-l-4 border-[#76b900] bg-[#f7fee7] px-5 py-3.5 rounded-r-[4px] text-[#1a1a1a] italic leading-[1.6] [&_p]:m-0 [&_p]:mb-0 [&_p]:p-0"
      {...props}
    />
  ),
  img: (props: any) => <ZoomableImage src={props.src} alt={props.alt} />,
  table: (props: any) => (
    <div className="my-8 overflow-x-auto rounded-[6px] border border-[#d4d4d8]">
      <table
        className="w-full text-left text-sm border-collapse bg-[#ffffff]"
        {...props}
      />
    </div>
  ),
  thead: (props: any) => (
    <thead
      className="bg-[#09090b] text-[#99e600] font-bold uppercase tracking-wider text-xs"
      {...props}
    />
  ),
  tbody: (props: any) => (
    <tbody className="divide-y divide-[#e4e4e7]" {...props} />
  ),
  tr: (props: any) => (
    <tr className="hover:bg-[#f7fee7]/50 transition-colors" {...props} />
  ),
  th: (props: any) => (
    <th
      className="px-5 py-3.5 text-[#99e600] font-bold border-b border-[#27272a]"
      {...props}
    />
  ),
  td: (props: any) => (
    <td className="px-5 py-4 text-[#27272a] leading-relaxed" {...props} />
  ),
  pre: (props: any) => (
    <pre
      className="bg-[#09090b] text-[#ffffff] p-4 sm:p-5 rounded-[6px] overflow-x-auto mb-6 text-xs sm:text-sm border border-[#27272a] font-mono"
      {...props}
    />
  ),
  code: ({ node, className, children, ...props }: any) => {
    const match = /language-(\w+)/.exec(className || "");
    const isBlock =
      match ||
      node?.parent?.tagName === "pre" ||
      String(children).includes("\n");

    if (match && match[1] === "mermaid") {
      const chartCode = extractText(children).replace(/\n$/, "");
      return <MermaidDiagram chart={chartCode} />;
    }

    if (isBlock) {
      return (
        <code className={className} {...props}>
          {children}
        </code>
      );
    }

    return (
      <code
        className="bg-[#f0f4eb] text-[#2b4c03] font-body font-semibold text-xs sm:text-sm px-2 py-0.5 rounded-[3px] border border-[#d2e8b8] inline-block my-0.5"
        {...props}
      >
        {children}
      </code>
    );
  },
};

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // Fix for Next.js 15: params is now a Promise
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  const projectIndex = projectsData.findIndex((p) => p.slug === slug);
  const project = projectsData[projectIndex];
  if (!project) {
    notFound();
  }
  const projectNum = String(projectIndex + 1).padStart(2, "0");
  const nextProject = projectsData[(projectIndex + 1) % projectsData.length];

  const filePath = path.join(
    process.cwd(),
    "src/content/projects",
    `${slug}.mdx`,
  );
  let fileContent = "";
  try {
    fileContent = fs.readFileSync(filePath, "utf-8");
  } catch (error) {
    // MDX file is optional now, just catch error
  }

  const { content: mdxSource, data: frontmatterData } = matter(fileContent);

  return (
    <div className="w-full bg-[#fafaf5] min-h-screen text-[#1a1a1a] relative">
      {/* Halftone & Orbital Dark Case Study Header */}
      <header className="w-full bg-[#000000] text-[#ffffff] py-12 sm:py-16 md:py-[84px] px-4 sm:px-6 md:px-12 border-b border-[#1f1f23] relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full bg-[#76b900]/[0.08] blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 w-full md:w-[55%] h-full bg-halftone-lime halftone-fade-corner opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute -right-24 -bottom-24 w-80 h-80 rounded-full border border-[#99e600]/20"
        />

        <div className="max-w-[860px] mx-auto w-full flex flex-col items-start relative z-10">
          <div className="flex items-center justify-between w-full gap-4 mb-8 sm:mb-10">
            <Link
              href="/projects"
              className="text-zinc-200 hover:text-[#09090b] bg-[#0c0c0e] hover:bg-[#99e600] border border-[#27272a] hover:border-[#99e600] text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 px-4 py-2 rounded-full transition-all group"
            >
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              <span>All Projects</span>
            </Link>

            <span className="text-xs font-black tabular-nums px-2.5 py-1 rounded-[2px] bg-[#99e600] text-[#09090b]">
              CASE STUDY · {projectNum}
            </span>
          </div>

          <div className="flex items-center gap-2 mb-2">
            <SparkleStar size={16} color="#99e600" className="animate-sparkle" />
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#99e600]">
              Architecture &amp; Engineering
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-3 m-0">
            {project.title}
          </h1>

          {project.tagline && (
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-5 m-0">
              {project.tagline}
            </p>
          )}

          <div className="text-base sm:text-lg leading-relaxed text-zinc-300 mb-6 max-w-prose">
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

          {/* Tech Stack Pills inside Hero */}
          {project.tech && project.tech.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-7">
              {project.tech.map((tech: string, index: number) => (
                <span
                  key={index}
                  className="bg-[#0c0c0e] border border-[#27272a] text-zinc-300 text-xs font-medium px-3 py-1 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-3 items-center">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#0c0c0e] text-zinc-200 hover:text-[#99e600] border border-[#27272a] hover:border-[#99e600] text-xs sm:text-sm font-semibold px-5 h-[44px] rounded-full transition-all inline-flex items-center justify-center gap-2"
              >
                <VscGithub className="h-4 w-4 text-[#99e600]" />
                <span>Source Code</span>
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn relative overflow-hidden bg-gradient-to-r from-[#84cc16] via-[#99e600] to-[#a3e635] text-[#09090b] text-xs sm:text-sm font-black uppercase tracking-wider px-6 h-[44px] rounded-full transition-all inline-flex items-center justify-center gap-2 border border-[#bef264]/70"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-halftone-node opacity-40"
                />
                <RxExternalLink className="relative z-10 h-4 w-4" />
                <span className="relative z-10">Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Warm Paper-Grain Reading Body */}
      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-paper-grain"
        />
        <div className="max-w-[860px] mx-auto w-full px-4 sm:px-6 py-10 sm:py-14 md:py-[72px] relative z-10">
          {/* Stats Component */}
          {frontmatterData && frontmatterData.stats && (
            <ProjectMetrics metrics={frontmatterData.stats} />
          )}

          <article className="prose prose-lg max-w-none">
            <MDXRemote
              source={mdxSource}
              options={{
                mdxOptions: {
                  remarkPlugins: [remarkGfm, remarkMath],
                  rehypePlugins: [rehypeHighlight, rehypeKatex],
                },
              }}
              components={{
                ...components,
                AgentTraceSimulator,
                TechCallout,
              }}
            />
          </article>

          {/* Next Case Study Navigation Card */}
          {nextProject && nextProject.slug !== project.slug && (
            <div className="mt-16 pt-10 border-t border-[#e4e4dc]">
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-8 bg-[#09090b] text-white border border-[#27272a] hover:border-[#99e600] rounded-[6px] relative overflow-hidden transition-colors"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-halftone-lime-dense halftone-fade-corner opacity-40 group-hover:opacity-75 transition-opacity"
                />
                <div className="relative z-10 flex flex-col gap-1">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#99e600]">
                    Next Case Study
                  </span>
                  <span className="text-xl sm:text-2xl font-extrabold tracking-tight group-hover:text-[#99e600] transition-colors">
                    {nextProject.title}
                  </span>
                  {nextProject.tagline && (
                    <span className="text-xs text-zinc-400 uppercase tracking-wider">
                      {nextProject.tagline}
                    </span>
                  )}
                </div>
                <span className="relative z-10 inline-flex items-center gap-2 bg-[#99e600] text-[#09090b] font-black text-xs uppercase tracking-wider px-5 h-[40px] rounded-full w-fit shrink-0">
                  <span>Read</span>
                  <LuArrowUpRight className="h-4 w-4 stroke-[2.5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </Link>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
