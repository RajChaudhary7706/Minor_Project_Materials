"use client";

import React, { useRef } from "react";
import { useReducedMotion, useStationReveal } from "../motion";
import { StationHeader } from "../ui";

const HELD = [
  "End-to-end Unified Pipeline (DSP → 6-stage AI → 13-table SQLite)",
  "Skippable DSP for native Meet transcripts (.vtt/.json) & raw text",
  "Measured CPU diarization (Sherpa default + optional Nemotron-3)",
  "Evidence-linked RAG & cross-session knowledge graph",
  "Full-stack interfaces (FastAPI + connected React Web UI, CLI/TUI & DSP Viewers)",
];

const OPEN = [
  "Dense Overlap: gated separator (2/3 pass) limits bleed",
  "Acoustic Clustering: groups voices; names rely on cues",
  "Quiet Speech & Chunks: edge segments may clip in STT",
  "LLM Context & Drift: mitigated via chunking & citations",
];

const ROADMAP = [
  {
    group: "Evaluation",
    items: "Formal WER, speaker-attributed WER & extraction P/R/F1 on held-out human-annotated transcripts",
  },
  {
    group: "Streaming & OAuth",
    items: "Live meeting streaming, real-time incremental ingestion & Google Meet / Zoom OAuth bots",
  },
  {
    group: "Scale-up DB",
    items: "PostgreSQL + pgvector HNSW indexing for multi-tenant cloud retrieval beyond SQLite",
  },
  {
    group: "Privacy & auth",
    items: "Consent-based speaker registration, PII masking, access control, encryption & audit retention",
  },
];

export function Limits() {
  const reduced = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  useStationReveal(root, reduced);

  return (
    <section
      id="limits"
      ref={root}
      className="wedge-dark flex min-h-[100svh] flex-col justify-center border-b border-black/40 px-5 py-20 text-[var(--paper)] sm:px-8 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <StationHeader
          dark
          index="08"
          label="Pipeline limits"
          title="Delivered system & pipeline limits"
          lede="A completed end-to-end system with measured CPU benchmarks, durable SQLite persistence, and bounded signal/model limits."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div data-reveal className="border border-white/15 bg-[#0f1212]/92 p-5 sm:p-6">
            <p className="mb-4 flex items-center gap-2.5 font-mono text-[14px] font-semibold uppercase tracking-[0.14em] text-[var(--signal)] sm:text-[15px]">
              <span className="inline-block h-2 w-2 bg-[var(--signal)]" aria-hidden /> Held
            </p>
            <ul className="border-t border-white/20">
              {HELD.map((item) => (
                <li key={item} className="flex gap-3 border-b border-white/10 py-3 text-[15px] leading-relaxed text-white/90">
                  <span aria-hidden className="mt-0.5 text-[var(--signal)]">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal className="border border-white/15 bg-[#0f1212]/92 p-5 sm:p-6">
            <p className="mb-4 flex items-center gap-2.5 font-mono text-[14px] font-semibold uppercase tracking-[0.14em] text-[var(--amber-soft)] sm:text-[15px]">
              <span className="inline-block h-2 w-2 border border-[var(--amber-soft)]" aria-hidden /> Pipeline Limits
            </p>
            <ul className="border-t border-white/20">
              {OPEN.map((item) => {
                const [lead, rest] = item.split(": ");
                return (
                  <li key={item} className="flex gap-3 border-b border-white/10 py-3 text-[15px] leading-relaxed text-white/85">
                    <span aria-hidden className="mt-0.5 text-[var(--amber-soft)]">–</span>
                    <span>
                      <strong className="font-medium text-white">{lead}:</strong> {rest}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-8 border border-white/15 bg-[#0f1212]/92 p-5 sm:p-6" data-reveal>
          <div className="mb-4 border-b border-white/20 pb-2">
            <p className="font-mono text-[14px] font-semibold uppercase tracking-[0.14em] text-white/85 sm:text-[15px]">Potential extensions</p>
          </div>
          <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {ROADMAP.map((row, index) => (
              <div key={row.group}>
                <div className="flex items-baseline gap-2">
                  <span className="mono-readout text-[11px] text-[var(--signal)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="display text-[1.5rem] text-[var(--paper)]">{row.group}</h3>
                </div>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/75">{row.items}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
