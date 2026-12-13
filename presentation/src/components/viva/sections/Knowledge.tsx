"use client";

import React, { useRef, useState } from "react";
import { useReducedMotion, useStationReveal } from "../motion";
import { StationHeader } from "../ui";

interface DbTableDetail {
  name: string;
  relation: string;
  stores: string;
}

interface DbLayer {
  id: string;
  label: string;
  tablesSummary: string;
  line: string;
  highlight?: boolean;
  badge?: string;
  mechanism: string;
  tables: DbTableDetail[];
}

const DB_LAYERS: DbLayer[] = [
  {
    id: "tenancy",
    label: "Tenancy & Registry",
    tablesSummary: "users · workspaces · projects · speakers",
    line: "Isolates data per workspace and stores registered speaker profiles.",
    mechanism: "users → owns → workspaces → contains projects & registers speakers",
    tables: [
      {
        name: "users",
        relation: "1 : N → workspaces",
        stores: "Account owners who create and manage isolated workspaces.",
      },
      {
        name: "workspaces",
        relation: "1 : N → projects, speakers",
        stores: "Tenant isolation boundary for all retrieval and access.",
      },
      {
        name: "projects",
        relation: "1 : N → sessions",
        stores: "Groups related meeting sessions under one initiative.",
      },
      {
        name: "speakers",
        relation: "Registered in workspace",
        stores: "Known speaker profiles matched to anonymous SPEAKER_XX labels.",
      },
    ],
  },
  {
    id: "sessions",
    label: "Sessions & Transcripts",
    tablesSummary: "sessions · utterances",
    line: "Stores each meeting record with timestamped, verbatim spoken turns.",
    mechanism: "projects → groups → sessions → records → utterances (start/end + quote)",
    tables: [
      {
        name: "sessions",
        relation: "1 : N → utterances, content_units",
        stores: "Core meeting record linking input source, summaries, and runs.",
      },
      {
        name: "utterances",
        relation: "Belongs to session + speaker",
        stores: "Timestamped spoken turns with start/end times and verbatim text.",
      },
    ],
  },
  {
    id: "knowledge",
    label: "Knowledge Graph",
    tablesSummary: "content_units · edges · change_log",
    line: "Saves facts, decisions, and tasks; links reinforces, supersedes, and contradicts edges with an immutable audit log.",
    highlight: true,
    badge: "Core memory",
    mechanism: "SimilarityMatcher (≥ 0.85) → RelationshipClassifier → edges + change_log",
    tables: [
      {
        name: "content_units",
        relation: "Extracted from sessions",
        stores: "Normalized facts, decisions, and action items with status & citations.",
      },
      {
        name: "edges",
        relation: "Links source → target units",
        stores: "Typed memory relations: reinforces (+0.1), supersedes, or contradicts.",
      },
      {
        name: "change_log",
        relation: "Tracks content_units",
        stores: "Immutable audit trail of status transitions and retired decisions.",
      },
    ],
  },
  {
    id: "summaries",
    label: "Multi-Session Summaries",
    tablesSummary: "session_summaries · project_summaries",
    line: "Persists per-session highlights and rolling 10-session project milestones.",
    mechanism: "sessions → 1:1 session_summaries | projects → 1:1 project_summaries",
    tables: [
      {
        name: "session_summaries",
        relation: "1 : 1 ← sessions",
        stores: "Per-meeting narrative summary and up to 10 discussion highlights.",
      },
      {
        name: "project_summaries",
        relation: "1 : 1 ← projects",
        stores: "Rolling summary across the last 10 sessions (up to 15 milestones).",
      },
    ],
  },
  {
    id: "provenance",
    label: "DSP & Run Provenance",
    tablesSummary: "dsp_artifacts · pipeline_runs",
    line: "Logs audio conditioning, speaker segments, overlap flags, and model execution history.",
    mechanism: "sessions → 1:1 dsp_artifacts | sessions → 1:N pipeline_runs",
    tables: [
      {
        name: "dsp_artifacts",
        relation: "1 : 1 ← sessions",
        stores: "16 kHz mono metadata, speaker segments, overlap flags, and WAV clips.",
      },
      {
        name: "pipeline_runs",
        relation: "1 : N ← sessions",
        stores: "Execution audit log: provider, model, timings, and run status.",
      },
    ],
  },
];

const DB_PIPELINE_STEPS = [
  { step: "01", title: "Ingest & Store", detail: "Save session + verbatim utterances" },
  { step: "02", title: "Extract Units", detail: "Write facts, decisions & tasks" },
  { step: "03", title: "Classify Edges", detail: "Match ≥ 0.85 → reinforce / supersede" },
  { step: "04", title: "Audit & Rank", detail: "Log changes & weight active reads" },
];

const STATUS_WEIGHTS = [
  { status: "ACTIVE", weight: "1.00", tone: "text-[var(--signal)]", bar: "bg-[var(--signal)]", width: "100%" },
  { status: "FLAGGED", weight: "0.70", tone: "text-[var(--amber-soft)]", bar: "bg-[var(--amber)]", width: "70%" },
  { status: "SUPERSEDED", weight: "0.35", tone: "text-white/75", bar: "bg-white/50", width: "35%" },
  { status: "RETRACTED", weight: "0.00", tone: "text-white/40", bar: "bg-white/20", width: "6%" },
];

export function Knowledge() {
  const reduced = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const [selectedLayerId, setSelectedLayerId] = useState("knowledge");
  useStationReveal(root, reduced);

  const activeLayer =
    DB_LAYERS.find((layer) => layer.id === selectedLayerId) ?? DB_LAYERS[2];

  return (
    <section
      id="knowledge"
      ref={root}
      className="wedge-pattern flex min-h-[100svh] flex-col justify-center border-b border-[var(--rule-strong)] bg-[var(--foam-0)] px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <StationHeader
          index="06"
          label="Database layer · src/database/"
          title="13 tables, zero lost evidence"
          lede="Every meeting is persisted across five linked table groups—isolating workspaces, preserving verbatim utterances, and tracking how decisions evolve."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)] lg:items-stretch">
          {/* Left column: Interactive 5-layer schema breakdown */}
          <div className="plate-paper flex flex-col justify-between p-5 sm:p-6" data-reveal>
            <div>
              <div className="flex items-center justify-between border-b border-[var(--rule-strong)] pb-3">
                <p className="mono-label text-[var(--ink)]">Schema groups · select a layer</p>
                <span className="mono-label text-[var(--signal-dim)]">13 SQLite tables</span>
              </div>

              <ol className="mt-2 divide-y divide-[var(--rule)]">
                {DB_LAYERS.map((layer, index) => {
                  const isSelected = layer.id === selectedLayerId;
                  return (
                    <li key={layer.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedLayerId(layer.id)}
                        aria-pressed={isSelected}
                        className={`grid w-full grid-cols-[36px_minmax(0,1fr)] items-baseline gap-3 py-3.5 text-left transition-colors ${
                          isSelected
                            ? "-mx-5 w-[calc(100%+2.5rem)] border-l-[3px] border-l-[var(--signal-dim)] bg-[var(--paper-2)] px-5 sm:-mx-6 sm:w-[calc(100%+3rem)] sm:px-6"
                            : "hover:bg-[var(--paper-2)]/50"
                        }`}
                      >
                        <span
                          className={`mono-readout text-[13px] font-semibold ${
                            isSelected ? "text-[var(--signal-dim)]" : "text-[var(--muted)]"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <span className="display text-[clamp(1.25rem,1.7vw,1.5rem)] text-[var(--ink)]">
                              {layer.label}
                            </span>
                            {layer.badge ? (
                              <span className="mono-label text-[var(--signal-dim)]">
                                {layer.badge}
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-1 font-mono text-[11px] font-medium tracking-[0.03em] text-[var(--signal-dim)]">
                            {layer.tablesSummary}
                          </p>
                          <p className="mt-1.5 text-[13.5px] leading-snug text-[var(--ink-2)]">
                            {layer.line}
                          </p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="mt-4 border-t border-[var(--rule-strong)] pt-3">
              <p className="mono-label text-[var(--muted)]">
                Every stored fact or decision links back to its utterance_id &amp; timestamp
              </p>
            </div>
          </div>

          {/* Right column: Layer Table Inspector + Query Ranking Formula */}
          <div className="flex flex-col justify-between gap-5">
            {/* Layer Table Inspector */}
            <div className="plate-paper flex flex-1 flex-col justify-between p-5 sm:p-6" data-reveal>
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule-strong)] pb-3">
                  <div className="flex items-baseline gap-2.5">
                    <span className="mono-label bg-[var(--ink)] px-2 py-0.5 text-[var(--paper)]">
                      {activeLayer.tables.length} tables
                    </span>
                    <p className="display text-[1.35rem] text-[var(--ink)]">
                      {activeLayer.label}
                    </p>
                  </div>
                  <p className="font-mono text-[10.5px] text-[var(--signal-dim)]">
                    {activeLayer.mechanism}
                  </p>
                </div>

                <div className="mt-4 divide-y divide-[var(--rule)] border-b border-[var(--rule)]">
                  {activeLayer.tables.map((tbl) => (
                    <div
                      key={tbl.name}
                      className="grid gap-1.5 py-3 sm:grid-cols-[175px_minmax(0,1fr)] sm:items-baseline sm:gap-4"
                    >
                      <div>
                        <p className="font-mono text-[13px] font-bold text-[var(--ink)]">
                          {tbl.name}
                        </p>
                        <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--signal-dim)]">
                          {tbl.relation}
                        </p>
                      </div>
                      <p className="text-[13.5px] leading-snug text-[var(--ink-2)]">
                        {tbl.stores}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Write -> Link -> Audit Lifecycle Strip */}
              <div className="mt-5 pt-2">
                <p className="mono-label mb-2.5 text-[var(--muted)]">
                  How records move through SQLite
                </p>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {DB_PIPELINE_STEPS.map((item) => (
                    <div
                      key={item.step}
                      className="border border-[var(--rule)] bg-[var(--paper-2)] p-2.5"
                    >
                      <div className="flex items-baseline justify-between gap-1">
                        <span className="mono-readout text-[10.5px] font-bold text-[var(--signal-dim)]">
                          {item.step}
                        </span>
                      </div>
                      <p className="mt-1 text-[12.5px] font-bold text-[var(--ink)]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[11.5px] leading-snug text-[var(--ink-2)]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Query ranking — how the DB scores stored content_units */}
            <div className="plate p-5 sm:p-6" data-reveal>
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <p className="mono-label text-white/65">Query ranking · content_units</p>
                <span className="mono-label text-[var(--signal)]">Status-weighted retrieval</span>
              </div>

              <div className="mt-4 border border-white/15 border-l-[3px] border-l-[var(--signal)] bg-[var(--chamber-1)] px-4 py-4 sm:px-5">
                <div
                  className="flex flex-wrap items-baseline justify-center gap-x-2 gap-y-1 text-center text-[15px] leading-relaxed text-[var(--paper)] sm:text-[17px]"
                  style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                >
                  <span className="italic">
                    S<sub className="text-[0.72em] not-italic text-[var(--signal)]">final</sub>
                  </span>
                  <span className="text-white/60">=</span>
                  <span className="font-mono text-[0.88em] text-white/80">min</span>
                  <span className="text-white/60">(</span>
                  <span className="font-mono text-[0.88em] text-[var(--signal)]">1.0</span>
                  <span className="text-white/60">,</span>
                  <span className="text-white/60">[</span>
                  <span className="font-mono text-[0.88em] text-white/90">0.4</span>
                  <span className="text-white/55">&middot;</span>
                  <span className="italic">
                    S<sub className="text-[0.72em] not-italic text-white/75">lex</sub>
                  </span>
                  <span className="text-white/55">+</span>
                  <span className="font-mono text-[0.88em] text-white/90">0.4</span>
                  <span className="text-white/55">&middot;</span>
                  <span className="italic">
                    S<sub className="text-[0.72em] not-italic text-white/75">kw</sub>
                  </span>
                  <span className="text-white/55">+</span>
                  <span className="italic">
                    B<sub className="text-[0.72em] not-italic text-white/75">entity</sub>
                  </span>
                  <span className="text-white/55">+</span>
                  <span className="italic">
                    B<sub className="text-[0.72em] not-italic text-white/75">intent</sub>
                  </span>
                  <span className="text-white/60">]</span>
                  <span className="text-white/60">&times;</span>
                  <span className="italic text-[var(--amber-soft)]">
                    w<sub className="text-[0.72em] not-italic">status</sub>
                  </span>
                  <span className="text-white/60">)</span>
                </div>

                <div className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1 border-t border-white/10 pt-2.5 font-mono text-[10.5px] text-white/65">
                  <span>
                    <em className="font-serif italic text-white/90">S</em>
                    <sub className="text-[9px]">lex</sub> = lexical overlap
                  </span>
                  <span>
                    <em className="font-serif italic text-white/90">S</em>
                    <sub className="text-[9px]">kw</sub> = keyword score
                  </span>
                  <span>
                    <em className="font-serif italic text-white/90">B</em>
                    <sub className="text-[9px]">entity / intent</sub> = query boosts
                  </span>
                  <span>
                    <em className="font-serif italic text-[var(--amber-soft)]">w</em>
                    <sub className="text-[9px] text-[var(--amber-soft)]">status</sub> = lifecycle weight
                  </span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/15 pt-4 sm:grid-cols-4">
                {STATUS_WEIGHTS.map((item) => (
                  <div key={item.status} className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-1">
                      <p className="mono-label text-white/65">{item.status}</p>
                      <p className={`mono-readout text-[13px] font-semibold ${item.tone}`}>
                        {item.weight}
                      </p>
                    </div>
                    <div className="h-1 w-full bg-white/10">
                      <div className={`h-full ${item.bar}`} style={{ width: item.width }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <p className="mono-label mt-5 border-t border-[var(--rule-strong)] pt-3 text-[var(--ink-2)]" data-reveal>
          Storage engine · 13-table SQLite schema (src/database/schema.sql) active by default;
          PostgreSQL + pgvector is the planned scale-up path.
        </p>
      </div>
    </section>
  );
}
