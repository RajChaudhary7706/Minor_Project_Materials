"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ARCHITECTURE_NODES, MODULE_CONTRACTS } from "@/data/reportData";
import { registerGsap, useReducedMotion, useStationReveal } from "../motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { StationHeader, StatusTag } from "../ui";

type FlowStep = {
  area: "A" | "B" | "C" | "D" | "E";
  label: string;
  line: string;
};

const FLOW: FlowStep[] = [
  { area: "A", label: "Capture", line: "Meeting audio, a transcript, or a Google Meet artifact enters unchanged." },
  { area: "B", label: "Condition", line: "Mono, 16 kHz, DC removed, peak-normalised, anti-aliased on downsample." },
  { area: "B", label: "Diarize", line: "VAD, speaker embeddings, complete-linkage clustering, overlap flags." },
  { area: "C", label: "Transcribe", line: "Timestamped clips become speaker-attributed utterances." },
  { area: "C", label: "Verify", line: "A name is assigned only from evidence, never from a stray mention." },
  { area: "C", label: "Extract", line: "Facts, decisions, action items, owners, deadlines, stances." },
  { area: "C", label: "Remember", line: "NOVEL, REINFORCE, SUPERSEDE, CONTRADICT, ELABORATE, with an audit log." },
  { area: "C", label: "Summarise", line: "Session summary plus a rolling project summary." },
  { area: "D", label: "Retrieve", line: "Similarity × recency × status, then edge traversal." },
  { area: "E", label: "Answer", line: "Grounded answer with verbatim citations, or an explicit not-found." },
];

const AREA_NAME: Record<FlowStep["area"], string> = {
  A: "Input",
  B: "DSP",
  C: "AI",
  D: "Knowledge",
  E: "Interfaces",
};

const SHORT_NODE: Record<string, string> = {
  input: "INGEST",
  dsp: "DSP ENGINE",
  ai: "AI PIPELINE",
  storage: "KNOWLEDGE",
  interfaces: "INTERFACES",
};

export function Architecture() {
  const reduced = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const flowRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [selectedNode, setSelectedNode] = useState(ARCHITECTURE_NODES[1].id);
  useStationReveal(root, reduced);

  useEffect(() => {
    if (reduced || !flowRef.current) return;
    registerGsap();
    const trigger = ScrollTrigger.create({
      trigger: flowRef.current,
      start: "top 65%",
      end: "bottom 40%",
      onUpdate: (self) => {
        const next = Math.min(FLOW.length - 1, Math.floor(self.progress * FLOW.length));
        setActive(next);
        if (progressRef.current) {
          progressRef.current.style.setProperty("--flow", String(self.progress));
        }
      },
    });
    return () => trigger.kill();
  }, [reduced]);

  const node = useMemo(
    () => ARCHITECTURE_NODES.find((item) => item.id === selectedNode) ?? ARCHITECTURE_NODES[0],
    [selectedNode]
  );

  return (
    <section
      id="architecture"
      ref={root}
      className="wedge-pattern border-b border-[var(--rule-strong)] bg-[var(--foam-0)] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <StationHeader
          index="03"
          label="Architecture"
          title="Five areas, one signal"
          lede="The system is decoupled at two contracts, so the acoustic engine, the language pipeline and the knowledge store can be tested and replaced independently."
        />

        <div
          ref={flowRef}
          className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)]"
        >
          <div className="lg:sticky lg:top-24 lg:self-start" data-reveal>
            <div className="plate relative overflow-hidden p-5 sm:p-6">
              <h3 className="display text-[clamp(2rem,3.4vw,3rem)] text-[var(--paper)]">
                {FLOW[active].label}
              </h3>
              <div className="mono-label mt-2 flex items-center justify-between text-white/60">
                <span className="text-[var(--amber)]">
                  AREA {FLOW[active].area} · {AREA_NAME[FLOW[active].area].toUpperCase()}
                </span>
                <span className="text-[var(--signal)]">
                  {String(active + 1).padStart(2, "0")} / {FLOW.length}
                </span>
              </div>
              <p className="mt-3 min-h-[3.5em] max-w-[42ch] text-[14px] leading-relaxed text-white/65">
                {FLOW[active].line}
              </p>

              <div className="mt-6 border-t border-white/15 pt-4">
                <div className="mono-label mb-2 flex justify-between text-white/55">
                  <span>signal</span>
                  <span>knowledge</span>
                </div>
                <div className="relative h-8">
                  <div className="absolute inset-x-0 top-1/2 h-px bg-white/20" aria-hidden />
                  <div className="absolute inset-y-0 left-0 flex w-full items-center justify-between">
                    {FLOW.map((step, index) => (
                      <button
                        key={`${step.label}-${index}`}
                        type="button"
                        onClick={() => setActive(index)}
                        aria-label={`${step.label} (${AREA_NAME[step.area]})`}
                        className="relative z-10 flex h-8 w-8 items-center justify-center"
                      >
                        <span
                          className={`block h-2 w-2 border transition-colors ${
                            index <= active
                              ? "border-[var(--signal)] bg-[var(--signal)]"
                              : "border-white/40 bg-[var(--chamber-2)]"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {MODULE_CONTRACTS.map((contract) => (
                <div key={contract.name} className="plate-paper p-3">
                  <p className="mono-label text-[var(--muted)]">{contract.direction}</p>
                  <p className="mt-1 font-mono text-[12px] font-semibold text-[var(--ink)]">
                    {contract.name}
                  </p>
                  <p className="mt-1 text-[11.5px] leading-snug text-[var(--muted)]">
                    {contract.name === "AudioClipPayload"
                      ? "Timestamp-preserving clips, speaker labels and overlap flags. Live adapter wiring is still pending."
                      : "Units, edges, citations and change log. Active runtime persists to mock storage."}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div
              ref={progressRef}
              className="relative border-l border-[var(--rule-strong)] pl-5 sm:pl-7"
              style={{ ["--flow" as string]: 0 }}
            >
              <div
                className="absolute left-0 top-0 w-px origin-top bg-[var(--signal)]"
                style={{ height: "calc(var(--flow) * 100%)" }}
                aria-hidden
              />
              {FLOW.map((step, index) => {
                const isActive = index === active;
                return (
                  <button
                    key={`${step.label}-${index}`}
                    type="button"
                    onClick={() => setActive(index)}
                    data-reveal
                    className="group relative grid w-full grid-cols-[54px_minmax(0,1fr)_auto] items-baseline gap-3 border-b border-[var(--rule)] py-3 text-left last:border-b-0"
                  >
                    <span
                      className={`mono-readout text-[11px] ${
                        isActive ? "text-[var(--signal-dim)]" : "text-[var(--muted)]"
                      }`}
                    >
                      {step.area}·{String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`display text-[clamp(1.25rem,2vw,1.7rem)] transition-colors ${
                        isActive ? "text-[var(--ink)]" : "text-[var(--muted)] group-hover:text-[var(--ink)]"
                      }`}
                    >
                      {step.label}
                    </span>
                    <span
                      className={`mono-label ${
                        isActive ? "text-[var(--signal-dim)]" : "text-transparent"
                      }`}
                    >
                      active
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 plate-paper p-5" data-reveal>
              <h3 className="display text-[clamp(1.5rem,2.4vw,2.1rem)] text-[var(--ink)]">
                {node.title}
              </h3>
              <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                <p className="mono-label text-[var(--muted)]">
                  Area {node.area.split(".")[0]} · {node.area.split(".")[1]?.trim()}
                </p>
                <StatusTag status={node.status} />
              </div>
              <p className="mt-2 max-w-[64ch] text-[13.5px] leading-relaxed text-[var(--ink-2)]">
                {node.summary}
              </p>
              <ul className="mt-3 space-y-1.5">
                {node.details.map((detail) => (
                  <li key={detail} className="flex gap-2 text-[12.5px] leading-snug text-[var(--muted)]">
                    <span aria-hidden className="text-[var(--signal-dim)]">
                      +
                    </span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--rule)] pt-3">
                {ARCHITECTURE_NODES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedNode(item.id)}
                    className={`station-button ${
                      item.id === selectedNode ? "!text-[var(--ink)]" : ""
                    }`}
                    data-active={item.id === selectedNode}
                  >
                    {SHORT_NODE[item.id] ?? item.id}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
