"use client";

import { useState } from "react";
import { SparkleStar } from "@/components/motion/orbital-graphics";

type ScenarioKey = "grounded" | "fallback";

interface TraceStep {
  node: string;
  detail: string;
  latency: string;
  status: "pass" | "fallback";
}

const SCENARIOS: Record<
  ScenarioKey,
  {
    label: string;
    query: string;
    confidence: string;
    verdict: string;
    steps: TraceStep[];
  }
> = {
  grounded: {
    label: "Direct Vector + NLI Pass",
    query: "What was the top-5 recall gain from Hybrid RRF over pure vector search?",
    confidence: "94.2% Grounded",
    verdict: "Entailment Verified",
    steps: [
      {
        node: "Query Router",
        detail: "Classified as factual metric lookup across indexed docs",
        latency: "12 ms",
        status: "pass",
      },
      {
        node: "Hybrid RRF Search",
        detail: "Merged pgvector cosine + tsvector BM25 (k = 60)",
        latency: "38 ms",
        status: "pass",
      },
      {
        node: "Relevance Grader",
        detail: "Score 0.91 >= 0.70 threshold -> proceed to generation",
        latency: "64 ms",
        status: "pass",
      },
      {
        node: "Local NLI DeBERTa",
        detail: "ONNX cross-encoder entailment passed on all claims",
        latency: "41 ms",
        status: "pass",
      },
    ],
  },
  fallback: {
    label: "Low Relevance -> CRAG Fallback",
    query: "What are the latest 2026 SEC filing updates for this ticker?",
    confidence: "91.8% Grounded",
    verdict: "Web Fallback Triggered",
    steps: [
      {
        node: "Query Router",
        detail: "Detected temporal post-cutoff entity reference",
        latency: "14 ms",
        status: "pass",
      },
      {
        node: "Hybrid RRF Search",
        detail: "Retrieved 5 local chunks with low lexical overlap",
        latency: "35 ms",
        status: "pass",
      },
      {
        node: "Relevance Grader",
        detail: "Score 0.42 < 0.70 threshold -> rerouting to Tavily search",
        latency: "58 ms",
        status: "fallback",
      },
      {
        node: "Local NLI DeBERTa",
        detail: "Verified final answer claims against live web sources",
        latency: "43 ms",
        status: "pass",
      },
    ],
  },
};

export function AgentTraceSimulator() {
  const [scenario, setScenario] = useState<ScenarioKey>("grounded");
  const current = SCENARIOS[scenario];

  return (
    <div className="my-8 bg-[#09090b] text-white border border-[#27272a] rounded-[6px] p-5 sm:p-7 relative overflow-hidden not-prose">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-halftone-lime-dense halftone-fade-corner opacity-35"
      />

      <div className="relative z-10 flex flex-col gap-5">
        {/* Header + Interactive Scenario Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1f1f23] pb-4">
          <div className="flex items-center gap-2">
            <SparkleStar size={15} color="#99e600" />
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#99e600]">
              Execution Trace Walkthrough
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {(Object.keys(SCENARIOS) as ScenarioKey[]).map((key) => {
              const active = scenario === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setScenario(key)}
                  className={`text-xs font-bold px-3.5 py-1.5 rounded-full transition-all cursor-pointer border ${
                    active
                      ? "bg-[#99e600] text-[#09090b] border-[#bef264]"
                      : "bg-[#121215] text-zinc-300 border-[#27272a] hover:border-[#99e600] hover:text-[#99e600]"
                  }`}
                >
                  {SCENARIOS[key].label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Simulated Query + Verdict */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#121215] border border-[#27272a] rounded-[4px] px-4 py-3">
          <div className="text-xs sm:text-sm text-zinc-200 font-medium">
            <span className="text-zinc-500 font-bold uppercase tracking-wider mr-2">
              Query:
            </span>
            {current.query}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-black tabular-nums px-2.5 py-1 rounded-[2px] bg-[#99e600] text-[#09090b]">
              {current.confidence}
            </span>
          </div>
        </div>

        {/* Node Pipeline Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {current.steps.map((step, idx) => (
            <div
              key={step.node}
              className="bg-[#0c0c0e] border border-[#27272a] rounded-[4px] p-4 flex flex-col justify-between gap-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-black tabular-nums px-1.5 py-0.5 rounded-[2px] bg-[#141417] text-[#99e600]">
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-bold text-white">
                    {step.node}
                  </span>
                </div>
                <span
                  className={`text-xs font-bold tabular-nums ${
                    step.status === "fallback"
                      ? "text-amber-400"
                      : "text-[#99e600]"
                  }`}
                >
                  {step.latency}
                </span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed m-0">
                {step.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 flex items-center justify-between">
          <span>Status: {current.verdict}</span>
          <span>Zero LLM Judge Cost</span>
        </div>
      </div>
    </div>
  );
}
