"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AMI_CORPUS_BENCHMARKS,
  DATASET_DESCRIPTIONS,
  EXP1_ANNOTATED_MEETING,
  EXP2_ROBUSTNESS,
  EXP5_NOTSOFAR,
  EXTENDED_BENCHMARK_INSIGHTS,
  EXTENDED_T4_BENCHMARK,
} from "@/data/experimentsAndVerification";
import gsap from "gsap";
import { registerGsap, useReducedMotion, useStationReveal } from "../motion";
import { Readout, StationHeader } from "../ui";

type EvidenceTab = "t4" | "pilot" | "datasets";

const SHARED_MAX_DER = 50;
const PROBE_MAX_DER = 15;

export function Evidence() {
  const reduced = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const [tab, setTab] = useState<EvidenceTab>("t4");
  useStationReveal(root, reduced);

  useEffect(() => {
    if (reduced || !root.current) return;
    registerGsap();
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-bar]").forEach((bar) => {
        gsap.from(bar, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.7,
          ease: "expo.out",
        });
      });
    }, root);
    return () => context.revert();
  }, [reduced, tab]);

  const pilotRows = [
    {
      label: "AMI ES2005a · Nemotron-3",
      zeroCollarDER: AMI_CORPUS_BENCHMARKS[1].zeroCollarDER,
      collar250msDER: AMI_CORPUS_BENCHMARKS[1].collar250msDER,
      note: AMI_CORPUS_BENCHMARKS[1].runtime,
      tone: "signal" as const,
    },
    {
      label: "AMI ES2005a · Sherpa",
      zeroCollarDER: AMI_CORPUS_BENCHMARKS[0].zeroCollarDER,
      collar250msDER: AMI_CORPUS_BENCHMARKS[0].collar250msDER,
      note: AMI_CORPUS_BENCHMARKS[0].runtime,
      tone: "ink" as const,
    },
    {
      label: "AMI ES2002a · Sherpa (default)",
      zeroCollarDER: AMI_CORPUS_BENCHMARKS[2].zeroCollarDER,
      collar250msDER: AMI_CORPUS_BENCHMARKS[2].collar250msDER,
      note: AMI_CORPUS_BENCHMARKS[2].runtime,
      tone: "signal" as const,
    },
    {
      label: "AMI ES2002a · Nemotron-3",
      zeroCollarDER: AMI_CORPUS_BENCHMARKS[3].zeroCollarDER,
      collar250msDER: AMI_CORPUS_BENCHMARKS[3].collar250msDER,
      note: "missed quiet speech",
      tone: "ink" as const,
    },
    {
      label: "Annotated 30s · Learned model",
      zeroCollarDER: EXP1_ANNOTATED_MEETING[1].zeroCollarDER,
      collar250msDER: EXP1_ANNOTATED_MEETING[1].collar250msDER,
      note: "vs. 49.57% fallback",
      tone: "signal" as const,
    },
    {
      label: "NOTSOFAR 7-ch · Nemotron",
      zeroCollarDER: EXP5_NOTSOFAR[1].nemotronDER,
      collar250msDER: null,
      note: "vs. 26.61% Sherpa",
      tone: "signal" as const,
    },
  ];

  return (
    <section
      id="evidence"
      ref={root}
      className="wedge-pattern flex min-h-[100svh] flex-col justify-center border-b border-[var(--rule-strong)] bg-[var(--paper)] px-5 pb-10 pt-16 sm:px-8"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <StationHeader
          index="07"
          label="Evidence"
          title="Pipeline benchmark results"
          lede="Extended Tesla T4 comparison (3 h / large-v3 vs. WhisperX) and measured CPU pilot benchmarks. Lower DER and WER are better."
        />

        {/* 3 headline readouts */}
        <div className="mt-4 grid gap-3 sm:grid-cols-3" data-reveal>
          <div className="plate-paper px-4 py-2.5">
            <Readout
              label="T4 Throughput · 3 h large-v3"
              value="4×"
              unit="0.250 RTF · 45 min vs. 90 min WhisperX"
            />
          </div>
          <div className="plate-paper px-4 py-2.5">
            <Readout
              label="Annotated 30s · Strict DER"
              value="5.99%"
              unit="Down from 49.57% fallback (0.00% ±250 ms)"
            />
          </div>
          <div className="plate-paper px-4 py-2.5">
            <Readout
              label="Integration Verification"
              value="460 / 468"
              unit="Tests passed · 13 API routes · Dev UI OK"
            />
          </div>
        </div>

        {/* Simple tab switcher */}
        <div className="mt-4 flex flex-wrap gap-2" data-reveal>
          {(
            [
              { id: "t4", label: "T4 vs. WhisperX" },
              { id: "pilot", label: "CPU Pilot & Robustness" },
              { id: "datasets", label: "Datasets (6)" },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                  active
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]"
                    : "border-[var(--rule-strong)] bg-[var(--paper)] text-[var(--ink-2)] hover:border-[var(--ink)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Extended T4 vs WhisperX */}
        {tab === "t4" && (
          <div className="mt-4 grid gap-4 lg:grid-cols-12">
            <div className="plate-paper p-4 lg:col-span-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--rule-strong)] pb-2">
                <h3 className="display text-[clamp(1.2rem,1.9vw,1.5rem)] text-[var(--ink)]">
                  Extended Tesla T4 comparison
                </h3>
                <span className="mono-label text-[var(--muted)]">3 h · large-v3 · vs. WhisperX (published)</span>
              </div>

              <div className="mt-2 divide-y divide-[var(--rule)]">
                <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] gap-2 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[var(--muted)]">
                  <span>Metric / dataset</span>
                  <span className="text-right">Our pipeline</span>
                  <span className="text-right">WhisperX (pub.)</span>
                </div>
                {EXTENDED_T4_BENCHMARK.map((row) => (
                  <div
                    key={row.metric}
                    className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] items-baseline gap-2 py-1.5 text-[12.5px]"
                  >
                    <span className="text-[var(--ink-2)]">
                      {row.metric}
                      {row.direction ? (
                        <span className="ml-1 font-mono text-[10px] text-[var(--muted)]">{row.direction}</span>
                      ) : null}
                    </span>
                    <span
                      className={`mono-readout text-right ${
                        row.highlightOurs ? "font-semibold text-[var(--signal)]" : "font-medium text-[var(--ink)]"
                      }`}
                    >
                      {row.ours}
                    </span>
                    <span className="mono-readout text-right text-[var(--muted)]">{row.whisperX}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-4">
              <div className="plate-paper p-4">
                <p className="mono-label text-[var(--ink)]">Diarization Insights</p>
                <ul className="mt-2 space-y-1.5 text-[12px] leading-snug text-[var(--ink-2)]">
                  {EXTENDED_BENCHMARK_INSIGHTS.diarization.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="plate-paper p-4">
                <p className="mono-label text-[var(--ink)]">Additional Metrics</p>
                <ul className="mt-2 space-y-1.5 text-[12px] leading-snug text-[var(--ink-2)]">
                  {EXTENDED_BENCHMARK_INSIGHTS.additional.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="plate-paper p-4">
                <p className="mono-label text-[var(--ink)]">Integration Verification</p>
                <ul className="mt-2 space-y-1.5 text-[12px] leading-snug text-[var(--ink-2)]">
                  {EXTENDED_BENCHMARK_INSIGHTS.verification.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: CPU Pilot & Robustness */}
        {tab === "pilot" && (
          <div className="mt-4 grid gap-4 lg:grid-cols-12">
            <div className="plate-paper p-4 lg:col-span-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--rule-strong)] pb-2">
                <h3 className="display text-[clamp(1.2rem,1.9vw,1.5rem)] text-[var(--ink)]">
                  Measured CPU pilot diarization (0–50% DER)
                </h3>
                <span className="mono-label text-[var(--muted)]">lower is better</span>
              </div>

              <div className="hidden border-b border-[var(--rule)] py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--muted)] md:grid md:grid-cols-[minmax(0,1.35fr)_minmax(0,1.15fr)_72px_128px] md:gap-3">
                <span>Clip &amp; System</span>
                <span>Strict Error (0 ms)</span>
                <span className="text-right">±250 ms</span>
                <span className="text-right">Note</span>
              </div>

              <div className="divide-y divide-[var(--rule)]">
                {pilotRows.map((row) => (
                  <div
                    key={row.label}
                    className="grid items-center gap-1.5 py-2 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1.15fr)_72px_128px] md:gap-3"
                  >
                    <p
                      className={`truncate text-[12.5px] ${
                        row.tone === "signal" ? "font-semibold text-[var(--ink)]" : "text-[var(--ink-2)]"
                      }`}
                    >
                      {row.label}
                    </p>
                    <div className="flex items-center gap-2.5">
                      <div className="relative h-4 flex-1 bg-[rgba(20,22,26,0.06)]">
                        <div
                          data-bar
                          className="absolute inset-y-0.5 left-0"
                          style={{
                            width: `${Math.min(100, (row.zeroCollarDER / SHARED_MAX_DER) * 100).toFixed(2)}%`,
                            background: row.tone === "signal" ? "var(--signal)" : "var(--ink)",
                          }}
                        />
                      </div>
                      <span className="mono-readout w-[50px] shrink-0 text-right text-[12.5px] font-medium text-[var(--ink)]">
                        {row.zeroCollarDER.toFixed(2)}%
                      </span>
                    </div>
                    <span className="mono-readout text-right text-[12px] text-[var(--muted)]">
                      {row.collar250msDER !== null ? `${row.collar250msDER.toFixed(2)}%` : "—"}
                    </span>
                    <span className="mono-label text-right text-[9.5px] text-[var(--muted)]">{row.note}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="plate-paper p-4 lg:col-span-4">
              <div className="flex items-baseline justify-between gap-2 border-b border-[var(--rule)] pb-2">
                <h3 className="display text-[clamp(1.2rem,1.8vw,1.5rem)] text-[var(--ink)]">
                  Robustness probes
                </h3>
                <span className="mono-label text-[var(--muted)]">0–15% DER</span>
              </div>
              <div className="mt-3 space-y-3">
                {EXP2_ROBUSTNESS.map((probe) => (
                  <div key={probe.probe}>
                    <div className="mb-1 flex items-baseline justify-between gap-2">
                      <span className="text-[12px] text-[var(--ink-2)]">{probe.shortLabel}</span>
                      <span className="mono-readout shrink-0 text-[12.5px] font-medium text-[var(--ink)]">
                        {probe.der.toFixed(2)}%
                      </span>
                    </div>
                    <div className="relative h-3 bg-[rgba(20,22,26,0.06)]">
                      <div
                        data-bar
                        className="absolute inset-y-0.5 left-0 bg-[var(--signal-dim)]"
                        style={{ width: `${((probe.der / PROBE_MAX_DER) * 100).toFixed(2)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mono-label mt-4 border-t border-[var(--rule)] pt-2.5 text-[9.5px] text-[var(--muted)]">
                Sherpa stays default: Nemotron cut ES2005a error by 37.8% but missed quiet speech on ES2002a.
              </p>
            </div>
          </div>
        )}

        {/* Tab 3: Datasets */}
        {tab === "datasets" && (
          <div className="plate-paper mt-4 p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--rule-strong)] pb-2">
              <h3 className="display text-[clamp(1.2rem,1.9vw,1.5rem)] text-[var(--ink)]">
                Database &amp; dataset description
              </h3>
              <span className="mono-label text-[var(--muted)]">Pilot + expanded evaluation scenario</span>
            </div>

            <div className="mt-2 divide-y divide-[var(--rule)]">
              <div className="hidden grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,0.85fr)_minmax(0,1.35fr)] gap-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[var(--muted)] sm:grid">
                <span>Dataset / Recording</span>
                <span>Classes / Scope</span>
                <span>Instances / Duration</span>
                <span>Other Remarks</span>
              </div>
              {DATASET_DESCRIPTIONS.map((item) => (
                <div
                  key={item.dataset}
                  className="grid gap-1 py-2 text-[12px] sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,0.85fr)_minmax(0,1.35fr)] sm:items-baseline sm:gap-3"
                >
                  <span className="font-medium text-[var(--ink)]">{item.dataset}</span>
                  <span className="text-[var(--ink-2)]">{item.scope}</span>
                  <span className="mono-readout text-[11.5px] text-[var(--signal-dim)]">{item.duration}</span>
                  <span className="text-[var(--muted)]">{item.remarks}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
