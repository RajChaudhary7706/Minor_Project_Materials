"use client";

import React, { useState } from "react";
import { AlertTriangle, ArrowRight, MonitorPlay, Sparkles } from "lucide-react";
import {
  LazyArchitectureFlowScene,
  LazyAudioCoreScene,
  LazyBranchConstellationScene,
  LazyMixtureWavesScene,
  LazySixStagePipelineScene,
  LazySpeakerEmbeddingScene,
  LazySpeakerTimelineScene,
} from "@/components/three/Lazy3DScenes";
import { StatusBadge } from "@/components/ui/LabPrimitives";
import {
  AI_STAGES,
  DSP_GLOSSARY,
  DSP_SUBSECTIONS,
  KNOWLEDGE_RELATIONSHIPS,
} from "@/data/dspAndAiData";
import {
  ARCHITECTURE_NODES,
  IMPACT_USE_CASES,
  INDEX_TERMS,
  INTENDED_WORKFLOW_STEPS,
  MAJOR_CONTRIBUTIONS,
  MATH_MODELS,
  MODULE_CONTRACTS,
  REPO_BRANCHES,
} from "@/data/reportData";
import { TIMELINE_SEGMENTS_3D, TimelineSegment3D } from "@/data/sceneData";

interface SlideProps {
  liteMode: boolean;
  reducedMotion: boolean;
  onJumpSlide?: (index: number) => void;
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

/* -------------------------------------------------------------------------- */
/* SLIDE 01 — HERO & OVERVIEW (Sections 1–6)                                  */
/* -------------------------------------------------------------------------- */
export function Slide01Overview({
  liteMode,
  reducedMotion,
  onJumpSlide,
}: SlideProps) {
  const [tab, setTab] = useState<"hero" | "flow" | "branches" | "impact">("hero");
  const [activeStep, setActiveStep] = useState(0);
  const [branchId, setBranchId] = useState("integrate");

  const activeBranch =
    REPO_BRANCHES.find((b) => b.id === branchId) ?? REPO_BRANCHES[4];

  return (
    <SlideShell
      num="01"
      eyebrow="Multi-Speaker Conversation Intelligence"
      title="FROM MEETING AUDIO TO SEARCHABLE INSIGHTS"
      reportRef="Report Sections 1–6"
      rightTitle={
        tab === "branches"
          ? "3D BRANCH CONSTELLATION"
          : "3D AUDIO INTELLIGENCE CORE"
      }
      left={
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "hero", label: "Core Overview" },
                { id: "flow", label: "10-Step Flow" },
                { id: "branches", label: "5 Repo Branches" },
                { id: "impact", label: "Impact & Terms" },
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

          {tab === "hero" && (
            <div className="space-y-4">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                An integrated engineering framework that transforms raw conversation
                recordings into structured, speaker-aware, and evidence-linked
                knowledge—combining 16 kHz DSP conditioning, learned diarization,
                speech-to-text, speaker verification, knowledge graph updates, and
                grounded retrieval.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="lab-panel rounded-xl p-3">
                  <div className="font-mono text-lg font-bold text-sky-700">5.99%</div>
                  <div className="text-[11px] text-slate-600">0-collar DER (30 s)</div>
                </div>
                <div className="lab-panel rounded-xl p-3">
                  <div className="font-mono text-lg font-bold text-slate-900">16 kHz</div>
                  <div className="text-[11px] text-slate-600">Canonical Mono</div>
                </div>
                <div className="lab-panel rounded-xl p-3">
                  <div className="font-mono text-lg font-bold text-violet-700">6 Stages</div>
                  <div className="text-[11px] text-slate-600">AI Pipeline</div>
                </div>
                <div className="lab-panel rounded-xl p-3">
                  <div className="font-mono text-lg font-bold text-emerald-700">460 / 468</div>
                  <div className="text-[11px] text-slate-600">Pytest Passes</div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-600 leading-relaxed shadow-sm">
                <strong className="text-slate-900">Abstract Scope:</strong> Evaluated at{" "}
                <span className="text-sky-700 font-semibold">5.99% DER</span> vs{" "}
                <span className="text-amber-700 font-semibold">49.57%</span> energy-VAD
                fallback on one annotated 30 s meeting; explicitly avoids claiming
                universal accuracy, complete overlap separation, or deployed pgvector
                persistence.
              </div>

              <div className="flex flex-wrap gap-2.5">
                {onJumpSlide && (
                  <>
                    <button
                      type="button"
                      onClick={() => onJumpSlide(2)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-700 text-white font-display font-semibold text-xs sm:text-sm hover:bg-sky-800 transition shadow-sm"
                    >
                      <span>View Architecture</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onJumpSlide(7)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 font-display font-medium text-xs sm:text-sm hover:border-violet-400 hover:text-violet-800 transition shadow-sm"
                    >
                      <MonitorPlay className="w-4 h-4 text-violet-700" />
                      <span>Measured Results</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          )}

          {tab === "flow" && (
            <div className="lab-panel-cyan rounded-2xl p-4 space-y-3">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {INTENDED_WORKFLOW_STEPS.map((s, idx) => (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`p-2 rounded-lg text-left border transition ${
                      idx === activeStep
                        ? "bg-sky-50 border-sky-500 text-slate-900"
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <div className="font-mono text-[10px] text-sky-700 font-semibold">
                      {String(s.step).padStart(2, "0")} · {s.layer}
                    </div>
                    <div className="text-[11px] font-medium line-clamp-1 mt-0.5">
                      {s.title}
                    </div>
                  </button>
                ))}
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="font-mono text-xs text-sky-700 font-semibold">
                  STEP {INTENDED_WORKFLOW_STEPS[activeStep].step} / 10
                </div>
                <div className="font-display text-base font-bold text-slate-900 mt-0.5">
                  {INTENDED_WORKFLOW_STEPS[activeStep].title}
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  {INTENDED_WORKFLOW_STEPS[activeStep].detail}
                </p>
              </div>
            </div>
          )}

          {tab === "branches" && (
            <div className="lab-panel-violet rounded-2xl p-4 space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {REPO_BRANCHES.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBranchId(b.id)}
                    className={`px-2.5 py-1 rounded-lg font-mono text-[11px] border transition ${
                      b.id === branchId
                        ? "bg-violet-700 border-violet-800 text-white font-semibold"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:text-slate-900"
                    }`}
                  >
                    {b.name}
                  </button>
                ))}
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-bold text-sky-800">
                    {activeBranch.name}
                  </span>
                  <StatusBadge status={activeBranch.status} />
                </div>
                <p className="text-xs text-slate-700">{activeBranch.summary}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {activeBranch.highlights.slice(0, 4).map((h) => (
                    <div
                      key={h}
                      className="p-2 rounded bg-white border border-slate-200 text-[11px] text-slate-700"
                    >
                      ▸ {h}
                    </div>
                  ))}
                </div>
                {activeBranch.honestNote && (
                  <p className="text-[11px] text-amber-900 p-2 rounded bg-amber-50 border border-amber-300">
                    {activeBranch.honestNote}
                  </p>
                )}
              </div>
            </div>
          )}

          {tab === "impact" && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {IMPACT_USE_CASES.map((u) => (
                  <div
                    key={u.title}
                    className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-sm"
                  >
                    <div className="font-display text-xs font-semibold text-slate-900">
                      {u.title}
                    </div>
                    <p className="text-[11px] text-slate-600 mt-0.5 line-clamp-2">
                      {u.description}
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {INDEX_TERMS.map((term) => (
                  <span
                    key={term}
                    className="px-2 py-0.5 rounded bg-slate-100 border border-slate-300 font-mono text-[10px] text-slate-800"
                  >
                    {term}
                  </span>
                ))}
              </div>
              <p className="text-[11px] text-amber-900 p-2.5 rounded-lg bg-amber-50 border border-amber-300">
                Consent, access control, encryption, and retention policies are required
                for recordings and voice profiles; automated extractions must stay verifiable.
              </p>
            </div>
          )}
        </div>
      }
      right={
        tab === "branches" ? (
          <LazyBranchConstellationScene
            activeBranchId={branchId}
            onSelectBranch={setBranchId}
            liteMode={liteMode}
            reducedMotion={reducedMotion}
            fallback={
              <div className="w-full h-full p-6 flex flex-col justify-center gap-2 font-mono text-xs text-slate-700">
                {REPO_BRANCHES.map((b) => (
                  <div key={b.id} className="p-2 rounded bg-white border border-slate-200">
                    {b.name} — {b.role}
                  </div>
                ))}
              </div>
            }
          />
        ) : (
          <LazyAudioCoreScene
            mode="hero"
            liteMode={liteMode}
            reducedMotion={reducedMotion}
          />
        )
      }
    />
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 02 — PROBLEM & MATHEMATICAL FOUNDATIONS (Sections 7–10)              */
/* -------------------------------------------------------------------------- */
export function Slide02Problem({ liteMode, reducedMotion }: SlideProps) {
  const [tab, setTab] = useState<"math" | "problem" | "contributions">("math");
  const [formulaId, setFormulaId] = useState(MATH_MODELS[0].id);
  const formula = MATH_MODELS.find((m) => m.id === formulaId) ?? MATH_MODELS[0];

  return (
    <SlideShell
      num="02"
      eyebrow="Problem, Motivation & Math Foundations"
      title="Why Raw Audio & Flat Transcripts Fail"
      reportRef="Report Sections 7–10"
      rightTitle="3D ACOUSTIC MIXTURE s₁[n] + s₂[n] + n[n]"
      left={
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "math", label: "Math Models (4)" },
                { id: "problem", label: "Problem & Challenges" },
                { id: "contributions", label: "7 Contributions" },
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

          {tab === "math" && (
            <div className="lab-panel-cyan rounded-2xl p-5 space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {MATH_MODELS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setFormulaId(m.id)}
                    className={`px-2.5 py-1 rounded text-[11px] font-mono border transition ${
                      m.id === formulaId
                        ? "bg-sky-50 border-sky-500 text-sky-900 font-semibold"
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {m.title.split(" ").slice(0, 2).join(" ")}
                  </button>
                ))}
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 font-mono text-base sm:text-xl text-sky-800 font-semibold overflow-x-auto">
                {formula.formula}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {formula.variables.map((v) => (
                  <div key={v.symbol} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                    <div className="font-mono text-xs font-semibold text-sky-700">{v.symbol}</div>
                    <p className="text-[11px] text-slate-600 mt-0.5">{v.meaning}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-600">{formula.note}</p>
            </div>
          )}

          {tab === "problem" && (
            <div className="lab-panel rounded-2xl p-5 space-y-3">
              <p className="text-xs sm:text-sm text-slate-600">
                A raw recording does not immediately reveal speech boundaries, anonymous vs
                real speaker identity, overlapping turns, commitment types, or evidence provenance.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {[
                  "1. Was speech present in this interval?",
                  "2. Who is associated with that speech?",
                  "3. Is a real name verified or anonymous?",
                  "4. What exact words were spoken?",
                  "5. Fact, proposal, decision, or commitment?",
                  "6. What verbatim evidence supports it?",
                  "7. How does it update older knowledge?",
                  "8. What to return when evidence is absent?",
                ].map((q) => (
                  <div key={q} className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-800">
                    {q}
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "contributions" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {MAJOR_CONTRIBUTIONS.map((c) => (
                <div key={c.num} className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm">
                  <div className="font-mono text-[10px] font-semibold text-sky-700">
                    {c.num} · {c.title}
                  </div>
                  <p className="text-[11px] text-slate-600 mt-1">{c.detail}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      }
      right={
        <LazyMixtureWavesScene
          liteMode={liteMode}
          reducedMotion={reducedMotion}
          fallback={
            <div className="w-full h-full flex items-center justify-center font-mono text-xs text-sky-800 p-6 text-center">
              x[n] = s₁[n] + s₂[n] + … + sₖ[n] + n[n]
            </div>
          }
        />
      }
    />
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 03 — SYSTEM ARCHITECTURE & CONTRACTS (Section 11)                    */
/* -------------------------------------------------------------------------- */
export function Slide03Architecture({ liteMode, reducedMotion }: SlideProps) {
  const [selectedId, setSelectedId] = useState(ARCHITECTURE_NODES[1].id);
  const [tab, setTab] = useState<"layers" | "contracts">("layers");
  const node =
    ARCHITECTURE_NODES.find((n) => n.id === selectedId) ?? ARCHITECTURE_NODES[0];

  return (
    <SlideShell
      num="03"
      eyebrow="Five-Area System Architecture"
      title="Decoupled Data Flow & Hand-Off Contracts"
      reportRef="Report Section 11"
      rightTitle="3D ARCHITECTURE PRISM FLOW"
      left={
        <div className="space-y-4">
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setTab("layers")}
              className={tabClass(tab === "layers")}
            >
              5 Architecture Areas
            </button>
            <button
              type="button"
              onClick={() => setTab("contracts")}
              className={tabClass(tab === "contracts")}
            >
              Canonical Contracts (2)
            </button>
          </div>

          {tab === "layers" ? (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {ARCHITECTURE_NODES.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setSelectedId(n.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-mono border transition ${
                      n.id === selectedId
                        ? "bg-sky-50 border-sky-500 text-sky-900 font-semibold"
                        : "bg-white border-slate-200 text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {n.area}
                  </button>
                ))}
              </div>
              <div className="lab-panel-cyan rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-sky-700">{node.area}</span>
                  <StatusBadge status={node.status} />
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {node.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">{node.summary}</p>
                <div className="space-y-1.5">
                  {node.details.map((d) => (
                    <div
                      key={d}
                      className="p-2 rounded bg-slate-50 border border-slate-200 text-xs text-slate-800"
                    >
                      ▸ {d}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {MODULE_CONTRACTS.map((c) => (
                <div key={c.name} className="lab-panel rounded-2xl p-4 space-y-2">
                  <div className="font-mono text-[10px] font-semibold text-violet-700">{c.direction}</div>
                  <div className="font-mono text-base font-bold text-sky-800">{c.name}</div>
                  <ul className="space-y-1 text-[11px] font-mono text-slate-800">
                    {c.fields.slice(0, 4).map((f) => (
                      <li key={f} className="p-1.5 rounded bg-slate-50 border border-slate-200">
                        {f}
                      </li>
                    ))}
                  </ul>
                  <p className="text-[11px] text-amber-900 p-2 rounded bg-amber-50 border border-amber-300">
                    {c.honesty}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      }
      right={
        <LazyArchitectureFlowScene
          selectedNodeId={selectedId}
          onSelectNode={(id) => {
            setSelectedId(id);
            setTab("layers");
          }}
          liteMode={liteMode}
          reducedMotion={reducedMotion}
          fallback={
            <div className="w-full h-full p-6 flex flex-col justify-center gap-2 font-mono text-xs text-slate-700">
              {ARCHITECTURE_NODES.map((n) => (
                <div key={n.id} className="p-2 rounded bg-white border border-slate-200">
                  {n.area}: {n.title}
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
/* SLIDE 04 — THE DSP ENGINE (Section 12.1–12.16)                             */
/* -------------------------------------------------------------------------- */
export function Slide04Dsp({ liteMode, reducedMotion }: SlideProps) {
  const [tab, setTab] = useState<"specs" | "clustering" | "glossary">("specs");
  const [subId, setSubId] = useState(DSP_SUBSECTIONS[2].id);
  const [scene3d, setScene3d] = useState<"embeddings" | "timeline">("embeddings");
  const [regime, setRegime] = useState<"tight" | "tuned" | "loose">("tuned");
  const [selectedSeg, setSelectedSeg] = useState<TimelineSegment3D>(
    TIMELINE_SEGMENTS_3D[1]
  );

  const sub = DSP_SUBSECTIONS.find((s) => s.id === subId) ?? DSP_SUBSECTIONS[0];

  return (
    <SlideShell
      num="04"
      eyebrow="Digital Signal Processing Laboratory"
      title="The DSP Engine — Understanding Sound"
      reportRef="Report Section 12 (12.1–12.16)"
      rightTitle={
        scene3d === "embeddings"
          ? "3D SPEAKER EMBEDDING SPACE"
          : "3D TIMELINE & OVERLAP SCHEMA"
      }
      left={
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5">
              {(
                [
                  { id: "specs", label: "16 DSP Stages" },
                  { id: "clustering", label: "Clustering & Overlap" },
                  { id: "glossary", label: "Glossary" },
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

            <div className="flex gap-1 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setScene3d("embeddings")}
                className={`px-2.5 py-1 rounded border ${
                  scene3d === "embeddings"
                    ? "bg-violet-700 border-violet-800 text-white font-semibold"
                    : "bg-white border-slate-200 text-slate-600"
                }`}
              >
                3D Embeddings
              </button>
              <button
                type="button"
                onClick={() => setScene3d("timeline")}
                className={`px-2.5 py-1 rounded border ${
                  scene3d === "timeline"
                    ? "bg-sky-600 border-sky-700 text-white font-semibold"
                    : "bg-white border-slate-200 text-slate-600"
                }`}
              >
                3D Timeline
              </button>
            </div>
          </div>

          {tab === "specs" && (
            <div className="space-y-3">
              <div className="grid grid-cols-4 gap-1.5">
                {DSP_SUBSECTIONS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSubId(s.id)}
                    className={`p-2 rounded-lg text-left border transition ${
                      s.id === subId
                        ? "bg-sky-50 border-sky-500 text-slate-900"
                        : "bg-white border-slate-200 text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <div className="font-mono text-[9px] font-semibold text-sky-700">{s.num}</div>
                    <div className="text-[11px] font-medium truncate">{s.title}</div>
                  </button>
                ))}
              </div>
              <div className="lab-panel-cyan rounded-2xl p-4 space-y-2.5">
                <div className="font-display text-lg font-bold text-slate-900">
                  {sub.num} {sub.title}
                </div>
                {sub.formula && (
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 font-mono text-xs sm:text-sm text-sky-800 font-semibold overflow-x-auto">
                    {sub.formula}
                  </div>
                )}
                <p className="text-xs sm:text-sm text-slate-700">{sub.summary}</p>
                {sub.caveat && (
                  <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-300 text-[11px] text-amber-900 flex items-start gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                    <span>{sub.caveat}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === "clustering" && (
            <div className="lab-panel-violet rounded-2xl p-4 space-y-3">
              <div className="font-display text-base font-semibold text-slate-900">
                Complete-Linkage Threshold &amp; Segment Metadata
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "tight", label: "Tight (Over-split)" },
                    { id: "tuned", label: "Development-Tuned" },
                    { id: "loose", label: "Loose (Over-merge)" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setRegime(opt.id);
                      setScene3d("embeddings");
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-mono border ${
                      regime === opt.id
                        ? "bg-violet-700 border-violet-800 text-white font-semibold"
                        : "bg-slate-50 border-slate-200 text-slate-700"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-2 gap-2 font-mono text-[11px]">
                <div>
                  <span className="text-slate-500">segment_id: </span>
                  <span className="text-slate-900 font-semibold">{selectedSeg.id}</span>
                </div>
                <div>
                  <span className="text-slate-500">speaker_label: </span>
                  <span className="text-sky-700 font-semibold">{selectedSeg.speaker}</span>
                </div>
                <div>
                  <span className="text-slate-500">overlap_state: </span>
                  <span className={selectedSeg.overlap ? "text-amber-700 font-semibold" : "text-emerald-700 font-semibold"}>
                    {selectedSeg.overlap ? "true (retained)" : "false"}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500">timestamps: </span>
                  <span className="text-slate-900">start_time / end_time</span>
                </div>
              </div>
              <p className="text-[11px] text-amber-900 p-2.5 rounded-lg bg-amber-50 border border-amber-300">
                Overlap detection flags concurrent speakers; experimental source separation
                in overlap_lab failed the recognition-confidence gate across all 3 attempts.
              </p>
            </div>
          )}

          {tab === "glossary" && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {DSP_GLOSSARY.map((g) => (
                <div key={g.term} className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-sm">
                  <div className="font-mono text-[11px] font-semibold text-sky-700">{g.term}</div>
                  <p className="text-[11px] text-slate-600 mt-0.5">{g.def}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      }
      right={
        scene3d === "embeddings" ? (
          <LazySpeakerEmbeddingScene
            regime={regime}
            liteMode={liteMode}
            reducedMotion={reducedMotion}
            fallback={
              <div className="w-full h-full flex items-center justify-center font-mono text-xs text-violet-800 p-6 text-center">
                3D Embedding Projection (192-D / 512-D) · Regime: {regime}
              </div>
            }
          />
        ) : (
          <LazySpeakerTimelineScene
            selectedSegmentId={selectedSeg.id}
            onSelectSegment={(s) => {
              setSelectedSeg(s);
              setTab("clustering");
            }}
            liteMode={liteMode}
            fallback={
              <div className="w-full h-full flex items-center justify-center font-mono text-xs text-sky-800 p-6 text-center">
                Timeline Segment Schema: {selectedSeg.id} ({selectedSeg.speaker})
              </div>
            }
          />
        )
      }
    />
  );
}

/* -------------------------------------------------------------------------- */
/* SLIDE 05 — AI INTELLIGENCE ENGINE (Section 13.1–13.6)                      */
/* -------------------------------------------------------------------------- */
export function Slide05Ai({ liteMode, reducedMotion }: SlideProps) {
  const [stage, setStage] = useState(1);
  const [tab, setTab] = useState<"pipeline" | "relations">("pipeline");
  const current = AI_STAGES.find((s) => s.stage === stage) ?? AI_STAGES[0];

  return (
    <SlideShell
      num="05"
      eyebrow="Six-Stage Modular AI Pipeline"
      title="From Speech to Grounded Intelligence"
      reportRef="Report Section 13 (13.1–13.6)"
      rightTitle="3D SIX-STAGE AI PIPELINE"
      left={
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setTab("pipeline")}
                className={tabClass(tab === "pipeline")}
              >
                6 Pipeline Stages
              </button>
              <button
                type="button"
                onClick={() => setTab("relations")}
                className={tabClass(tab === "relations")}
              >
                5 Edges &amp; Pronoun Rule
              </button>
            </div>
            <div className="flex gap-1">
              {AI_STAGES.map((st) => (
                <button
                  key={st.stage}
                  type="button"
                  onClick={() => {
                    setStage(st.stage);
                    setTab("pipeline");
                  }}
                  className={`px-2 py-1 rounded text-[11px] font-mono border ${
                    st.stage === stage
                      ? "bg-sky-50 border-sky-500 text-sky-900 font-semibold"
                      : "bg-white border-slate-200 text-slate-600"
                  }`}
                >
                  S{st.stage}
                </button>
              ))}
            </div>
          </div>

          {tab === "pipeline" ? (
            <div className="lab-panel-cyan rounded-2xl p-5 space-y-3">
              <div className="font-mono text-xs font-semibold text-violet-700">{current.subtitle}</div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Stage {current.stage}: {current.title}
              </h3>
              <ul className="space-y-1.5">
                {current.operations.map((op) => (
                  <li key={op} className="p-2 rounded bg-slate-50 border border-slate-200 text-xs text-slate-800">
                    ▸ {op}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5">
                {current.providers.map((p) => (
                  <span key={p} className="px-2 py-0.5 rounded bg-sky-50 border border-sky-200 font-mono text-[10px] text-sky-800">
                    {p}
                  </span>
                ))}
              </div>
              <p className="text-[11px] text-amber-900 p-2.5 rounded-lg bg-amber-50 border border-amber-300">
                {current.honestyNote}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {KNOWLEDGE_RELATIONSHIPS.map((rel) => (
                  <div key={rel.type} className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm">
                    <span className="inline-block px-2 py-0.5 rounded border border-slate-300 bg-slate-50 font-mono text-[11px] font-semibold text-slate-900 mb-1">
                      {rel.type}
                    </span>
                    <p className="text-[11px] text-slate-600">{rel.description}</p>
                  </div>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-sky-50 border border-sky-300 font-mono text-xs text-sky-900">
                Pronoun Rule: &ldquo;I&apos;ll handle it.&rdquo; → resolved to explicit
                speaker, action &amp; deadline only when conversational context supports it.
              </div>
            </div>
          )}
        </div>
      }
      right={
        <LazySixStagePipelineScene
          activeStage={stage}
          onSelectStage={(s) => {
            setStage(s);
            setTab("pipeline");
          }}
          liteMode={liteMode}
          reducedMotion={reducedMotion}
          fallback={
            <div className="w-full h-full p-6 grid grid-cols-2 gap-2 items-center font-mono text-xs text-slate-700">
              {AI_STAGES.map((st) => (
                <div key={st.stage} className="p-2 rounded bg-white border border-slate-200">
                  S{st.stage}: {st.title}
                </div>
              ))}
            </div>
          }
        />
      }
    />
  );
}
