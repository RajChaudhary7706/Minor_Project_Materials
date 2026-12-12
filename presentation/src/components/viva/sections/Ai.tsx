"use client";

import React, { useRef, useState } from "react";
import { AI_STAGES, KNOWLEDGE_RELATIONSHIPS } from "@/data/dspAndAiData";
import { useReducedMotion, useStationReveal } from "../motion";
import { StationHeader } from "../ui";

const SHORT = ["STT", "Verify", "Extract", "Remember", "Summarise", "Answer"];

const EDGE_GLYPH: Record<string, string> = {
  NOVEL: "●",
  REINFORCE: "◐",
  SUPERSEDE: "→",
  CONTRADICT: "⊣",
  ELABORATE: "⊕",
};

const EDGE_SHORT: Record<string, string> = {
  NOVEL: "new unit",
  REINFORCE: "confirms",
  SUPERSEDE: "replaces, old retires",
  CONTRADICT: "conflicts, flag",
  ELABORATE: "adds detail",
};

export function Ai() {
  const reduced = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useStationReveal(root, reduced);
  const stage = AI_STAGES[active];

  return (
    <section
      id="ai"
      ref={root}
      className="wedge-dark flex min-h-[100svh] flex-col justify-center border-b border-black/40 px-5 py-20 text-[var(--paper)] sm:px-8 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <StationHeader
          dark
          index="05"
          label="AI intelligence"
          title="Six stages to a grounded answer"
          lede="Each stage has a typed input and output. Failures stay local, and every answer can point back to the utterance it came from."
        />

        <div className="mt-9 grid gap-1 sm:grid-cols-3 lg:grid-cols-6" data-reveal>
          {AI_STAGES.map((item, index) => (
            <button
              key={item.stage}
              type="button"
              onClick={() => setActive(index)}
              className={`group relative border px-3 py-3 text-left transition-colors ${
                index === active
                  ? "border-[var(--signal)] [background:color-mix(in_srgb,var(--signal)_10%,transparent)]"
                  : "border-white/15 hover:border-white/35"
              }`}
            >
              <span className="mono-readout text-[10px] text-white/55">
                S{item.stage}
              </span>
              <span
                className={`mt-1 block font-mono text-[11px] tracking-[0.1em] ${
                  index === active ? "text-[var(--signal)]" : "text-white/70"
                }`}
              >
                {SHORT[index]}
              </span>
              <span
                className={`absolute inset-x-3 bottom-0 h-px ${
                  index <= active ? "bg-[var(--signal)]" : "bg-white/10"
                }`}
                aria-hidden
              />
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="border border-white/15 [background:color-mix(in_srgb,var(--chamber-0)_60%,transparent)] p-5 sm:p-6" data-reveal>
            <h3 className="display mt-2 text-[clamp(1.7rem,2.8vw,2.5rem)] text-[var(--paper)]">
              {stage.title}
            </h3>
            <p className="mono-label mt-1 text-white/60">
              Stage {stage.stage} · {stage.subtitle}
            </p>
            <ol className="mt-4 space-y-2">
              {stage.operations.map((operation, index) => (
                <li key={operation} className="grid grid-cols-[22px_minmax(0,1fr)] gap-2 text-[13px] leading-snug text-white/70">
                  <span className="mono-readout text-[10px] text-[var(--signal)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{operation}</span>
                </li>
              ))}
            </ol>
            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/15 pt-3">
              {stage.providers.map((provider) => (
                <span key={provider} className="border border-white/20 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.08em] text-white/55">
                  {provider}
                </span>
              ))}
            </div>
            <p className="mt-3 text-[11.5px] leading-snug text-[var(--amber-soft)]">
              Scope · {stage.honestyNote}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="border border-white/15 p-5" data-reveal>
              <p className="mono-label text-white/55">Knowledge update</p>
              <div className="mt-3 divide-y divide-white/10">
                {KNOWLEDGE_RELATIONSHIPS.map((relationship) => (
                  <div key={relationship.type} className="grid grid-cols-[24px_112px_minmax(0,1fr)] items-baseline gap-2 py-2">
                    <span className="text-[13px] text-[var(--signal)]" aria-hidden>
                      {EDGE_GLYPH[relationship.type]}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.08em] text-white/75">
                      {relationship.type}
                    </span>
                    <span className="text-[12px] text-white/60">{EDGE_SHORT[relationship.type]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-white/15 p-5" data-reveal>
              <p className="mono-label text-white/55">Pronoun rule</p>
              <p className="mt-2 text-[15px] leading-snug text-[var(--paper)]">
                “I&apos;ll handle it” resolves to a speaker and an action{" "}
                <span className="text-[var(--signal)]">only when the context supports it</span>. Otherwise it stays unresolved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
