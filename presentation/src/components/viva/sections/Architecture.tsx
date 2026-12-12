"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ARCHITECTURE_NODES, MODULE_CONTRACTS } from "@/data/reportData";
import {
  registerGsap,
  useMediaQuery,
  useReducedMotion,
  useStationReveal,
} from "../motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { StationHeader, StatusTag } from "../ui";

type FlowStep = {
  area: "A" | "B" | "C" | "D" | "E";
  label: string;
  line: string;
  points: string[];
};

const FLOW: FlowStep[] = [
  {
    area: "A",
    label: "Capture",
    line: "Meeting audio, a transcript, or a Google Meet artifact enters unchanged.",
    points: ["Raw WAV/media, Meet artifact, or text/JSON transcript", "Original recording preserved alongside processing copies"],
  },
  {
    area: "B",
    label: "Condition",
    line: "Mono, 16 kHz, DC removed, peak-normalised, anti-aliased on downsample.",
    points: ["DC offset removed; peak normalised to 0.95", "Anti-aliased polyphase resampling — normalising is not denoising"],
  },
  {
    area: "B",
    label: "Diarize",
    line: "VAD, speaker embeddings, complete-linkage clustering, overlap flags.",
    points: ["192-D/512-D embeddings, cosine-distance clustering", "Overlap kept as explicit uncertainty, never hidden"],
  },
  {
    area: "C",
    label: "Transcribe",
    line: "Timestamped clips become speaker-attributed utterances.",
    points: ["Whisper / Faster-Whisper or mock STT by provider", "Adjacent same-speaker turns stitched, timestamps kept"],
  },
  {
    area: "C",
    label: "Verify",
    line: "A name is assigned only from evidence, never from a stray mention.",
    points: ["Self-introductions, vocatives and profiles checked", "Unresolved labels stay anonymous (SPEAKER_00…)"],
  },
  {
    area: "C",
    label: "Extract",
    line: "Facts, decisions, action items, owners, deadlines, stances.",
    points: ["Typed content units with owner/deadline where supported", "Every unit carries its verbatim source utterance"],
  },
  {
    area: "C",
    label: "Remember",
    line: "NOVEL, REINFORCE, SUPERSEDE, CONTRADICT, ELABORATE, with an audit log.",
    points: ["New units classified against existing knowledge", "Immutable change_log records every update"],
  },
  {
    area: "C",
    label: "Summarise",
    line: "Session summary plus a rolling project summary.",
    points: ["Session: participants, decisions, open questions", "Project: status, milestones and open tasks, source-linked"],
  },
  {
    area: "D",
    label: "Retrieve",
    line: "Similarity × recency × status, then edge traversal.",
    points: ["Superseded records down-weighted (0.3), retracted dropped", "Edges followed to the decision that replaced another"],
  },
  {
    area: "E",
    label: "Answer",
    line: "Grounded answer with verbatim citations, or an explicit not-found.",
    points: ["Answer composed only from retrieved evidence", "No supporting evidence → explicit not-found, no guessing"],
  },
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

function StepDetail({ active }: { active: number }) {
  const step = FLOW[active];
  return (
    <div className="plate relative overflow-hidden p-4 sm:p-5">
      <div className="grid items-start gap-x-6 gap-y-2 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="display text-[clamp(1.6rem,3vw,2.4rem)] leading-none text-[var(--paper)]">
              {step.label}
            </h3>
            <span className="mono-readout text-[11px] text-[var(--signal)]">
              {String(active + 1).padStart(2, "0")} / {FLOW.length}
            </span>
          </div>
          <p className="mt-1.5 font-mono text-[10px] tracking-[0.14em] text-[var(--amber)]">
            AREA {step.area} · {AREA_NAME[step.area].toUpperCase()}
          </p>
        </div>
        <div>
          <p className="text-[13.5px] leading-relaxed text-white/80">{step.line}</p>
          <ul className="mt-1.5 space-y-1">
            {step.points.map((point) => (
              <li
                key={point}
                className="flex gap-2 text-[12px] leading-snug text-white/65"
              >
                <span aria-hidden className="text-[var(--signal)]">
                  +
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function StepRail({
  active,
  progress,
  smooth,
  onSelect,
}: {
  active: number;
  progress: number;
  smooth: boolean;
  onSelect: (index: number) => void;
}) {
  return (
    <div>
      <div className="mono-label flex justify-between text-[var(--muted)]">
        <span>Signal</span>
        <span>Knowledge</span>
      </div>
      <div className="relative mt-1 h-12">
        <div
          className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[var(--rule-strong)]"
          aria-hidden
        />
        <div
          className={`absolute left-0 top-1/2 h-[2px] -translate-y-1/2 bg-[var(--signal-dim)] ${
            smooth ? "transition-[width] duration-300 ease-out" : ""
          }`}
          style={{ width: `${progress * 100}%` }}
          aria-hidden
        />
        {FLOW.map((step, index) => (
          <button
            key={`${step.label}-${index}`}
            type="button"
            onClick={() => onSelect(index)}
            aria-label={`Step ${index + 1}: ${step.label} (${AREA_NAME[step.area]})`}
            aria-current={index === active ? "true" : undefined}
            className="absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
            style={{ left: `${(index / (FLOW.length - 1)) * 100}%` }}
          >
            <span
              className={`block border transition-colors ${
                index === active
                  ? "h-3 w-3 border-[var(--signal-dim)] bg-[var(--signal)]"
                  : index < active
                    ? "h-2.5 w-2.5 border-[var(--signal-dim)] bg-[var(--signal-dim)]"
                    : "h-2.5 w-2.5 border-[var(--rule-strong)] bg-[var(--paper)]"
              }`}
            />
          </button>
        ))}
      </div>
      <div className="relative mt-1 hidden h-9 sm:block" aria-hidden>
        {FLOW.map((step, index) => {
          const isActive = index === active;
          const isFirst = index === 0;
          const isLast = index === FLOW.length - 1;
          return (
            <span
              key={step.label}
              className={`absolute top-0 w-[84px] font-mono text-[9px] uppercase leading-tight tracking-[0.08em] ${
                isActive ? "font-semibold text-[var(--signal-dim)]" : "text-[var(--muted)]"
              } ${isFirst ? "text-left" : isLast ? "text-right" : "text-center"}`}
              style={
                isFirst
                  ? { left: 0 }
                  : isLast
                    ? { right: 0 }
                    : {
                        left: `${(index / (FLOW.length - 1)) * 100}%`,
                        transform: "translateX(-50%)",
                      }
              }
            >
              {step.label}
            </span>
          );
        })}
      </div>
    </div>
  );
}

const HEADER = {
  index: "03",
  label: "Architecture",
  title: "Five areas, one signal",
  lede: "The system is decoupled at two contracts, so the acoustic engine, the language pipeline and the knowledge store can be tested and replaced independently.",
};

export function Architecture() {
  const reduced = useReducedMotion();
  const desktop = useMediaQuery("(min-width: 1024px)");
  const root = useRef<HTMLElement>(null);
  const walkRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const prevActive = useRef(0);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [selectedNode, setSelectedNode] = useState(ARCHITECTURE_NODES[1].id);
  useStationReveal(root, reduced);

  const scrubMode = desktop && !reduced;
  const driftProgress = scrubMode ? progress : active / (FLOW.length - 1);

  useEffect(() => {
    if (!scrubMode || !walkRef.current) return;
    registerGsap();
    const trigger = ScrollTrigger.create({
      trigger: walkRef.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        setProgress(self.progress);
        const next = Math.min(
          FLOW.length - 1,
          Math.floor(self.progress * FLOW.length)
        );
        setActive((prev) => (prev === next ? prev : next));
      },
    });
    return () => trigger.kill();
  }, [scrubMode]);

  // The detail plate steps forward with the pipeline: advancing slides it in
  // from the right, going back slides it in from the left.
  useEffect(() => {
    const el = detailRef.current;
    if (!el || reduced) {
      prevActive.current = active;
      return;
    }
    const delta = active - prevActive.current;
    prevActive.current = active;
    if (delta === 0) return;
    registerGsap();
    gsap.fromTo(
      el,
      { x: 28 * Math.sign(delta), opacity: 0.35 },
      { x: 0, opacity: 1, duration: 0.5, ease: "expo.out", overwrite: "auto" }
    );
  }, [active, reduced]);

  const jumpTo = (index: number) => {
    const el = walkRef.current;
    if (!el) return;
    const top = window.scrollY + el.getBoundingClientRect().top;
    const scrollable = el.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: top + ((index + 0.5) / FLOW.length) * scrollable,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const node = useMemo(
    () => ARCHITECTURE_NODES.find((item) => item.id === selectedNode) ?? ARCHITECTURE_NODES[0],
    [selectedNode]
  );

  const contracts = (
    <div className="mt-8 grid gap-3 sm:grid-cols-2" data-reveal>
      {MODULE_CONTRACTS.map((contract) => (
        <div key={contract.name} className="plate-paper p-4">
          <p className="mono-label text-[var(--muted)]">{contract.direction}</p>
          <p className="mt-1 font-mono text-[13px] font-semibold text-[var(--ink)]">
            {contract.name}
          </p>
          <p className="mt-1 text-[12px] leading-snug text-[var(--muted)]">
            {contract.name === "AudioClipPayload"
              ? "Timestamp-preserving clips, speaker labels and overlap flags. Live adapter wiring is still pending."
              : "Units, edges, citations and change log. Active runtime persists to mock storage."}
          </p>
        </div>
      ))}
    </div>
  );

  const nodePanel = (
    <div className="plate-paper mt-4 p-5 sm:p-6" data-reveal>
      <h3 className="display text-[clamp(1.5rem,2.4vw,2.1rem)] text-[var(--ink)]">
        {node.title}
      </h3>
      <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
        <p className="mono-label text-[var(--muted)]">
          Area {node.area.split(".")[0]} · {node.area.split(".")[1]?.trim()}
        </p>
        <StatusTag status={node.status} />
      </div>
      <p className="mt-2 max-w-[72ch] text-[13.5px] leading-relaxed text-[var(--ink-2)]">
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
            className={`station-button min-h-[44px] ${
              item.id === selectedNode ? "!text-[var(--ink)]" : ""
            }`}
            data-active={item.id === selectedNode}
          >
            {SHORT_NODE[item.id] ?? item.id}
          </button>
        ))}
      </div>
    </div>
  );

  const detailBlock = (
    <div
      style={{ transform: `translateX(${driftProgress * 20}px)` }}
      className={scrubMode ? "" : "transition-transform duration-300 ease-out"}
    >
      <div ref={detailRef}>
        <StepDetail active={active} />
      </div>
    </div>
  );

  return (
    <section
      id="architecture"
      ref={root}
      className="wedge-pattern [background-attachment:fixed] border-b border-[var(--rule-strong)] bg-[var(--foam-0)] px-5 pb-20 pt-20 sm:px-8 sm:pb-28 sm:pt-28"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        {scrubMode ? (
          <>
            <div ref={walkRef} className="relative" style={{ height: "260vh" }}>
              <div className="sticky top-0 flex h-[100svh] flex-col pb-6 pt-[72px]">
                <StationHeader {...HEADER} />
                <div className="mt-5">{detailBlock}</div>
                <div className="mt-7" data-reveal>
                  <StepRail
                    active={active}
                    progress={progress}
                    smooth={false}
                    onSelect={jumpTo}
                  />
                </div>
                <p className="mono-label mt-5 text-center text-[var(--muted)] [@media(max-height:760px)]:hidden">
                  Scroll — the signal advances one step at a time
                </p>
              </div>
            </div>
            {contracts}
            {nodePanel}
          </>
        ) : (
          <>
            <StationHeader {...HEADER} />
            <div className="mt-5" data-reveal>
              {detailBlock}
              <div className="mt-6">
                <StepRail
                  active={active}
                  progress={active / (FLOW.length - 1)}
                  smooth
                  onSelect={setActive}
                />
              </div>
              <div
                className="-mx-5 mt-2 flex gap-1 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0"
                role="tablist"
                aria-label="Pipeline steps"
              >
                {FLOW.map((step, index) => (
                  <button
                    key={`${step.label}-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={index === active}
                    onClick={() => setActive(index)}
                    className="min-h-[44px] shrink-0 whitespace-nowrap px-2.5 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors"
                    style={{
                      color:
                        index === active ? "var(--signal-dim)" : "var(--muted)",
                      borderBottom:
                        index === active
                          ? "2px solid var(--signal-dim)"
                          : "2px solid transparent",
                    }}
                  >
                    {step.area}·{String(index + 1).padStart(2, "0")} {step.label}
                  </button>
                ))}
              </div>
            </div>
            {contracts}
            {nodePanel}
          </>
        )}
      </div>
    </section>
  );
}
