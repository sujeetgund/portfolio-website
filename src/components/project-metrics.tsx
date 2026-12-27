import React from "react";
import { SparkleStar } from "@/components/motion/orbital-graphics";

export interface MetricItem {
  value: string;
  label: string;
  description: string;
}

interface ProjectMetricsProps {
  metrics: MetricItem[];
}

export function ProjectMetrics({ metrics }: ProjectMetricsProps) {
  if (!metrics || metrics.length === 0) return null;

  return (
    <div className="my-10 w-full">
      <div className="flex items-center gap-2 mb-2">
        <SparkleStar size={16} color="#76b900" className="animate-sparkle" />
        <span className="text-xs font-extrabold uppercase tracking-widest text-[#5a8d00]">
          Benchmarks
        </span>
      </div>
      <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1a1a1a] mb-6 m-0">
        Empirical Performance Metrics
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {metrics.map((metric, idx) => (
          <div
            key={idx}
            className="flex flex-col p-6 bg-[#09090b] text-[#ffffff] rounded-[6px] border border-[#27272a] hover:border-[#99e600] transition-colors group relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-halftone-lime-dense halftone-fade-corner opacity-45 group-hover:opacity-80 transition-opacity duration-300"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -bottom-10 w-32 h-32 rounded-full border border-[#99e600]/20 group-hover:border-[#99e600]/45 transition-colors"
            />
            <div className="relative z-10 text-3xl sm:text-4xl font-black text-[#99e600] leading-none mb-2 tracking-tight tabular-nums">
              {metric.value}
            </div>
            <div className="relative z-10 text-base font-bold text-[#ffffff] mb-1.5">
              {metric.label}
            </div>
            <p className="relative z-10 text-sm leading-relaxed text-zinc-400 m-0">
              {metric.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
