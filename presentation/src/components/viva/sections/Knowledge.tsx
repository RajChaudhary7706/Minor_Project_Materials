"use client";

import React, { useMemo, useRef, useState } from "react";
import { KNOWLEDGE_NODES_3D } from "@/data/sceneData";
import { useReducedMotion, useStationReveal } from "../motion";
import { StationHeader } from "../ui";

const CHAIN = [
  { label: "Session ID", line: "which conversation" },
  { label: "Speaker ID", line: "anonymous label or verified identity" },
  { label: "Utterance ID", line: "the exact turn" },
  { label: "Start / end", line: "where in the recording" },
  { label: "Verbatim quote", line: "the words, unchanged" },
  { label: "Unit ID", line: "the fact, decision or action" },
  { label: "Edge context", line: "what it updates" },
];

const EDGES: [string, string][] = [
  ["ws", "proj"],
  ["proj", "sess"],
  ["sess", "utt"],
  ["spk", "utt"],
  ["utt", "fact"],
  ["utt", "dec_new"],
  ["dec_new", "dec_old"],
];

const STATUS_WEIGHTS = [
  { status: "ACTIVE", weight: "1.0" },
  { status: "SUPERSEDED", weight: "0.3" },
  { status: "RETRACTED", weight: "0.0" },
  { status: "FLAGGED", weight: "review" },
];

export function Knowledge() {
  const reduced = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState("utt");
  useStationReveal(root, reduced);

  const nodes = useMemo(
    () =>
      KNOWLEDGE_NODES_3D.map((node) => ({
        ...node,
        x: ((node.pos[0] + 3.1) / 5.9) * 88 + 6,
        y: ((1.75 - node.pos[1]) / 3.25) * 54 + 8,
      })),
    []
  );
  const nodeMap = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [nodes]);
  const active = nodeMap[selected] ?? nodes[0];

  const nodeFill = (type: string, id: string) => {
    if (id === selected) return "var(--signal)";
    if (type === "Content Unit") return "var(--paper)";
    if (type === "Source Evidence") return "var(--signal-dim)";
    return "var(--ink)";
  };

  return (
    <section
      id="knowledge"
      ref={root}
      className="wedge-pattern flex min-h-[100svh] flex-col justify-center border-b border-[var(--rule-strong)] bg-[var(--foam-0)] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <StationHeader
          index="06"
          label="Knowledge system"
          title="Evidence survives every hop"
          lede="A summary is only trustworthy if it can walk back to the words and the timestamp. The graph makes that walk explicit, and it retires what is no longer true."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div data-reveal>
            <p className="mono-label mb-3 text-[var(--muted)]">Provenance chain · 7 links</p>
            <ol className="border-l border-[var(--rule-strong)]">
              {CHAIN.map((link, index) => (
                <li key={link.label} className="relative grid grid-cols-[28px_120px_minmax(0,1fr)] items-baseline gap-2 border-b border-[var(--rule)] py-2.5 pl-4 last:border-b-0">
                  <span
                    aria-hidden
                    className="absolute -left-[3px] top-[18px] h-[5px] w-[5px] bg-[var(--ink)]"
                  />
                  <span className="mono-readout text-[10px] text-[var(--muted)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[10.5px] tracking-[0.06em] text-[var(--ink)]">
                    {link.label}
                  </span>
                  <span className="text-[12px] text-[var(--muted)]">{link.line}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col gap-4">
            <div className="plate-paper p-4 sm:p-5" data-reveal>
              <div className="flex items-center justify-between">
                <p className="mono-label text-[var(--muted)]">Entity graph · select a node</p>
                <p className="mono-label text-[var(--signal-dim)]">{active.type}</p>
              </div>
              <svg viewBox="0 0 100 70" className="mt-2 h-[240px] w-full sm:h-[280px]" role="img" aria-label="Knowledge graph of workspace, project, session, speaker, utterance and content units">
                {EDGES.map(([from, to]) => {
                  const a = nodeMap[from];
                  const b = nodeMap[to];
                  if (!a || !b) return null;
                  const isActive = from === selected || to === selected;
                  return (
                    <line
                      key={`${from}-${to}`}
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={isActive ? "var(--signal-dim)" : "rgba(20,22,26,0.22)"}
                      strokeWidth={isActive ? 1.2 : 0.7}
                      strokeDasharray={to === "dec_old" ? "2 2" : undefined}
                    />
                  );
                })}
                {nodes.map((node) => (
                  <g
                    key={node.id}
                    tabIndex={0}
                    role="button"
                    aria-label={`${node.label}, ${node.type}`}
                    onClick={() => setSelected(node.id)}
                    onFocus={() => setSelected(node.id)}
                    className="cursor-pointer outline-none"
                  >
                    <circle cx={node.x} cy={node.y} r={6} fill="transparent" />
                    {node.id === selected ? (
                      <circle cx={node.x} cy={node.y} r={4.6} fill="none" stroke="var(--signal-dim)" strokeWidth={0.8} />
                    ) : null}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={2.6}
                      fill={nodeFill(node.type, node.id)}
                      stroke="var(--ink)"
                      strokeWidth={0.8}
                    />
                    <text
                      x={node.x}
                      y={node.y - 4}
                      textAnchor={node.x < 18 ? "start" : node.x > 82 ? "end" : "middle"}
                      fontSize={3}
                      fill="var(--ink)"
                      fontFamily="var(--font-mono)"
                      letterSpacing={0.06}
                    >
                      {node.label}
                    </text>
                  </g>
                ))}
              </svg>
              <div className="border-t border-[var(--rule)] pt-3">
                <p className="font-mono text-[11px] text-[var(--ink)]">{active.label}</p>
                <p className="mt-1 text-[12px] leading-snug text-[var(--muted)]">{active.provenance}</p>
              </div>
            </div>

            <div className="plate p-4 sm:p-5" data-reveal>
              <p className="mono-label text-white/60">Retrieval score</p>
              <p className="mono-readout mt-2 break-words text-[12.5px] leading-relaxed text-[var(--paper)]">
                final_rank = cosine_similarity × exp(−decay_rate × elapsed_days) × status_weight
              </p>
              <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-white/15 pt-3 sm:grid-cols-4">
                {STATUS_WEIGHTS.map((item) => (
                  <div key={item.status}>
                    <p className="mono-label text-white/55">{item.status}</p>
                    <p className="mono-readout text-[12px] text-[var(--signal)]">{item.weight}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="mono-label text-[var(--muted)]" data-reveal>
              Runtime status · mock persistence is active; SQLite v1 is a reference migration; PostgreSQL +
              pgvector is target architecture, not deployed.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
