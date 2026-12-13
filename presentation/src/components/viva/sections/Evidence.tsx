"use client";

import React, { useEffect, useRef } from "react";
import {
  EXP1_ANNOTATED_MEETING,
  EXP2_ROBUSTNESS,
  EXP5_NOTSOFAR,
} from "@/data/experimentsAndVerification";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { registerGsap, useReducedMotion, useStationReveal } from "../motion";
import { StationHeader } from "../ui";

function Track({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative h-7 flex-1 border-l border-[var(--rule-strong)] bg-[rgba(20,22,26,0.04)]">
      {[0, 25, 50, 75, 100].map((tick) => (
        <span
          key={tick}
          aria-hidden
          className="absolute inset-y-0 w-px bg-[var(--rule)]"
          style={{ left: `${tick}%` }}
        />
      ))}
      {children}
    </div>
  );
}

function Scale({ max, unit = "% DER" }: { max: number; unit?: string }) {
  return (
    <div className="mt-2 flex items-center justify-between border-t border-[var(--rule)] pt-1 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--muted)]">
      <span>0</span>
      <span>{max / 2}</span>
      <span>
        {max} {unit}
      </span>
    </div>
  );
}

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
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: { trigger: bar, start: "top 90%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-dot]").forEach((dot, index) => {
        gsap.from(dot, {
          scale: 0,
          duration: 0.6,
          delay: 0.25 + (index % 3) * 0.12,
          ease: "expo.out",
          scrollTrigger: { trigger: dot, start: "top 92%", once: true },
        });
      });
    }, root);
    return () => context.revert();
  }, [reduced]);

  const exp1Max = 52;
  const exp2Max = 12;
  const exp5Max = 50;

  return (
    <section
      id="evidence"
      ref={root}
      className="wedge-pattern flex min-h-[100svh] flex-col justify-center border-b border-[var(--rule-strong)] bg-[var(--paper)] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <StationHeader
          index="07"
          label="Evidence"
          title="What was actually measured"
          lede="Four small recordings, printed with their scope. DER measures speaker timing and attribution, never word accuracy."
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          <div className="plate-paper p-5 lg:col-span-7" data-reveal>
            <h3 className="display mt-1 text-[clamp(1.5rem,2.4vw,2rem)] text-[var(--ink)]">
              Diarization error, same reference
            </h3>
            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
              <p className="mono-label text-[var(--muted)]">Exp 1 · annotated meeting</p>
              <div className="flex items-center gap-4 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--muted)]">
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-2 w-4 bg-[var(--ink)]" aria-hidden /> 0 ms collar
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-3 w-[2px] bg-[var(--signal-dim)]" aria-hidden /> 250 ms
                </span>
              </div>
            </div>

            <div className="mt-5 space-y-6">
              {EXP1_ANNOTATED_MEETING.map((row, index) => (
                <div key={row.method}>
                  <div className="mb-1.5 flex items-baseline justify-between gap-3">
                    <p className="text-[12px] leading-none text-[var(--ink-2)]">{row.method}</p>
                    <p className="mono-readout text-[13px] text-[var(--ink)]">
                      {row.zeroCollarDER.toFixed(2)}
                      <span className="ml-1 text-[10px] text-[var(--muted)]">/ {row.collar250msDER.toFixed(2)}%</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Track>
                      <div
                        data-bar
                        className="absolute inset-y-[7px] left-0"
                        style={{
                          width: `${((row.zeroCollarDER / exp1Max) * 100).toFixed(2)}%`,
                          background: index === 0 ? "var(--ink)" : "var(--signal)",
                        }}
                      />
                      <div
                        data-dot
                        className="absolute top-1/2 h-4 w-[2px] -translate-y-1/2 bg-[var(--signal-dim)]"
                        style={{ left: `${((row.collar250msDER / exp1Max) * 100).toFixed(2)}%` }}
                        title={`250 ms collar: ${row.collar250msDER}%`}
                      />
                    </Track>
                    <span className="mono-label w-[40px] shrink-0 text-[var(--muted)]">
                      {index === 0 ? "BASE" : "OURS"}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <Scale max={52} />
            <p className="mono-label mt-2 text-[var(--muted)]">
              Scope · one annotated 30 s meeting, two speakers, overlap present · DER · lower is better
            </p>
          </div>

          <div className="plate-paper p-5 lg:col-span-5" data-reveal>
            <h3 className="display mt-1 text-[clamp(1.5rem,2.4vw,2rem)] text-[var(--ink)]">
              The number holds
            </h3>
            <p className="mono-label mt-2 text-[var(--muted)]">Exp 2 · robustness probes</p>
            <div className="mt-5 space-y-5">
              {EXP2_ROBUSTNESS.map((probe) => (
                <div key={probe.probe}>
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-[12px] leading-none text-[var(--ink-2)]">{probe.shortLabel}</p>
                    <p className="mono-readout text-[13px] text-[var(--ink)]">{probe.der.toFixed(2)}%</p>
                  </div>
                  <div className="mt-1.5 flex items-center">
                    <Track>
                      <div
                        className="absolute left-0 top-1/2 h-px bg-[var(--rule-strong)]"
                        style={{ width: `${((probe.der / exp2Max) * 100).toFixed(2)}%` }}
                      />
                      <div
                        data-dot
                        className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--paper)] bg-[var(--signal-dim)]"
                        style={{ left: `${((probe.der / exp2Max) * 100).toFixed(2)}%` }}
                      />
                    </Track>
                  </div>
                </div>
              ))}
            </div>
            <Scale max={12} />
            <p className="mono-label mt-2 text-[var(--muted)]">
              Scope · 30 s probes, two speaker labels · development inputs · DER %
            </p>
          </div>

          <div className="plate-paper p-5 lg:col-span-7" data-reveal>
            <h3 className="display mt-1 text-[clamp(1.5rem,2.4vw,2rem)] text-[var(--ink)]">
              Seven-channel mean
            </h3>
            <p className="mono-label mt-2 text-[var(--muted)]">Exp 5 · NOTSOFAR desktop check</p>
            <div className="mt-5 space-y-4">
              {[
                { label: "Nemotron · 7-ch mean", value: EXP5_NOTSOFAR[1].nemotronDER, detail: "9.91 on channel 0" },
                { label: "Sherpa · 7-ch mean", value: EXP5_NOTSOFAR[1].sherpaDER, detail: "18.87 on channel 0" },
                { label: "Single-speaker", value: EXP5_NOTSOFAR[1].singleSpeakerDER, detail: "same on both" },
              ].map((row, index) => (
                <div key={row.label} className="grid grid-cols-[150px_minmax(0,1fr)_52px] items-center gap-2">
                  <p className="text-[12px] leading-none text-[var(--ink-2)]">{row.label}</p>
                  <Track>
                    <div
                      data-bar
                      className="absolute inset-y-[7px] left-0"
                      style={{
                        width: `${((row.value / exp5Max) * 100).toFixed(2)}%`,
                        background: index === 0 ? "var(--signal)" : index === 1 ? "var(--ink)" : "var(--rule-strong)",
                      }}
                    />
                  </Track>
                  <p className="mono-readout text-right text-[12px] text-[var(--ink)]">{row.value.toFixed(2)}%</p>
                </div>
              ))}
            </div>
            <Scale max={50} />
            <p className="mono-label mt-2 text-[var(--muted)]">
              Scope · 10 s CSS desktop check · not an official submission · no WER or tcpWER claimed
            </p>
          </div>

          <div className="flex flex-col justify-between border border-[var(--rule-strong)] p-5 lg:col-span-5" data-reveal>
            <div>
              <p className="mono-label text-[var(--muted)]">How to read these</p>
              <ul className="mt-3 space-y-3">
                {[
                  "DER is timing and attribution error, not accuracy. It is never converted to WER.",
                  "The collar changes the number. Print it beside every value.",
                  "n is small: 30 s, 54.8 s, 10 s, two 150 s clips. These are scoped measurements.",
                ].map((line) => (
                  <li key={line} className="flex gap-2 text-[12.5px] leading-snug text-[var(--ink-2)]">
                    <span aria-hidden className="text-[var(--signal-dim)]">→</span>
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 border-t border-[var(--rule)] pt-3">
              <div className="flex items-baseline justify-between">
                <span className="mono-label text-[var(--muted)]">Test suite</span>
                <span className="mono-readout text-[13px] text-[var(--ink)]">460 / 468</span>
              </div>
              <p className="mt-1 text-[11.5px] text-[var(--muted)]">
                7 skipped, 1 known pre-existing failure · 13 API routes exercised
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
