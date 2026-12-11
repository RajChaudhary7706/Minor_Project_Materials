"use client";

import React, { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ExternalLink, Search, Sparkles } from "lucide-react";
import {
  LazyAudioCoreScene,
  LazyBranchConstellationScene,
  LazyExperiments3DScene,
  LazyInterfaceStackScene,
  LazyKnowledgeGraphScene,
  LazyRoadmapHelixScene,
  LazyVerificationRingScene,
} from "@/components/three/Lazy3DScenes";
import { CopyCodeBlock, StatusBadge } from "@/components/ui/LabPrimitives";
import { DB_ENTITIES, SQLITE_TABLES } from "@/data/dspAndAiData";
import {
  EVALUATION_METRICS,
  EXP1_ANNOTATED_MEETING,
  EXP2_ROBUSTNESS,
  EXP3_DEMO_STATS,
  EXP4_DIARIZER_COMPARISON,
  EXP5_NOTSOFAR,
  EXP6_OVERLAP_RECOVERY,
  EXP7_MOCK_API_OUTPUT,
  FUTURE_WORK_ROADMAP,
  LIMITATIONS_BY_DOMAIN,
  VERIFICATION_STATS,
} from "@/data/experimentsAndVerification";
import { KNOWLEDGE_NODES_3D } from "@/data/sceneData";
import {
  LITERATURE_AREAS,
  PRESENTATION_SLIDES_OUTLINE,
  REPO_REFERENCES,
  REPO_STRUCTURE,
  RESEARCH_GAPS,
  RUN_GUIDE_COMMANDS,
  VIVA_QUESTIONS,
} from "@/data/vivaAndRefs";

interface SlideProps {
  liteMode: boolean;
  reducedMotion: boolean;
}

function SlideShell({
  num,
  eyebrow,
  title,
  reportRef,
  left,
  rightTitle,
  right,
}: {
  num: string;
  eyebrow: string;
  title: string;
  reportRef: string;
  left: React.ReactNode;
  rightTitle: string;
  right: React.ReactNode;
}) {
  return (
    <section className="max-w-[1440px] mx-auto w-full px-4 sm:px-8 py-4 lg:py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              <span className="px-2 py-0.5 rounded bg-sky-100 border border-sky-300 font-mono text-[11px] font-semibold text-sky-800">
                {num}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-violet-700 font-semibold">
                {eyebrow}
              </span>
              <span className="font-mono text-[11px] text-slate-500 border-l border-slate-300 pl-2.5">
                {reportRef}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl xl:text-4xl font-bold tracking-tight text-slate-900 leading-[1.1]">
              {title}
            </h2>
          </div>
          <div className="flex-1 flex flex-col justify-center">{left}</div>
        </div>

        <div className="lg:col-span-5 flex flex-col">
          <div className="relative flex-1 min-h-[340px] lg:min-h-[480px] rounded-3xl bg-gradient-to-br from-slate-100 via-white to-sky-50/70 border border-slate-200 shadow-sm overflow-hidden">
            <div className="absolute top-3 left-4 z-10 flex items-center gap-2 font-mono text-[10px] text-slate-600 pointer-events-none bg-white/85 px-2.5 py-1 rounded-full border border-slate-200">
              <Sparkles className="w-3.5 h-3.5 text-sky-600" />
              <span>{rightTitle} · Drag to orbit</span>
            </div>
            {right}
          </div>
        </div>
      </div>
    </section>
  );
}

const tabClass = (active: boolean) =>
  `px-3 py-1.5 rounded-lg text-xs font-mono border transition ${
    active
      ? "bg-sky-600 border-sky-700 text-white font-semibold shadow-sm"
      : "bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300"
  }`;

const LIGHT_TOOLTIP = {
  backgroundColor: "#FFFFFF",
  border: "1px solid #CBD5E1",
  borderRadius: 8,
  fontSize: 11,
  color: "#0F172A",
};

/* -------------------------------------------------------------------------- */
/* SLIDE 06 — KNOWLEDGE SYSTEM & DATABASE (Section 14)                        */
/* -------------------------------------------------------------------------- */
export function Slide06Knowledge({ liteMode, reducedMotion }: SlideProps) {
  const [selectedNode, setSelectedNode] = useState(KNOWLEDGE_NODES_3D[5]);
  const [tab, setTab] = useState<"provenance" | "entities" | "storage">("provenance");

  return (
    <SlideShell
      num="06"
      eyebrow="Database, Vector Retrieval & Provenance"
      title="Knowledge Graph, Schema & Evidence Chain"
      reportRef="Report Section 14 (14.1–14.6)"
      rightTitle="3D KNOWLEDGE GRAPH (CLICK NODES)"
      left={
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "provenance", label: "Provenance & Retrieval" },
                { id: "entities", label: "11 Domain Entities" },
                { id: "storage", label: "SQLite v1 vs pgvector" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={tabClass(tab === t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === "provenance" && (
            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-300">
                <div className="font-mono text-xs font-semibold text-sky-900">
                  Selected Node: {selectedNode.label} ({selectedNode.type})
                </div>
                <p className="text-xs text-slate-700 mt-1">{selectedNode.provenance}</p>
              </div>
              <div className="lab-panel rounded-2xl p-4 space-y-2.5">
                <div className="font-mono text-xs font-semibold text-violet-700">
                  7-Link Provenance Chain + Retrieval Formula
                </div>
                <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                  {[
                    "Session ID",
                    "Speaker ID/Name",
                    "Utterance ID",
                    "Start/End Time",
                    "Verbatim Quote",
                    "Unit ID",
                    "Edge Context",
                  ].map((x) => (
                    <span key={x} className="px-2 py-1 rounded bg-slate-100 border border-slate-200 text-slate-800">
                      {x}
                    </span>
                  ))}
                </div>
                <div className="p-2.5 rounded bg-slate-50 border border-slate-200 font-mono text-xs font-semibold text-sky-800">
                  final_rank = cosine_similarity × exp(−decay_rate × elapsed_days) × status_weight
                </div>
                <div className="flex flex-wrap gap-3 font-mono text-[11px] font-semibold">
                  <span className="text-emerald-700">ACTIVE: 1.0</span>
                  <span className="text-amber-700">SUPERSEDED: 0.3</span>
                  <span className="text-rose-700">RETRACTED: 0.0</span>
                  <span className="text-violet-700">FLAGGED (review)</span>
                </div>
              </div>
            </div>
          )}

          {tab === "entities" && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {DB_ENTITIES.map((e) => (
                <div key={e.name} className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-sm">
                  <div className="font-mono text-xs font-semibold text-sky-700">{e.name}</div>
                  <p className="text-[11px] text-slate-600 mt-0.5 line-clamp-2">{e.purpose}</p>
                </div>
              ))}
            </div>
          )}

          {tab === "storage" && (
            <div className="lab-panel rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-display text-base font-semibold text-slate-900">
                  SQLite v1 Reference Tables (10)
                </span>
                <StatusBadge status="Experimental / Partial" />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SQLITE_TABLES.map((t) => (
                  <span key={t} className="px-2 py-1 rounded bg-slate-100 border border-slate-200 font-mono text-[11px] text-slate-800">
                    {t}
                  </span>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-900">
                <strong>Deployment Reality:</strong> PostgreSQL + pgvector (HNSW) is the target
                v3 design, NOT deployed. SQLite v1 targets legacy models. Active runtime API
                uses mock persistence.
              </div>
            </div>
          )}
        </div>
      }
      right={
        <LazyKnowledgeGraphScene
          selectedNodeId={selectedNode.id}
          onSelectNode={(n) => {
            setSelectedNode(n);
            setTab("provenance");
          }}
          liteMode={liteMode}
          reducedMotion={reducedMotion}
          fallback={
            <div className="w-full h-full p-5 grid grid-cols-2 gap-2 items-center font-mono text-xs text-slate-700">
              {KNOWLEDGE_NODES_3D.map((n) => (
                <div key={n.id} className="p-2 rounded bg-white border border-slate-200">
                  {n.label}
                </div>
              ))}
            </div>
          }
        />
      }
    />
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 07 — IMPLEMENTATION, STACK & LITERATURE (Sections 15–17)               */
/* -------------------------------------------------------------------------- */
const IFACE_MAP: Record<string, { title: string; subtitle: string; points: string[] }> = {
  fastapi: {
    title: "FastAPI Backend (:8005)",
    subtitle: "backend/ · /api/docs",
    points: [
      "CORS middleware & global exception handler",
      "Health, config, samples & speaker routes",
      "Session, pipeline run, audio & query routes",
    ],
  },
  pipeline: {
    title: "Pipeline Service (src/ai_layer)",
    subtitle: "6-stage orchestrator",
    points: [
      "Loads config, LLM/STT providers & speaker profiles",
      "Detects audio/transcript/text input & generates session ID",
      "Saves per-layer JSON & returns counts/timing metrics",
    ],
  },
  nextjs: {
    title: "Next.js 16 Frontend (:3000)",
    subtitle: "React 19 · Tailwind · TypeScript",
    points: [
      "Workspace hero, session archive & transcript view",
      "Pipeline modal, audio player & inspector drawer",
      "Dev HTTP 200 OK; prod TypeScript errors unresolved",
    ],
  },
  cli: {
    title: "CLI & Sublayer Commands",
    subtitle: "cli/main.py",
    points: [
      "Audio & transcript pipeline execution",
      "Mock or local provider selection & DB clearing",
      "Sublayer-specific inspection commands",
    ],
  },
  "dsp-web": {
    title: "Static DSP Viewers (:5092)",
    subtitle: "web/ · src/recording_viewer/ · src/overlap_lab/",
    points: [
      "Recording playback & timeline visualization",
      "Overlap examples & listening review tools",
      "Overlap-lab experiments & DSP concepts",
    ],
  },
};

export function Slide07Implementation({ liteMode, reducedMotion }: SlideProps) {
  const [tab, setTab] = useState<"interfaces" | "repo" | "stack" | "literature">("interfaces");
  const [ifaceId, setIfaceId] = useState("fastapi");
  const currentIface = IFACE_MAP[ifaceId] ?? IFACE_MAP.fastapi;

  return (
    <SlideShell
      num="07"
      eyebrow="Implementation, Stack & Literature Gap"
      title="Repository Interfaces & Research Context"
      reportRef="Report Sections 15–17"
      rightTitle="3D LAYERED INTERFACE STACK"
      left={
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "interfaces", label: "5 Interfaces" },
                { id: "repo", label: "Repo Tree (18)" },
                { id: "stack", label: "Tech Stack (A vs B)" },
                { id: "literature", label: "Literature & Gaps" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={tabClass(tab === t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === "interfaces" && (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {Object.entries(IFACE_MAP).map(([id, val]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setIfaceId(id)}
                    className={`px-2.5 py-1 rounded text-[11px] font-mono border ${
                      ifaceId === id
                        ? "bg-sky-50 border-sky-500 text-sky-900 font-semibold"
                        : "bg-white border-slate-200 text-slate-600"
                    }`}
                  >
                    {val.title.split(" ")[0]}
                  </button>
                ))}
              </div>
              <div className="lab-panel-cyan rounded-2xl p-5 space-y-2.5">
                <div className="font-mono text-xs font-semibold text-violet-700">{currentIface.subtitle}</div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {currentIface.title}
                </h3>
                <ul className="space-y-1.5">
                  {currentIface.points.map((p) => (
                    <li key={p} className="p-2 rounded bg-slate-50 border border-slate-200 text-xs text-slate-800">
                      ▸ {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {tab === "repo" && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[340px] overflow-y-auto pr-1">
              {REPO_STRUCTURE.map((r) => (
                <div
                  key={r.path}
                  className={`p-2.5 rounded-xl border ${
                    r.status.includes("Legacy")
                      ? "bg-amber-50 border-amber-300"
                      : "bg-white border-slate-200 shadow-sm"
                  }`}
                >
                  <code className="font-mono text-[11px] text-sky-800 font-semibold block truncate">
                    {r.path}
                  </code>
                  <p className="text-[10px] text-slate-600 mt-0.5 line-clamp-2">{r.desc}</p>
                </div>
              ))}
            </div>
          )}

          {tab === "stack" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="lab-panel-cyan rounded-2xl p-4">
                <div className="font-mono text-xs font-semibold text-sky-700 mb-2">
                  A. Actual Project Stack
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Python",
                    "FastAPI",
                    "Next.js 16",
                    "React 19",
                    "TypeScript",
                    "Tailwind",
                    "Whisper / Faster-Whisper",
                    "Sherpa-ONNX",
                    "NVIDIA Nemotron",
                    "SQLite v1 Ref",
                    "pgvector (Target)",
                  ].map((x) => (
                    <span key={x} className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-[10px] text-slate-800">
                      {x}
                    </span>
                  ))}
                </div>
              </div>
              <div className="lab-panel-violet rounded-2xl p-4">
                <div className="font-mono text-xs font-semibold text-violet-700 mb-2">
                  B. Presentation Website Stack
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Next.js 14",
                    "React 18",
                    "TypeScript",
                    "Tailwind CSS",
                    "Three.js / R3F / Drei",
                    "Framer Motion",
                    "Recharts",
                    "Lucide React",
                  ].map((x) => (
                    <span key={x} className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-[10px] text-slate-700">
                      {x}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === "literature" && (
            <div className="space-y-3">
              <div className="max-h-[220px] overflow-y-auto rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                <table className="w-full text-left text-[11px]">
                  <thead>
                    <tr className="text-sky-800 font-mono border-b border-slate-200">
                      <th className="py-1.5 pr-2">Area</th>
                      <th className="py-1.5 pr-2">Technique</th>
                      <th className="py-1.5">Limitation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-600">
                    {LITERATURE_AREAS.map((row) => (
                      <tr key={row.area}>
                        <td className="py-1.5 pr-2 text-slate-900 font-medium">{row.area}</td>
                        <td className="py-1.5 pr-2">{row.technique}</td>
                        <td className="py-1.5">{row.limitations}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {RESEARCH_GAPS.slice(0, 6).map((g) => (
                  <span key={g} className="px-2 py-1 rounded bg-slate-100 border border-slate-200 text-[10px] text-slate-700">
                    • {g}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      }
      right={
        <LazyInterfaceStackScene
          activeTab={ifaceId}
          onSelectTab={(id) => {
            setIfaceId(id);
            setTab("interfaces");
          }}
          liteMode={liteMode}
          reducedMotion={reducedMotion}
          fallback={
            <div className="w-full h-full p-6 flex flex-col justify-center gap-2 font-mono text-xs text-slate-700">
              {Object.values(IFACE_MAP).map((v) => (
                <div key={v.title} className="p-2 rounded bg-white border border-slate-200">
                  {v.title}
                </div>
              ))}
            </div>
          }
        />
      }
    />
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 08 — EXPERIMENTS & METRICS LAB (Sections 18–19)                      */
/* -------------------------------------------------------------------------- */
export function Slide08Experiments({ liteMode, reducedMotion }: SlideProps) {
  const [tab, setTab] = useState<"exp1" | "exp24" | "exp56" | "exp37" | "metrics">("exp1");

  return (
    <SlideShell
      num="08"
      eyebrow="Measured Benchmarks & Evaluation Protocols"
      title="7 Experiments & Metrics Laboratory"
      reportRef="Report Sections 18–19"
      rightTitle="3D BENCHMARK PILLARS (DER %)"
      left={
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "exp1", label: "Exp 1 (30 s)" },
                { id: "exp24", label: "Exp 2 & 4 (Probes/Diarizers)" },
                { id: "exp56", label: "Exp 5 & 6 (NOTSOFAR/Overlap)" },
                { id: "exp37", label: "Exp 3 & 7 (Demo/Mock)" },
                { id: "metrics", label: "Metrics Lab (9)" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={tabClass(tab === t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === "exp1" && (
            <div className="lab-panel-cyan rounded-2xl p-4 space-y-2">
              <div className="text-xs font-mono font-semibold text-sky-800">
                Annotated 30 s Two-Speaker Meeting (with overlap) · Lower DER is better
              </div>
              <div className="h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={EXP1_ANNOTATED_MEETING} margin={{ top: 8, right: 12, left: -12, bottom: 4 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,23,42,0.1)" />
                    <XAxis dataKey="method" tick={{ fill: "#334155", fontSize: 10 }} />
                    <YAxis tick={{ fill: "#334155", fontSize: 10 }} unit="%" />
                    <Tooltip contentStyle={LIGHT_TOOLTIP} />
                    <Legend wrapperStyle={{ fontSize: 11, color: "#0F172A" }} />
                    <Bar dataKey="zeroCollarDER" name="Zero-Collar DER (%)" fill="#0284C7" radius={[5, 5, 0, 0]} />
                    <Bar dataKey="collar250msDER" name="250 ms Collar DER (%)" fill="#6D28D9" radius={[5, 5, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-[11px] text-slate-600">
                49.57% → 5.99% (zero collar) and 46.39% → 0.00% (250 ms collar). Specific
                to this 30 s recording—not a universal accuracy claim.
              </p>
            </div>
          )}

          {tab === "exp24" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="lab-panel rounded-2xl p-3.5">
                <div className="font-mono text-[10px] font-semibold text-sky-700 mb-2">
                  Exp 2 · 30 s Robustness Probes (2 labels)
                </div>
                <div className="h-[190px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={EXP2_ROBUSTNESS} margin={{ top: 6, right: 6, left: -18, bottom: 4 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,23,42,0.1)" />
                      <XAxis dataKey="shortLabel" tick={{ fill: "#334155", fontSize: 9 }} />
                      <YAxis tick={{ fill: "#334155", fontSize: 10 }} unit="%" />
                      <Tooltip contentStyle={LIGHT_TOOLTIP} />
                      <Bar dataKey="der" name="DER (%)" fill="#2563EB" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="lab-panel rounded-2xl p-3.5">
                <div className="font-mono text-[10px] font-semibold text-violet-700 mb-2">
                  Exp 4 · Sherpa vs Native Nemotron
                </div>
                <div className="h-[190px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={EXP4_DIARIZER_COMPARISON} margin={{ top: 6, right: 6, left: -18, bottom: 4 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,23,42,0.1)" />
                      <XAxis dataKey="recording" tick={{ fill: "#334155", fontSize: 8 }} />
                      <YAxis tick={{ fill: "#334155", fontSize: 10 }} unit="%" />
                      <Tooltip contentStyle={LIGHT_TOOLTIP} />
                      <Bar dataKey="sherpaDER" name="Sherpa %" fill="#0284C7" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="nemotronDER" name="Nemotron %" fill="#6D28D9" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {tab === "exp56" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="lab-panel rounded-2xl p-3.5">
                <div className="font-mono text-[10px] font-semibold text-emerald-700 mb-2">
                  Exp 5 · 10 s NOTSOFAR-1 Desktop Sample
                </div>
                <div className="h-[185px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={EXP5_NOTSOFAR} margin={{ top: 6, right: 6, left: -18, bottom: 4 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,23,42,0.1)" />
                      <XAxis dataKey="input" tick={{ fill: "#334155", fontSize: 9 }} />
                      <YAxis tick={{ fill: "#334155", fontSize: 10 }} unit="%" />
                      <Tooltip contentStyle={LIGHT_TOOLTIP} />
                      <Bar dataKey="nemotronDER" name="Nemotron" fill="#059669" radius={[3, 3, 0, 0]} />
                      <Bar dataKey="sherpaDER" name="Sherpa" fill="#0284C7" radius={[3, 3, 0, 0]} />
                      <Bar dataKey="singleSpeakerDER" name="1-Spk" fill="#D97706" radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-[10px] text-amber-800 mt-1">
                  Not an official NOTSOFAR submission; no WER/tcpWER claimed.
                </p>
              </div>
              <div className="lab-panel rounded-2xl p-3.5">
                <div className="font-mono text-[10px] font-semibold text-amber-800 mb-2">
                  Exp 6 · Overlap Recovery SI-SDR Δ (dB)
                </div>
                <div className="h-[185px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={EXP6_OVERLAP_RECOVERY} margin={{ top: 6, right: 6, left: -18, bottom: 4 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,23,42,0.1)" />
                      <XAxis dataKey="pair" tick={{ fill: "#334155", fontSize: 9 }} />
                      <YAxis tick={{ fill: "#334155", fontSize: 10 }} unit=" dB" />
                      <Tooltip contentStyle={LIGHT_TOOLTIP} />
                      <Bar dataKey="siSdrDelta" name="SI-SDR Δ" radius={[3, 3, 0, 0]}>
                        {EXP6_OVERLAP_RECOVERY.map((entry) => (
                          <Cell key={entry.pair} fill={entry.siSdrDelta >= 0 ? "#0284C7" : "#DC2626"} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-[10px] text-amber-800 mt-1">
                  All 3 complete recovery attempts failed the recognition-confidence gate.
                </p>
              </div>
            </div>
          )}

          {tab === "exp37" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="lab-panel rounded-2xl p-4 space-y-2">
                <div className="font-mono text-xs font-semibold text-sky-700">
                  Exp 3 · Real English Demo (54.805 s)
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {EXP3_DEMO_STATS.map((s) => (
                    <div key={s.label} className="p-2 rounded bg-slate-50 border border-slate-200">
                      <div className="font-mono text-base font-bold text-sky-700">{s.value}</div>
                      <div className="text-[10px] text-slate-600">{s.label}</div>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-amber-900 p-2 rounded bg-amber-50 border border-amber-200">
                  No verified reference transcript → WER not calculated.
                </p>
              </div>
              <div className="lab-panel rounded-2xl p-4 space-y-2">
                <div className="font-mono text-xs font-semibold text-violet-700">
                  Exp 7 · Mock API Pipeline Run
                </div>
                <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                  {EXP7_MOCK_API_OUTPUT.map((o) => (
                    <div key={o.label} className="p-1.5 rounded bg-slate-50 border border-slate-200 flex justify-between">
                      <span className="text-slate-600">{o.label}</span>
                      <span className="font-mono font-bold text-sky-700">{o.value}</span>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-amber-900 p-2 rounded bg-amber-50 border border-amber-200">
                  Validates software contracts only, not semantic accuracy.
                </p>
              </div>
            </div>
          )}

          {tab === "metrics" && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 max-h-[300px] overflow-y-auto pr-1">
              {EVALUATION_METRICS.map((m) => (
                <div key={m.name} className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-sm space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-[9px] font-semibold text-violet-700">{m.category}</span>
                    <StatusBadge status={m.status} />
                  </div>
                  <div className="font-display text-xs font-semibold text-slate-900">{m.name}</div>
                  <div className="font-mono text-[10px] text-sky-700 truncate">{m.formulaOrSpec}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      }
      right={
        <LazyExperiments3DScene
          liteMode={liteMode}
          reducedMotion={reducedMotion}
          fallback={
            <div className="w-full h-full p-6 flex flex-col justify-center gap-2 font-mono text-xs text-slate-700">
              <div>Fallback (0-collar): 49.57% DER</div>
              <div>Learned (0-collar): 5.99% DER</div>
              <div>Sherpa ES2005a: 30.45% DER</div>
              <div>Nemotron ES2005a: 18.93% DER</div>
              <div>NOTSOFAR 7ch Nemotron: 9.66% DER</div>
            </div>
          }
        />
      }
    />
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 09 — VERIFICATION & LIMITATIONS (Sections 20–21)                     */
/* -------------------------------------------------------------------------- */
export function Slide09Verification({ liteMode, reducedMotion }: SlideProps) {
  const [tab, setTab] = useState<"verify" | "issues" | "limits">("verify");

  return (
    <SlideShell
      num="09"
      eyebrow="Verification Dashboard & Transparent Risks"
      title="Test Results, Known Issues & Limitations"
      reportRef="Report Sections 20–21"
      rightTitle="3D VERIFICATION TELEMETRY"
      left={
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "verify", label: "Verification Stats" },
                { id: "issues", label: "7 Known Issues" },
                { id: "limits", label: "6 Limitation Domains" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={tabClass(tab === t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === "verify" && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="lab-panel-cyan rounded-xl p-3">
                  <div className="font-mono text-2xl font-bold text-slate-900">241</div>
                  <div className="text-[11px] text-slate-600">Python compiled</div>
                </div>
                <div className="lab-panel rounded-xl p-3">
                  <div className="font-mono text-2xl font-bold text-sky-700">170 / 172</div>
                  <div className="text-[11px] text-slate-600">Imports (2 SciPy)</div>
                </div>
                <div className="lab-panel rounded-xl p-3">
                  <div className="font-mono text-2xl font-bold text-emerald-700">460</div>
                  <div className="text-[11px] text-slate-600">Pass (7 skip, 1 fail)</div>
                </div>
                <div className="lab-panel rounded-xl p-3">
                  <div className="font-mono text-2xl font-bold text-violet-700">13 · 200</div>
                  <div className="text-[11px] text-slate-600">API routes · Dev HTTP</div>
                </div>
              </div>
              <div className="lab-panel rounded-2xl p-4 space-y-2">
                <div className="font-mono text-xs font-semibold text-sky-800">
                  13 Exercised FastAPI Routes + CLI Checks
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {VERIFICATION_STATS.apiRoutes.map((r) => (
                    <span key={r} className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-[10px] text-slate-800">
                      {r}
                    </span>
                  ))}
                </div>
                <p className="text-[11px] text-amber-900 p-2 rounded bg-amber-50 border border-amber-200">
                  Frontend prod TypeScript build has unresolved field mismatches; 1 pre-existing
                  query-intent mock test failure documented on AI_Layer.
                </p>
              </div>
            </div>
          )}

          {tab === "issues" && (
            <div className="space-y-2">
              {VERIFICATION_STATS.knownIssues.map((issue, idx) => (
                <div key={issue} className="p-2.5 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-950 flex gap-2">
                  <span className="font-mono text-amber-800 font-bold">0{idx + 1}</span>
                  <span>{issue}</span>
                </div>
              ))}
            </div>
          )}

          {tab === "limits" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[330px] overflow-y-auto pr-1">
              {LIMITATIONS_BY_DOMAIN.map((dom) => (
                <div key={dom.domain} className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm">
                  <div className="font-mono text-[11px] font-semibold text-sky-700 mb-1">
                    {dom.domain}
                  </div>
                  <ul className="space-y-1 text-[11px] text-slate-600">
                    {dom.items.slice(0, 4).map((it) => (
                      <li key={it}>• {it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      }
      right={
        <LazyVerificationRingScene
          liteMode={liteMode}
          reducedMotion={reducedMotion}
          fallback={
            <div className="w-full h-full p-6 flex flex-col justify-center items-center font-mono text-xs text-slate-700 gap-2">
              <div className="text-2xl font-bold text-emerald-700">460 / 468 Passed</div>
              <div>241 Python Compiled · 13 API Routes · HTTP 200</div>
            </div>
          }
        />
      }
    />
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 10 — FUTURE WORK, VIVA & RUN GUIDE (Sections 22, 24, 26)             */
/* -------------------------------------------------------------------------- */
export function Slide10FutureViva({ liteMode, reducedMotion }: SlideProps) {
  const [tab, setTab] = useState<"roadmap" | "viva" | "run">("roadmap");
  const [group, setGroup] = useState("All");
  const [vivaQ, setVivaQ] = useState("");
  const [openViva, setOpenViva] = useState(1);

  const roadmap =
    group === "All"
      ? FUTURE_WORK_ROADMAP
      : FUTURE_WORK_ROADMAP.filter((i) => i.group === group);

  const filteredViva = useMemo(() => {
    const q = vivaQ.trim().toLowerCase();
    return q
      ? VIVA_QUESTIONS.filter(
          (v) =>
            v.question.toLowerCase().includes(q) ||
            v.answer.toLowerCase().includes(q) ||
            v.tags.some((t) => t.toLowerCase().includes(q))
        )
      : VIVA_QUESTIONS;
  }, [vivaQ]);

  return (
    <SlideShell
      num="10"
      eyebrow="Roadmap, Reproducibility & Defense"
      title="22 Future Directions, Run Guide & Viva"
      reportRef="Report Sections 22, 24, 26"
      rightTitle="3D 22-NODE ROADMAP HELIX"
      left={
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "roadmap", label: "22 Roadmap Items" },
                { id: "viva", label: "Viva Q&A (14)" },
                { id: "run", label: "Run Guide (5)" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={tabClass(tab === t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === "roadmap" && (
            <div className="space-y-2.5">
              <div className="flex flex-wrap gap-1">
                {["All", "Integration", "Persistence", "Evaluation", "AI Quality", "Privacy & Security", "Deployment"].map(
                  (g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGroup(g)}
                      className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                        group === g
                          ? "bg-violet-700 border-violet-800 text-white font-semibold"
                          : "bg-white border-slate-200 text-slate-600"
                      }`}
                    >
                      {g}
                    </button>
                  )
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[290px] overflow-y-auto pr-1">
                {roadmap.map((r) => (
                  <div key={r.id} className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-sm text-xs">
                    <span className="font-mono text-[10px] font-semibold text-sky-700 mr-1.5">
                      #{String(r.id).padStart(2, "0")}
                    </span>
                    <span className="text-slate-800">{r.title}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "viva" && (
            <div className="space-y-2.5">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={vivaQ}
                  onChange={(e) => setVivaQ(e.target.value)}
                  placeholder="Search VAD, DER, WER, 16 kHz, pgvector..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-sky-600"
                />
              </div>
              <div className="space-y-1.5 max-h-[275px] overflow-y-auto pr-1">
                {filteredViva.map((v) => (
                  <div key={v.id} className="rounded-xl bg-white border border-slate-200 overflow-hidden shadow-sm">
                    <button
                      type="button"
                      onClick={() => setOpenViva(openViva === v.id ? 0 : v.id)}
                      className="w-full p-2.5 text-left font-display text-xs font-semibold text-slate-900 hover:bg-slate-50"
                    >
                      <span className="font-mono text-sky-700 mr-1.5">Q{String(v.id).padStart(2, "0")}</span>
                      {v.question}
                    </button>
                    {openViva === v.id && (
                      <p className="px-3 pb-2.5 text-[11px] text-slate-600 leading-relaxed">
                        {v.answer}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "run" && (
            <div className="space-y-2.5 max-h-[330px] overflow-y-auto pr-1">
              {RUN_GUIDE_COMMANDS.map((c) => (
                <CopyCodeBlock key={c.service} label={c.service} code={c.commands} url={c.url} />
              ))}
            </div>
          )}
        </div>
      }
      right={
        <LazyRoadmapHelixScene
          liteMode={liteMode}
          reducedMotion={reducedMotion}
          fallback={
            <div className="w-full h-full p-6 flex items-center justify-center font-mono text-xs text-sky-800">
              22 Future Directions across 6 Engineering Tracks
            </div>
          }
        />
      }
    />
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 11 — TEAM ATTRIBUTION & OUTLINE (Sections 6.2 & 25)                  */
/* -------------------------------------------------------------------------- */
export function Slide11Team({ liteMode, reducedMotion }: SlideProps) {
  const [tab, setTab] = useState<"attribution" | "outline">("attribution");

  return (
    <SlideShell
      num="11"
      eyebrow="Attribution & Presentation Guide"
      title="Repository Ownership & 12-Slide Plan"
      reportRef="Report Sections 6.2 & 25"
      rightTitle="3D REPOSITORY CONSTELLATION"
      left={
        <div className="space-y-4">
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setTab("attribution")}
              className={tabClass(tab === "attribution")}
            >
              Attribution &amp; 4 Scopes
            </button>
            <button
              type="button"
              onClick={() => setTab("outline")}
              className={tabClass(tab === "outline")}
            >
              12-Slide Report Outline
            </button>
          </div>

          {tab === "attribution" ? (
            <div className="space-y-3">
              <div className="lab-panel-cyan rounded-2xl p-4">
                <div className="font-mono text-xs font-semibold text-sky-700">Documented Repository</div>
                <div className="font-display text-lg font-bold text-slate-900 mt-0.5">
                  PrithvirajSinghChauhan8444 / Audio_File
                </div>
                <p className="text-xs text-amber-900 mt-2 p-2 rounded bg-amber-50 border border-amber-200">
                  Accuracy note: Additional team member and faculty supervisor names are
                  absent from the Markdown source report and are intentionally not invented.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  "Scope 1 · DSP & Speech Processing",
                  "Scope 2 · AI Processing & Extraction",
                  "Scope 3 · AI Memory & RAG",
                  "Scope 4 · Database & Vector KB",
                ].map((s) => (
                  <div key={s} className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm font-mono text-xs text-slate-800">
                    {s}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[320px] overflow-y-auto pr-1">
              {PRESENTATION_SLIDES_OUTLINE.map((s) => (
                <div key={s.slide} className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-sm">
                  <div className="font-mono text-[10px] font-semibold text-violet-700">Slide {s.slide}</div>
                  <div className="font-display text-xs font-semibold text-slate-900">{s.title}</div>
                  <p className="text-[10px] text-slate-600 mt-0.5 line-clamp-2">{s.summary}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      }
      right={
        <LazyBranchConstellationScene
          activeBranchId="integrate"
          onSelectBranch={() => {}}
          liteMode={liteMode}
          reducedMotion={reducedMotion}
          fallback={
            <div className="w-full h-full flex items-center justify-center font-mono text-xs text-sky-800">
              PrithvirajSinghChauhan8444/Audio_File
            </div>
          }
        />
      }
    />
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 12 — CONCLUSION & REFERENCES (Sections 23 & 27)                      */
/* -------------------------------------------------------------------------- */
export function Slide12ConclusionRefs({ liteMode, reducedMotion }: SlideProps) {
  const [tab, setTab] = useState<"conclusion" | "refs" | "policy">("conclusion");

  return (
    <SlideShell
      num="12"
      eyebrow="Conclusion & Verified References"
      title="TURNING CONVERSATIONS INTO SEARCHABLE KNOWLEDGE."
      reportRef="Report Sections 23 & 27"
      rightTitle="3D KNOWLEDGE TRANSFORMATION CORE"
      left={
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "conclusion", label: "Final Conclusion" },
                { id: "refs", label: "18 Repo References" },
                { id: "policy", label: "IEEE Format & Data Rule" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={tabClass(tab === t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === "conclusion" && (
            <div className="space-y-4">
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                The central engineering contribution is <strong className="text-slate-900">preserving evidence across
                every stage</strong>—from 16 kHz DSP normalization, VAD, diarization, and
                timestamped clips to STT, identity verification, knowledge updates, and
                cited RAG answers.
              </p>
              <div className="p-4 rounded-xl bg-sky-50 border border-sky-300 text-xs sm:text-sm text-sky-900">
                <strong>Defensible Status:</strong> &ldquo;A verified component prototype
                with real DSP measurements, modular AI pipeline structure, application
                interfaces and a defined integration roadmap.&rdquo;
              </div>
              <div className="font-display text-2xl sm:text-3xl font-bold tracking-[0.22em] text-violet-700 pt-1">
                THANK YOU
              </div>
            </div>
          )}

          {tab === "refs" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[320px] overflow-y-auto pr-1">
              {REPO_REFERENCES.map((ref, i) => (
                <a
                  key={ref.url}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white border border-slate-200 hover:border-sky-500 transition flex items-center justify-between gap-2 group shadow-sm"
                >
                  <div className="min-w-0">
                    <div className="font-mono text-[9px] text-slate-500">
                      REF {String(i + 1).padStart(2, "0")} · {ref.category}
                    </div>
                    <div className="text-[11px] font-medium text-slate-900 group-hover:text-sky-700 truncate">
                      {ref.title}
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-700 shrink-0" />
                </a>
              ))}
            </div>
          )}

          {tab === "policy" && (
            <div className="space-y-2.5 text-[11px] font-mono text-slate-700">
              <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm">
                <span className="text-sky-700 font-semibold block mb-0.5">Reported Numbers Rule:</span>
                All numerical results are repository-reported with exact recording, method,
                and collar policy. DER is never converted to overall accuracy or WER.
              </div>
              <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm">
                <span className="text-sky-700 font-semibold block mb-0.5">IEEE Format:</span>
                Journal / Conference / Book / Web Model-Card formats documented in Section 27.
              </div>
            </div>
          )}
        </div>
      }
      right={
        <LazyAudioCoreScene
          mode="transform"
          liteMode={liteMode}
          reducedMotion={reducedMotion}
        />
      }
    />
  );
}
