"use client";

import React, { useEffect, useRef } from "react";
import {
  AMI_CORPUS_BENCHMARKS,
  EXP1_ANNOTATED_MEETING,
  EXP2_ROBUSTNESS,
  EXP5_NOTSOFAR,
} from "@/data/experimentsAndVerification";
import gsap from "gsap";
import { registerGsap, useReducedMotion, useStationReveal } from "../motion";
import { Readout, StationHeader } from "../ui";

interface ScoreRow {
  group: string;
  system: string;
  zeroCollarDER: number;
  collar250msDER: number | null;
  note: string;
  tone: "signal" | "ink" | "muted";
}

const SHARED_MAX_DER = 50;
const PROBE_MAX_DER = 15;

export function Evidence() {
  const reduced = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  useStationReveal(root, reduced);

  useEffect(() => {
    if (reduced || !root.current) return;
    registerGsap();
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-bar]").forEach((bar) => {
        gsap.from(bar, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.9,
          ease: "expo.out",
          scrollTrigger: { trigger: bar, start: "top 90%", once: true },
        });
      });
    }, root);
    return () => context.revert();
  }, [reduced]);

  const rows: ScoreRow[] = [
    {
      group: "AMI ES2005a · 150 s, 4 spk",
      system: AMI_CORPUS_BENCHMARKS[1].system,
      zeroCollarDER: AMI_CORPUS_BENCHMARKS[1].zeroCollarDER,
      collar250msDER: AMI_CORPUS_BENCHMARKS[1].collar250msDER,
      note: AMI_CORPUS_BENCHMARKS[1].runtime,
      tone: "signal",
    },
    {
      group: "AMI ES2005a · 150 s, 4 spk",
      system: AMI_CORPUS_BENCHMARKS[0].system,
      zeroCollarDER: AMI_CORPUS_BENCHMARKS[0].zeroCollarDER,
      collar250msDER: AMI_CORPUS_BENCHMARKS[0].collar250msDER,
      note: AMI_CORPUS_BENCHMARKS[0].runtime,
      tone: "ink",
    },
    {
      group: "AMI ES2002a · 150 s, 4 spk",
      system: AMI_CORPUS_BENCHMARKS[2].system,
      zeroCollarDER: AMI_CORPUS_BENCHMARKS[2].zeroCollarDER,
      collar250msDER: AMI_CORPUS_BENCHMARKS[2].collar250msDER,
      note: AMI_CORPUS_BENCHMARKS[2].runtime,
      tone: "signal",
    },
    {
      group: "AMI ES2002a · 150 s, 4 spk",
      system: AMI_CORPUS_BENCHMARKS[3].system,
      zeroCollarDER: AMI_CORPUS_BENCHMARKS[3].zeroCollarDER,
      collar250msDER: AMI_CORPUS_BENCHMARKS[3].collar250msDER,
      note: "quiet-speech miss",
      tone: "ink",
    },
    {
      group: "Exp 1 · Annotated 30 s, 2 spk",
      system: EXP1_ANNOTATED_MEETING[1].method,
      zeroCollarDER: EXP1_ANNOTATED_MEETING[1].zeroCollarDER,
      collar250msDER: EXP1_ANNOTATED_MEETING[1].collar250msDER,
      note: "OURS",
      tone: "signal",
    },
    {
      group: "Exp 1 · Annotated 30 s, 2 spk",
      system: EXP1_ANNOTATED_MEETING[0].method,
      zeroCollarDER: EXP1_ANNOTATED_MEETING[0].zeroCollarDER,
      collar250msDER: EXP1_ANNOTATED_MEETING[0].collar250msDER,
      note: "BASELINE",
      tone: "muted",
    },
    {
      group: "Exp 5 · NOTSOFAR 10 s, 7-ch mean",
      system: "Nemotron · 7-ch mean",
      zeroCollarDER: EXP5_NOTSOFAR[1].nemotronDER,
      collar250msDER: null,
      note: "9.91% on ch 0",
      tone: "signal",
    },
    {
      group: "Exp 5 · NOTSOFAR 10 s, 7-ch mean",
      system: "Sherpa · 7-ch mean",
      zeroCollarDER: EXP5_NOTSOFAR[1].sherpaDER,
      collar250msDER: null,
      note: "18.87% on ch 0",
      tone: "ink",
    },
    {
      group: "Exp 5 · NOTSOFAR 10 s, 7-ch mean",
      system: "Single-speaker fallback",
      zeroCollarDER: EXP5_NOTSOFAR[1].singleSpeakerDER,
      collar250msDER: null,
      note: "floor",
      tone: "muted",
    },
  ];

  return (
    <section
      id="evidence"
      ref={root}
      className="wedge-pattern flex min-h-[100svh] flex-col justify-center border-b border-[var(--rule-strong)] bg-[var(--paper)] px-5 pb-8 pt-16 sm:px-8"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <StationHeader
          index="07"
          label="Evidence"
          title="Pipeline benchmark results"
          lede="Measured locally on CPU using our interval-exact, permutation-invariant scorer. Lower DER is better; DER measures speaker timing and attribution, never word accuracy."
        />

        {/* Compact headline readouts */}
        <div className="mt-4 grid gap-3 sm:grid-cols-3" data-reveal>
          <div className="plate-paper px-4 py-2.5">
            <Readout
              label="AMI ES2005a · Best DER"
              value={`${AMI_CORPUS_BENCHMARKS[1].zeroCollarDER.toFixed(2)}%`}
              unit="0 ms · 5.87 s CPU"
            />
          </div>
          <div className="plate-paper px-4 py-2.5">
            <Readout
              label="AMI ES2002a · Default Kept"
              value={`${AMI_CORPUS_BENCHMARKS[2].zeroCollarDER.toFixed(2)}%`}
              unit="Sherpa default"
            />
          </div>
          <div className="plate-paper px-4 py-2.5">
            <Readout
              label="Exp 1 · Learned Diarizer"
              value={`${EXP1_ANNOTATED_MEETING[1].zeroCollarDER.toFixed(2)}%`}
              unit="0.00% at ±250 ms"
            />
          </div>
        </div>

        {/* Main single-viewport 8/4 split */}
        <div className="mt-4 grid gap-4 lg:grid-cols-12">
          {/* Unified Diarization Scoreboard */}
          <div className="plate-paper p-4 lg:col-span-8" data-reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--rule-strong)] pb-2.5">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="display text-[clamp(1.25rem,2vw,1.6rem)] text-[var(--ink)]">
                  Diarization benchmarks (0–50% DER)
                </h3>
                <span className="mono-label text-[var(--muted)]">lower is better</span>
              </div>
              <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--muted)]">
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-2 w-3 bg-[var(--signal)]" aria-hidden /> Best in clip
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-2 w-3 bg-[var(--ink)]" aria-hidden /> Comparison
                </span>
              </div>
            </div>

            <div className="hidden border-b border-[var(--rule)] py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--muted)] md:grid md:grid-cols-[minmax(0,1.35fr)_minmax(0,1.15fr)_72px_128px] md:gap-3">
              <span>Clip &amp; System</span>
              <span>0 ms Collar DER</span>
              <span className="text-right">±250 ms</span>
              <span className="text-right">Runtime / Scope</span>
            </div>

            <div className="divide-y divide-[var(--rule)]">
              {rows.map((row, index) => {
                const showGroup = index === 0 || rows[index - 1].group !== row.group;
                const barColor =
                  row.tone === "signal"
                    ? "var(--signal)"
                    : row.tone === "ink"
                      ? "var(--ink)"
                      : "var(--rule-strong)";

                return (
                  <div key={`${row.group}-${row.system}`}>
                    {showGroup && (
                      <div className="bg-[var(--paper-2)] px-2 py-1 font-mono text-[9.5px] uppercase tracking-[0.13em] text-[var(--ink-2)]">
                        {row.group}
                      </div>
                    )}
                    <div className="grid items-center gap-1.5 py-1.5 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1.15fr)_72px_128px] md:gap-3">
                      <p
                        className={`truncate text-[12.5px] leading-snug ${
                          row.tone === "signal" ? "font-semibold text-[var(--ink)]" : "text-[var(--ink-2)]"
                        }`}
                        title={row.system}
                      >
                        {row.system}
                      </p>

                      <div className="flex items-center gap-2.5">
                        <div className="relative h-4 flex-1 bg-[rgba(20,22,26,0.06)]">
                          <div
                            data-bar
                            className="absolute inset-y-0.5 left-0"
                            style={{
                              width: `${Math.min(100, (row.zeroCollarDER / SHARED_MAX_DER) * 100).toFixed(2)}%`,
                              background: barColor,
                            }}
                          />
                        </div>
                        <span className="mono-readout w-[50px] shrink-0 text-right text-[12.5px] font-medium text-[var(--ink)]">
                          {row.zeroCollarDER.toFixed(2)}%
                        </span>
                      </div>

                      <div className="flex items-center justify-between md:block md:text-right">
                        <span className="mono-label text-[var(--muted)] md:hidden">±250 ms</span>
                        <span className="mono-readout text-[12px] text-[var(--muted)]">
                          {row.collar250msDER !== null ? `${row.collar250msDER.toFixed(2)}%` : "—"}
                        </span>
                      </div>

                      <div className="flex items-center justify-between md:block md:text-right">
                        <span className="mono-label text-[var(--muted)] md:hidden">Scope</span>
                        <span className="mono-label whitespace-nowrap text-[9.5px] text-[var(--muted)]">
                          {row.note}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column: Robustness Probes + Reading Guide */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <div className="plate-paper p-4" data-reveal>
              <div className="flex items-baseline justify-between gap-2 border-b border-[var(--rule)] pb-2">
                <h3 className="display text-[clamp(1.2rem,1.8vw,1.5rem)] text-[var(--ink)]">
                  Robustness probes
                </h3>
                <span className="mono-label text-[var(--muted)]">Exp 2 · 0–15%</span>
              </div>

              <div className="mt-3 space-y-2.5">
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
            </div>

            <div className="plate-paper flex flex-1 flex-col justify-between p-4" data-reveal>
              <div>
                <h3 className="display text-[clamp(1.2rem,1.8vw,1.5rem)] text-[var(--ink)]">
                  How to read these
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {[
                    "DER is speaker timing & attribution error, never WER.",
                    "Sherpa stays default: Nemotron cut ES2005a by 37.8% (5.87 s) but missed quiet speech on ES2002a (30.01% vs 26.87%).",
                    "Scoped clips (10 s, 30 s, two 150 s) — not full corpus claims.",
                  ].map((line) => (
                    <li key={line} className="flex gap-2 text-[12px] leading-snug text-[var(--ink-2)]">
                      <span aria-hidden className="font-mono text-[var(--signal-dim)]">
                        →
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mono-label mt-3 border-t border-[var(--rule)] pt-2 text-[9.5px] text-[var(--muted)]">
                NOTSOFAR 10 s: Nemotron 8.27–8.49% JER · 90.1–90.4% Overlap F1
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
