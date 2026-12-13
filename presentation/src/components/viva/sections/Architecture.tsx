"use client";

import React, { useEffect, useRef, useState } from "react";
import { ARCHITECTURE_NODES, MODULE_CONTRACTS } from "@/data/reportData";
import {
  registerGsap,
  useMediaQuery,
  useReducedMotion,
  useStationReveal,
} from "../motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { StatusTag } from "../ui";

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
    line: "Dual entry: raw audio enters DSP, while Meet transcripts (.vtt/.json) or text skip DSP & STT.",
    points: ["Raw WAV/media preserved unmodified alongside processing copies", "Native Meet .vtt/.json or text bypasses acoustic DSP & STT"],
  },
  {
    area: "B",
    label: "Condition",
    line: "Mono, 16 kHz, DC removed, peak-normalised (0.95), anti-aliased on downsample.",
    points: ["DC offset removed; peak normalised to 0.95", "Anti-aliased polyphase resampling — normalising is not denoising"],
  },
  {
    area: "B",
    label: "Diarize",
    line: "Sherpa (pyannote 3.0 + TitaNet) or optional Nemotron-3, plus explicit overlap flags.",
    points: ["Anonymous labels (SPEAKER_00…); never guesses real names", "Overlap intervals flagged (is_overlap = True) and clips cut"],
  },
  {
    area: "C",
    label: "Transcribe",
    line: "Timestamped clips become utterances (cached by audio SHA-256), or native text is parsed.",
    points: ["Whisper / Faster-Whisper / cloud STT with SHA-256 audio cache", "Adjacent same-speaker turns stitched, timestamps preserved"],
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
    line: "Lexical, keyword, entity & intent scoring weighted by status, then edge traversal.",
    points: ["ACTIVE = 1.0, FLAGGED = 0.70, SUPERSEDED = 0.35, RETRACTED = 0.0", "Edges followed to the decision that replaced another"],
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

const AREA_TO_NODE: Record<FlowStep["area"], string> = {
  A: "input",
  B: "dsp",
  C: "ai",
  D: "storage",
  E: "interfaces",
};

const NODE_FIRST_STEP: Record<string, number> = {
  input: 0,
  dsp: 1,
  ai: 3,
  storage: 8,
  interfaces: 9,
};

function StepVisual({ active }: { active: number }) {
  const step = FLOW[active];
  const caption: Record<number, string> = {
    0: "RAW SOURCE → PRESERVED + WORKING COPY",
    1: "DC OFFSET + GAIN → 16 KHZ MONO NORMALISED",
    2: "VAD + CLUSTERING → SPEAKER TRACKS + OVERLAP",
    3: "AUDIOCLIPPAYLOAD → TIMESTAMPED UTTERANCES",
    4: "EVIDENCE CHECK → VERIFIED NAME OR ANONYMOUS",
    5: "UTTERANCE → TYPED UNITS + VERBATIM LINKS",
    6: "DELTA CLASSIFIER → GRAPH + AUDIT LOG",
    7: "UNITS + DECISIONS → SESSION + PROJECT SUMMARY",
    8: "SCORE × RECENCY × STATUS → EDGE TRAVERSAL",
    9: "EVIDENCE ONLY → CITED ANSWER OR NOT-FOUND",
  };

  const renderDiagram = () => {
    switch (active) {
      case 0:
        return (
          <>
            <rect x="14" y="22" width="110" height="24" rx="2" fill="none" stroke="var(--rule-strong)" />
            <text x="24" y="38" fontSize="9" fontFamily="monospace" fill="var(--ink)">WAV / MP4</text>
            <rect x="14" y="56" width="110" height="24" rx="2" fill="none" stroke="var(--rule-strong)" />
            <text x="24" y="72" fontSize="9" fontFamily="monospace" fill="var(--ink)">MEET ARTIFACT</text>
            <rect x="14" y="90" width="110" height="24" rx="2" fill="none" stroke="var(--rule-strong)" />
            <text x="24" y="106" fontSize="9" fontFamily="monospace" fill="var(--ink)">TEXT / JSON</text>
            <path d="M124 34 L172 68 M124 68 L172 68 M124 102 L172 68" stroke="var(--signal-dim)" strokeWidth="1.5" fill="none" />
            <rect x="174" y="46" width="92" height="44" rx="2" fill="var(--ink)" />
            <text x="220" y="65" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="var(--paper)">INGEST</text>
            <text x="220" y="79" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="var(--signal)">HASH + STORE</text>
            <path d="M266 58 L302 44 M266 78 L302 92" stroke="var(--rule-strong)" strokeWidth="1.5" fill="none" />
            <rect x="304" y="26" width="102" height="32" rx="2" fill="none" stroke="var(--amber)" />
            <text x="355" y="46" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--ink)">RAW ARCHIVE</text>
            <rect x="304" y="78" width="102" height="32" rx="2" fill="none" stroke="var(--signal-dim)" />
            <text x="355" y="98" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--signal-dim)">WORK COPY</text>
          </>
        );
      case 1:
        return (
          <>
            <text x="14" y="24" fontSize="8.5" fontFamily="monospace" fill="var(--muted)">RAW (DC OFFSET + UNSCALED)</text>
            <path d="M14 48 Q34 26 54 46 T94 42 T134 50 T174 34" fill="none" stroke="var(--amber)" strokeWidth="1.5" />
            <line x1="14" y1="56" x2="180" y2="56" stroke="var(--rule-strong)" strokeDasharray="3 3" />
            <path d="M192 68 L228 68" stroke="var(--signal-dim)" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />
            <text x="240" y="24" fontSize="8.5" fontFamily="monospace" fill="var(--signal-dim)">16 KHZ · MONO · 0.95 PEAK</text>
            <line x1="240" y1="68" x2="406" y2="68" stroke="var(--rule-strong)" strokeDasharray="2 2" />
            <path d="M240 68 Q256 38 272 68 T304 68 T336 68 T368 68 T400 68" fill="none" stroke="var(--signal-dim)" strokeWidth="2" />
            <rect x="240" y="96" width="166" height="22" rx="2" fill="none" stroke="var(--rule-strong)" />
            <text x="323" y="110" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="var(--muted)">POLYPHASE ANTI-ALIAS</text>
          </>
        );
      case 2:
        return (
          <>
            <text x="14" y="34" fontSize="8.5" fontFamily="monospace" fill="var(--muted)">SPK_00</text>
            <rect x="68" y="22" width="104" height="18" rx="2" fill="var(--signal-dim)" opacity="0.85" />
            <rect x="230" y="22" width="130" height="18" rx="2" fill="var(--signal-dim)" opacity="0.85" />
            <text x="14" y="68" fontSize="8.5" fontFamily="monospace" fill="var(--muted)">SPK_01</text>
            <rect x="146" y="56" width="110" height="18" rx="2" fill="var(--ink)" opacity="0.8" />
            <rect x="332" y="56" width="74" height="18" rx="2" fill="var(--ink)" opacity="0.8" />
            <text x="14" y="102" fontSize="8.5" fontFamily="monospace" fill="var(--amber)">OVERLAP</text>
            <rect x="146" y="90" width="26" height="18" rx="2" fill="var(--amber)" opacity="0.3" stroke="var(--amber)" />
            <rect x="230" y="90" width="26" height="18" rx="2" fill="var(--amber)" opacity="0.3" stroke="var(--amber)" />
            <rect x="332" y="90" width="28" height="18" rx="2" fill="var(--amber)" opacity="0.3" stroke="var(--amber)" />
            <text x="68" y="126" fontSize="8" fontFamily="monospace" fill="var(--muted)">192-D/512-D COSINE CLUSTERING · EXPLICIT UNCERTAINTY</text>
          </>
        );
      case 3:
        return (
          <>
            <rect x="14" y="26" width="106" height="84" rx="2" fill="none" stroke="var(--rule-strong)" />
            <text x="67" y="50" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--muted)">CLIPS +</text>
            <text x="67" y="64" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--muted)">TIMESTAMPS</text>
            <text x="67" y="84" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="var(--signal-dim)">AudioClipPayload</text>
            <path d="M124 68 L164 68" stroke="var(--signal-dim)" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />
            <rect x="168" y="42" width="84" height="52" rx="2" fill="var(--ink)" />
            <text x="210" y="65" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="var(--paper)">WHISPER</text>
            <text x="210" y="79" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="var(--signal)">STT</text>
            <path d="M254 68 L286 68" stroke="var(--signal-dim)" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />
            <rect x="290" y="24" width="116" height="24" rx="2" fill="none" stroke="var(--signal-dim)" />
            <text x="298" y="40" fontSize="8" fontFamily="monospace" fill="var(--ink)">[00:12] SPK_00: ...</text>
            <rect x="290" y="56" width="116" height="24" rx="2" fill="none" stroke="var(--signal-dim)" />
            <text x="298" y="72" fontSize="8" fontFamily="monospace" fill="var(--ink)">[00:18] SPK_01: ...</text>
            <rect x="290" y="88" width="116" height="24" rx="2" fill="none" stroke="var(--rule-strong)" />
            <text x="298" y="104" fontSize="8" fontFamily="monospace" fill="var(--muted)">STITCHED TURNS</text>
          </>
        );
      case 4:
        return (
          <>
            <rect x="14" y="28" width="118" height="34" rx="2" fill="none" stroke="var(--rule-strong)" />
            <text x="73" y="49" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="var(--ink)">SPEAKER_00</text>
            <rect x="14" y="76" width="118" height="34" rx="2" fill="none" stroke="var(--rule-strong)" />
            <text x="73" y="97" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="var(--muted)">SPEAKER_01</text>
            <path d="M134 45 L176 45" stroke="var(--signal-dim)" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />
            <path d="M134 93 L176 93" stroke="var(--amber)" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />
            <rect x="180" y="26" width="100" height="38" rx="2" fill="none" stroke="var(--signal-dim)" />
            <text x="230" y="43" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="var(--signal-dim)">SELF-INTRO</text>
            <text x="230" y="56" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="var(--muted)">EVIDENCE OK</text>
            <rect x="180" y="74" width="100" height="38" rx="2" fill="none" stroke="var(--amber)" />
            <text x="230" y="91" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="var(--amber)">STRAY MENTION</text>
            <text x="230" y="104" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="var(--muted)">REJECTED</text>
            <path d="M282 45 L308 45 M282 93 L308 93" stroke="var(--rule-strong)" strokeWidth="1.5" />
            <rect x="310" y="28" width="96" height="34" rx="2" fill="var(--ink)" />
            <text x="358" y="49" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="var(--signal)">&quot;PRIYA&quot;</text>
            <rect x="310" y="76" width="96" height="34" rx="2" fill="none" stroke="var(--rule-strong)" />
            <text x="358" y="97" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="var(--muted)">SPEAKER_01</text>
          </>
        );
      case 5:
        return (
          <>
            <rect x="14" y="34" width="124" height="68" rx="2" fill="none" stroke="var(--rule-strong)" />
            <text x="76" y="58" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="var(--ink)">VERIFIED</text>
            <text x="76" y="72" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="var(--ink)">UTTERANCE</text>
            <text x="76" y="88" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="var(--muted)">VERBATIM LINK</text>
            <path d="M140 68 L188 32 M140 68 L188 68 M140 68 L188 104" stroke="var(--signal-dim)" strokeWidth="1.5" fill="none" />
            <rect x="192" y="18" width="214" height="26" rx="2" fill="none" stroke="var(--signal-dim)" />
            <text x="204" y="35" fontSize="8.5" fontFamily="monospace" fill="var(--ink)">FACT · verified claim + source_id</text>
            <rect x="192" y="55" width="214" height="26" rx="2" fill="var(--ink)" />
            <text x="204" y="72" fontSize="8.5" fontFamily="monospace" fill="var(--signal)">DECISION · chosen path + stance</text>
            <rect x="192" y="92" width="214" height="26" rx="2" fill="none" stroke="var(--amber)" />
            <text x="204" y="109" fontSize="8.5" fontFamily="monospace" fill="var(--ink)">ACTION · owner + deadline</text>
          </>
        );
      case 6:
        return (
          <>
            <rect x="14" y="42" width="88" height="48" rx="2" fill="var(--ink)" />
            <text x="58" y="63" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--paper)">NEW UNIT</text>
            <text x="58" y="77" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="var(--signal)">INCOMING</text>
            <path d="M104 66 L142 66" stroke="var(--signal-dim)" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />
            <rect x="146" y="20" width="132" height="92" rx="2" fill="none" stroke="var(--signal-dim)" />
            <text x="158" y="38" fontSize="8" fontFamily="monospace" fill="var(--signal-dim)">NOVEL</text>
            <text x="158" y="54" fontSize="8" fontFamily="monospace" fill="var(--ink)">REINFORCE</text>
            <text x="158" y="70" fontSize="8" fontFamily="monospace" fill="var(--amber)">SUPERSEDE</text>
            <text x="158" y="86" fontSize="8" fontFamily="monospace" fill="var(--amber)">CONTRADICT</text>
            <text x="158" y="102" fontSize="8" fontFamily="monospace" fill="var(--muted)">ELABORATE</text>
            <path d="M280 66 L308 66" stroke="var(--rule-strong)" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />
            <rect x="312" y="34" width="94" height="64" rx="2" fill="none" stroke="var(--rule-strong)" />
            <text x="359" y="61" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--ink)">GRAPH +</text>
            <text x="359" y="75" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="var(--muted)">change_log</text>
          </>
        );
      case 7:
        return (
          <>
            <rect x="14" y="24" width="110" height="88" rx="2" fill="none" stroke="var(--rule-strong)" />
            <text x="69" y="56" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--ink)">MEMORY</text>
            <text x="69" y="70" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--ink)">UNITS</text>
            <text x="69" y="88" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="var(--signal-dim)">KnowledgePayload</text>
            <path d="M126 68 L178 44 M126 68 L178 92" stroke="var(--signal-dim)" strokeWidth="1.5" fill="none" />
            <rect x="182" y="22" width="224" height="40" rx="2" fill="var(--ink)" />
            <text x="196" y="40" fontSize="8.5" fontFamily="monospace" fill="var(--signal)">SESSION SUMMARY</text>
            <text x="196" y="53" fontSize="8" fontFamily="monospace" fill="var(--paper)">Participants · Decisions · Open Qs</text>
            <rect x="182" y="74" width="224" height="40" rx="2" fill="none" stroke="var(--signal-dim)" />
            <text x="196" y="92" fontSize="8.5" fontFamily="monospace" fill="var(--signal-dim)">ROLLING PROJECT SUMMARY</text>
            <text x="196" y="105" fontSize="8" fontFamily="monospace" fill="var(--muted)">Status · Milestones · Source-linked</text>
          </>
        );
      case 8:
        return (
          <>
            <rect x="14" y="44" width="76" height="44" rx="2" fill="var(--ink)" />
            <text x="52" y="70" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="var(--paper)">QUERY</text>
            <path d="M92 66 L124 66" stroke="var(--signal-dim)" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />
            <rect x="128" y="28" width="134" height="76" rx="2" fill="none" stroke="var(--signal-dim)" />
            <text x="195" y="48" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--ink)">LEXICAL + KEYWORD</text>
            <text x="195" y="64" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--ink)">× STATUS WEIGHT</text>
            <text x="195" y="84" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="var(--amber)">superseded = 0.35</text>
            <path d="M264 66 L294 66" stroke="var(--signal-dim)" strokeWidth="1.5" markerEnd="url(#arch-arrow)" />
            <circle cx="322" cy="48" r="10" fill="none" stroke="var(--muted)" strokeDasharray="2 2" />
            <line x1="332" y1="48" x2="366" y2="74" stroke="var(--signal-dim)" strokeWidth="1.5" />
            <circle cx="378" cy="80" r="12" fill="var(--signal-dim)" />
            <text x="378" y="83" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="var(--paper)">NEW</text>
            <text x="350" y="114" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="var(--muted)">EDGE TRAVERSAL</text>
          </>
        );
      default:
        return (
          <>
            <rect x="14" y="28" width="114" height="76" rx="2" fill="none" stroke="var(--signal-dim)" />
            <text x="71" y="54" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--ink)">RETRIEVED</text>
            <text x="71" y="68" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="var(--ink)">EVIDENCE</text>
            <text x="71" y="86" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="var(--signal-dim)">[cite_1] [cite_2]</text>
            <path d="M130 56 L178 44 M130 76 L178 90" stroke="var(--rule-strong)" strokeWidth="1.5" fill="none" />
            <rect x="182" y="22" width="224" height="40" rx="2" fill="var(--ink)" />
            <text x="196" y="40" fontSize="8.5" fontFamily="monospace" fill="var(--signal)">GROUNDED ANSWER</text>
            <text x="196" y="53" fontSize="8" fontFamily="monospace" fill="var(--paper)">Composed only from verbatim citations</text>
            <rect x="182" y="74" width="224" height="40" rx="2" fill="none" stroke="var(--amber)" />
            <text x="196" y="92" fontSize="8.5" fontFamily="monospace" fill="var(--amber)">EXPLICIT NOT-FOUND</text>
            <text x="196" y="105" fontSize="8" fontFamily="monospace" fill="var(--muted)">Zero evidence → refuses to guess</text>
          </>
        );
    }
  };

  return (
    <div data-step-box className="plate-paper flex h-full flex-col justify-between p-4 sm:p-5">
      <div data-step-text className="flex items-center justify-between gap-2">
        <span className="mono-label text-[var(--muted)]">
          Visual · Area {step.area} ({AREA_NAME[step.area]})
        </span>
        <span className="mono-readout text-[10px] text-[var(--signal-dim)]">
          {caption[active]}
        </span>
      </div>
      <svg
        viewBox="0 0 420 132"
        className="mt-2 h-[128px] w-full"
        role="img"
        aria-label={`Diagram for ${step.label}: ${caption[active]}`}
      >
        <defs>
          <marker
            id="arch-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--signal-dim)" />
          </marker>
        </defs>
        {renderDiagram()}
      </svg>
    </div>
  );
}

function StepDetail({ active }: { active: number }) {
  const step = FLOW[active];
  const areaNode = ARCHITECTURE_NODES.find(
    (item) => item.id === AREA_TO_NODE[step.area]
  );
  return (
    <div className="flex flex-col gap-3">
      <div data-step-box className="plate relative flex flex-col justify-between overflow-hidden p-4 sm:p-5">
        <div>
          <div data-step-text className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--amber)]">
                AREA {step.area} · {AREA_NAME[step.area].toUpperCase()}
              </p>
              {areaNode ? <StatusTag status={areaNode.status} /> : null}
            </div>
            <span className="mono-readout text-[11px] font-bold text-[var(--signal)]">
              {String(active + 1).padStart(2, "0")} / {FLOW.length}
            </span>
          </div>
          <h3 data-step-text className="display mt-1.5 text-[clamp(1.6rem,2.6vw,2.2rem)] leading-none text-[var(--paper)]">
            {step.label}
          </h3>
          <p data-step-text className="mt-2 text-[13.5px] leading-relaxed text-white/80">
            {step.line}
          </p>
        </div>
        <ul className="mt-3 space-y-1 border-t border-white/10 pt-2.5">
          {step.points.map((point) => (
            <li
              key={point}
              data-step-text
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
      <StepVisual active={active} />
    </div>
  );
}

const SINE_W = 260;
const SINE_H = 740;
const SINE_PAD_Y = 30;
const SINE_CX = 98;
const SINE_AMP = 26;
const SINE_CYCLES = (FLOW.length - 1) / 2;

function sinePoint(t: number) {
  return {
    x: SINE_CX + SINE_AMP * Math.sin(t * Math.PI * 2 * SINE_CYCLES),
    y: SINE_PAD_Y + t * (SINE_H - SINE_PAD_Y * 2),
  };
}

const SINE_GEOMETRY = (() => {
  const steps = 180;
  const pts: { t: number; x: number; y: number; len: number }[] = [];
  let total = 0;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const p = sinePoint(t);
    if (i > 0) {
      const prev = pts[i - 1];
      total += Math.hypot(p.x - prev.x, p.y - prev.y);
    }
    pts.push({ t, x: p.x, y: p.y, len: total });
  }
  const pathD = pts
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");

  const lenAtT = (targetT: number) => {
    const idx = Math.min(steps, Math.max(0, Math.round(targetT * steps)));
    return (pts[idx].len / total) * 1000;
  };

  const nodes = FLOW.map((_, index) => {
    const t = index / (FLOW.length - 1);
    const p = sinePoint(t);
    return {
      ...p,
      len: lenAtT(t),
    };
  });

  const areas = (["A", "B", "C", "D", "E"] as const).map((area) => {
    const start = FLOW.findIndex((s) => s.area === area);
    let end = start;
    for (let i = FLOW.length - 1; i >= 0; i--) {
      if (FLOW[i].area === area) {
        end = i;
        break;
      }
    }
    return {
      area,
      label: AREA_NAME[area].toUpperCase(),
      y1: nodes[start].y - 18,
      y2: nodes[end].y + 18,
    };
  });

  return { pathD, nodes, areas };
})();

function VerticalSinePipeline({
  active,
  smooth,
  onSelect,
}: {
  active: number;
  smooth: boolean;
  onSelect: (index: number) => void;
}) {
  const activeLen = SINE_GEOMETRY.nodes[active]?.len ?? 0;
  const activeArea = FLOW[active]?.area;

  return (
    <div className="relative mx-auto w-full max-w-[260px] select-none">
      <div className="mono-label mb-1 flex items-center justify-between text-[var(--muted)]">
        <span>5 Areas</span>
        <span>10 Stages</span>
      </div>
      <div className="relative h-[700px] w-full">
        <svg
          viewBox={`0 0 ${SINE_W} ${SINE_H}`}
          className="h-full w-full overflow-visible"
          aria-hidden
        >
          {/* 5 Area zone bands */}
          {SINE_GEOMETRY.areas.map((group) => {
            const isCurrent = group.area === activeArea;
            return (
              <g key={group.area}>
                <rect
                  x="6"
                  y={group.y1}
                  width={SINE_W - 10}
                  height={group.y2 - group.y1}
                  rx="2"
                  fill={isCurrent ? "rgba(32,163,115,0.07)" : "var(--paper)"}
                  fillOpacity={isCurrent ? 1 : 0.45}
                  stroke={isCurrent ? "var(--signal-dim)" : "var(--rule)"}
                  strokeWidth={isCurrent ? "1.25" : "1"}
                />
                <text
                  x="14"
                  y={group.y1 + 11}
                  fontSize="7.5"
                  fontWeight={isCurrent ? "700" : "500"}
                  fontFamily="monospace"
                  letterSpacing="0.08em"
                  fill={isCurrent ? "var(--signal-dim)" : "var(--muted)"}
                >
                  {group.area} · {group.label}
                </text>
              </g>
            );
          })}

          {/* Base sine wave */}
          <path
            d={SINE_GEOMETRY.pathD}
            fill="none"
            stroke="var(--rule-strong)"
            strokeWidth="1"
          />

          {/* Active forward-drawing sine wave */}
          <path
            d={SINE_GEOMETRY.pathD}
            pathLength={1000}
            fill="none"
            stroke="var(--signal-dim)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={1000}
            strokeDashoffset={1000 - activeLen}
            className={
              smooth ? "transition-[stroke-dashoffset] duration-300 ease-out" : ""
            }
          />
        </svg>

        {/* Interactive nodes in a straight line with the sine wave connecting them */}
        {FLOW.map((step, index) => {
          const pos = SINE_GEOMETRY.nodes[index];
          const isActive = index === active;
          const isPast = index < active;
          return (
            <button
              key={`${step.label}-${index}`}
              type="button"
              onClick={() => onSelect(index)}
              aria-label={`Step ${index + 1}: ${step.label} (${AREA_NAME[step.area]})`}
              aria-current={isActive ? "true" : undefined}
              className="group absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
              style={{
                left: `${(SINE_CX / SINE_W) * 100}%`,
                top: `${(pos.y / SINE_H) * 100}%`,
              }}
            >
              <span
                className={`block border-2 transition-all duration-200 ${
                  isActive
                    ? "h-4 w-4 border-[var(--signal-dim)] bg-[var(--signal)] shadow-[0_0_0_4px_rgba(32,163,115,0.2)]"
                    : isPast
                      ? "h-3 w-3 border-[var(--signal-dim)] bg-[var(--signal-dim)]"
                      : "h-2.5 w-2.5 border-[var(--rule-strong)] bg-[var(--paper)] group-hover:border-[var(--ink)]"
                }`}
              />
              <span
                className={`pointer-events-none absolute left-10 top-1/2 -translate-y-1/2 whitespace-nowrap text-left font-mono text-[10px] uppercase tracking-[0.08em] transition-colors ${
                  isActive
                    ? "font-bold text-[var(--signal-dim)]"
                    : isPast
                      ? "font-semibold text-[var(--ink)]"
                      : "text-[var(--muted)]"
                }`}
              >
                {String(index + 1).padStart(2, "0")} · {step.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

const archHeader = (
  <header className="border-t border-[var(--rule-strong)] pt-4">
    <div className="mono-label text-[var(--muted)]">03 / Architecture</div>
    <h2 className="display mt-2 text-[clamp(2.4rem,4.2vw,3.9rem)] leading-[0.95] text-[var(--ink)]">
      Five areas,
      <br />
      one signal
    </h2>
    <p className="mt-3 max-w-[44ch] text-[14.5px] leading-relaxed text-[var(--muted)]">
      Decoupled, skippable-DSP architecture: raw audio enters DSP first, while
      native Meet transcripts skip straight to the 6-stage AI pipeline and
      13-table SQLite store.
    </p>
  </header>
);

export function Architecture() {
  const reduced = useReducedMotion();
  const desktop = useMediaQuery("(min-width: 1024px)");
  const root = useRef<HTMLElement>(null);
  const walkRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const prevActive = useRef(0);
  const [active, setActive] = useState(0);
  useStationReveal(root, reduced);

  const scrubMode = desktop && !reduced;

  useEffect(() => {
    if (!scrubMode || !walkRef.current) return;
    registerGsap();
    const trigger = ScrollTrigger.create({
      trigger: walkRef.current,
      start: "top top",
      end: "bottom bottom",
      snap: {
        snapTo: 1 / (FLOW.length - 1),
        duration: { min: 0.15, max: 0.32 },
        delay: 0.06,
        ease: "power2.out",
      },
      onUpdate: (self) => {
        const next = Math.min(
          FLOW.length - 1,
          Math.max(0, Math.round(self.progress * (FLOW.length - 1)))
        );
        setActive((prev) => (prev === next ? prev : next));
      },
    });
    const raf = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      window.cancelAnimationFrame(raf);
      trigger.kill();
    };
  }, [scrubMode]);

  // The step and visual explanation boxes glide in smoothly in the direction
  // of travel with a subtle stagger.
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
    const texts = el.querySelectorAll("[data-step-text]");
    const dir = Math.sign(delta);
    if (texts.length) {
      gsap.fromTo(
        texts,
        {
          clipPath: dir >= 0 ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)",
          x: 8 * dir,
        },
        {
          clipPath: "inset(0 0% 0 0%)",
          x: 0,
          duration: 0.42,
          stagger: 0.04,
          ease: "power3.out",
          overwrite: "auto",
        }
      );
    }
  }, [active, reduced]);

  const jumpTo = (index: number) => {
    const el = walkRef.current;
    if (!el) return;
    const top = window.scrollY + el.getBoundingClientRect().top;
    const scrollable = el.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: top + (index / (FLOW.length - 1)) * scrollable,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const activeNodeId = AREA_TO_NODE[FLOW[active].area];

  const areaSwitcher = (onPick: (stepIndex: number) => void) => (
    <div className="mt-4 flex flex-wrap gap-1.5" data-reveal>
      {ARCHITECTURE_NODES.map((item) => {
        const isCurrent = item.id === activeNodeId;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onPick(NODE_FIRST_STEP[item.id] ?? 0)}
            className={`station-button min-h-[36px] px-2.5 text-[10px] ${
              isCurrent ? "!text-[var(--ink)]" : ""
            }`}
            data-active={isCurrent}
          >
            {SHORT_NODE[item.id] ?? item.id}
          </button>
        );
      })}
    </div>
  );

  const contracts = (
    <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1" data-reveal>
      {MODULE_CONTRACTS.map((contract) => {
        const isClip = contract.name === "AudioClipPayload";
        const highlighted = isClip
          ? active === 2 || active === 3
          : active === 7 || active === 8;
        return (
          <div
            key={contract.name}
            className={`plate-paper p-3.5 transition-colors ${
              highlighted ? "!border-[var(--signal-dim)]" : ""
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <p className="mono-label text-[var(--muted)]">{contract.direction}</p>
              <span className="mono-readout text-[10px] text-[var(--amber)]">
                {isClip ? "C1" : "C2"}
              </span>
            </div>
            <p className="mt-1 font-mono text-[13px] font-semibold text-[var(--ink)]">
              {contract.name}
            </p>
            <p className="mt-1 text-[12px] leading-snug text-[var(--muted)]">
              {isClip
                ? "Timestamp-preserving 16 kHz clips, anonymous speaker labels & overlap flags; skipped when native transcripts enter."
                : "Units, edges, citations & change log persisted to the 13-table SQLite store by default."}
            </p>
          </div>
        );
      })}
    </div>
  );

  const detailBlock = (
    <div ref={detailRef}>
      <StepDetail active={active} />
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
          <div ref={walkRef} className="relative" style={{ height: "260vh" }}>
            <div className="sticky top-0 flex flex-col pb-4 pt-[72px] lg:pt-[max(72px,calc(50svh-380px))]">
              <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,0.85fr)_260px_minmax(0,1.15fr)]">
                <div>
                  {archHeader}
                  {areaSwitcher(jumpTo)}
                  {contracts}
                  <p className="mono-label mt-4 text-[var(--muted)] [@media(max-height:740px)]:hidden">
                    Scroll — signal moves one stage at a time
                  </p>
                </div>
                <div data-reveal>
                  <VerticalSinePipeline
                    active={active}
                    smooth={!reduced}
                    onSelect={jumpTo}
                  />
                </div>
                <div>{detailBlock}</div>
              </div>
            </div>
          </div>
        ) : (
          <>
            {archHeader}
            {areaSwitcher(setActive)}
            <div className="mt-5 grid items-start gap-5 lg:grid-cols-[260px_minmax(0,1fr)]" data-reveal>
              <div className="hidden sm:block">
                <VerticalSinePipeline
                  active={active}
                  smooth
                  onSelect={setActive}
                />
              </div>
              <div>
                {detailBlock}
                <div
                  className="-mx-5 mt-3 flex gap-1 overflow-x-auto px-5 pb-2 sm:hidden"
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
            </div>
            {contracts}
          </>
        )}
      </div>
    </section>
  );
}
