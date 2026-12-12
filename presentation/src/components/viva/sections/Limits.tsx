"use client";

import React, { useRef } from "react";
import { useReducedMotion, useStationReveal } from "../motion";
import { StationHeader } from "../ui";

const HELD = [
  "Canonical DSP path with measured diarization error",
  "Timestamp-preserving clips and explicit overlap flags",
  "Six-stage AI pipeline behind typed contracts",
  "Utterance-to-edge evidence chain and update logic",
  "FastAPI, CLI, web workspace and DSP viewers",
];

const OPEN = [
  "Live DSP-to-AI adapter wiring in the active runtime",
  "Durable PostgreSQL + pgvector persistence",
  "Overlap source separation (confidence gate failed)",
  "WER, extraction P/R/F1 and citation recall on held-out data",
  "Frontend types still drift from backend fields",
  "Identity stays evidence-based, never certain",
];

const ROADMAP = [
  {
    group: "Integration",
    items: "src/integration adapters · DSP as first live stage · Meet and OAuth ingestion",
  },
  {
    group: "Persistence",
    items: "Port SQLite v1 · session DSP artifacts · PostgreSQL + pgvector HNSW",
  },
  {
    group: "Evaluation",
    items: "Independently annotated dataset · DER / JER / WER / SI-SDR · extraction precision and recall",
  },
  {
    group: "Privacy & deployment",
    items: "Consent and unknown-speaker rejection · PII masking · access control, retention, audit",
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
          label="Limits & next"
          title="What this is, and what it isn't"
          lede="The honest version is stronger than the inflated one: a working component prototype with real measurements and named gaps."
        />

        <div className="mt-10 grid gap-x-8 gap-y-6 md:grid-cols-2">
          <div data-reveal>
            <p className="mono-label mb-3 flex items-center gap-2 text-[var(--signal)]">
              <span className="inline-block h-1.5 w-1.5 bg-[var(--signal)]" aria-hidden /> Held
            </p>
            <ul className="border-t border-white/20">
              {HELD.map((item) => (
                <li key={item} className="flex gap-3 border-b border-white/10 py-2.5 text-[13.5px] leading-snug text-white/75">
                  <span aria-hidden className="text-[var(--signal)]">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <p className="mono-label mb-3 flex items-center gap-2 text-[var(--amber-soft)]">
              <span className="inline-block h-1.5 w-1.5 border border-[var(--amber-soft)]" aria-hidden /> Open
            </p>
            <ul className="border-t border-white/20">
              {OPEN.map((item) => (
                <li key={item} className="flex gap-3 border-b border-white/10 py-2.5 text-[13.5px] leading-snug text-white/60">
                  <span aria-hidden className="text-[var(--amber-soft)]">–</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12" data-reveal>
          <div className="mb-3 flex items-baseline justify-between border-b border-white/20 pb-2">
            <p className="mono-label text-white/60">Next, in four clusters</p>
            <p className="mono-label text-white/55">22 tracked items</p>
          </div>
          <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {ROADMAP.map((row, index) => (
              <div key={row.group}>
                <div className="flex items-baseline gap-2">
                  <span className="mono-readout text-[10px] text-[var(--signal)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="display text-[1.5rem] text-[var(--paper)]">{row.group}</h3>
                </div>
                <p className="mt-1.5 text-[12px] leading-snug text-white/55">{row.items}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
