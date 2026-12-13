"use client";

import React, { useRef } from "react";
import { MATH_MODELS } from "@/data/reportData";
import { StationHeader } from "../ui";
import { useReducedMotion, useStationReveal } from "../motion";

const FAILURES = [
  {
    index: "A",
    title: "No speaker",
    claim: "A plain transcript shows what was said, never who said it.",
    answer: "Acoustic diarization + conversational identity verification from dialogue cues, not guesswork.",
  },
  {
    index: "B",
    title: "No evidence",
    claim: "AI summaries often hallucinate or drift away from the original words.",
    answer: "Every fact, decision, and task keeps its exact timestamp, speaker, and verbatim quote.",
  },
  {
    index: "C",
    title: "No memory",
    claim: "Each meeting starts from zero, and old decisions never retire.",
    answer: "A persistent knowledge graph (REINFORCE, SUPERSEDE, CONTRADICT) with an immutable audit log.",
  },
];

export function Problem() {
  const reduced = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  useStationReveal(root, reduced);
  const mixture = MATH_MODELS[0];

  return (
    <section
      id="problem"
      ref={root}
      className="wedge-pattern flex min-h-[100svh] flex-col justify-center border-b border-[var(--rule-strong)] bg-[var(--paper)] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <StationHeader
          index="02"
          label="Problem"
          title="A meeting is a mixture"
          lede="One microphone records every voice at once. Flattening that into text throws away who spoke, when, and how sure we are."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="plate relative overflow-hidden p-5 sm:p-7" data-reveal>
            <div className="mono-label mb-5 flex items-center justify-between text-white/60">
              <span>single-microphone mixture</span>
              <span>K sources + noise</span>
            </div>
            <p className="mono-readout text-[clamp(1.15rem,2.4vw,1.7rem)] leading-relaxed text-[var(--paper)]">
              {mixture.formula}
            </p>
            <div className="mt-6 space-y-3 border-t border-white/15 pt-4">
              {mixture.variables.map((variable) => (
                <div key={variable.symbol} className="grid grid-cols-[72px_1fr] gap-3">
                  <span className="mono-readout text-[12px] text-[var(--signal)]">
                    {variable.symbol}
                  </span>
                  <span className="text-[12.5px] leading-snug text-white/60">
                    {variable.meaning}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-3 border-t border-white/15 pt-4">
              <div className="relative h-6 flex-1">
                <span className="absolute inset-y-0 left-[4%] w-[58%] [background:color-mix(in_srgb,var(--signal)_30%,transparent)]" />
                <span className="absolute inset-y-0 left-[38%] w-[46%] [background:color-mix(in_srgb,var(--amber)_35%,transparent)]" />
                <span className="absolute inset-y-0 left-[66%] w-[26%] bg-white/20" />
              </div>
              <span className="mono-label shrink-0 text-white/55">overlap</span>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6">
            {FAILURES.map((failure) => (
              <div
                key={failure.index}
                className="grid grid-cols-[34px_minmax(0,1fr)] gap-4 border-b border-[var(--rule)] pb-5 last:border-b-0"
                data-reveal
              >
                <span className="mono-readout pt-1 text-[12px] text-[var(--muted)]">
                  {failure.index}
                </span>
                <div>
                  <h3 className="display text-[clamp(1.5rem,2.4vw,2rem)] text-[var(--ink)]">
                    {failure.title}
                  </h3>
                  <p className="mt-1 text-[14px] leading-snug text-[var(--ink-2)]">
                    {failure.claim}
                  </p>
                  <p className="mt-2 flex gap-2 text-[13px] leading-snug text-[var(--signal-dim)]">
                    <span aria-hidden className="pt-[2px]">
                      →
                    </span>
                    <span>{failure.answer}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
