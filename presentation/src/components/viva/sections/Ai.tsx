"use client";

import React, { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AI_STAGES } from "@/data/dspAndAiData";
import { registerGsap, useMediaQuery, useReducedMotion, useStationReveal } from "../motion";
import { StationHeader } from "../ui";

const SHORT = ["STT", "Verify", "Extract", "Remember", "Summarise", "Answer"];

const GRAPHIC_CAPTION = [
  "Clips sorted chronologically, stitched per speaker, overlap flagged.",
  "Names bind only on intro/profile evidence; stray mentions stay anonymous.",
  "Utterance text mapped into typed units with resolved owner & citation.",
  "New units linked to prior records with an immutable audit entry.",
  "Session synthesis rolled up into a source-linked project summary.",
  "Weighted retrieval + edge traversal; falls back to not-found if unsupported.",
];

function StageGraphic({ active }: { active: number }) {
  return (
    <div
      className="flex flex-col justify-between border border-white/20 bg-[var(--chamber-2)] p-5 sm:min-h-[340px]"
      data-reveal
    >
      <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
        <p className="mono-label text-white/75">
          Stage {active + 1} · Visual flow
        </p>
        <span className="mono-readout text-[10px] text-[var(--signal)]">
          13.{active + 1}
        </span>
      </div>

      <div className="my-4 flex flex-1 items-center justify-center">
        {active === 0 && (
          <svg viewBox="0 0 360 170" className="w-full max-w-[360px]" role="img" aria-label="Stage 1 ingestion and stitching diagram">
            {/* Input clips */}
            <rect x="8" y="18" width="96" height="28" fill="#16181a" stroke="rgba(255,255,255,0.22)" />
            <text x="18" y="36" fill="#f4f1ea" fontSize="9.5" fontFamily="monospace">CLIP 01 · SPK_A</text>

            <rect x="8" y="64" width="96" height="28" fill="#16181a" stroke="rgba(255,255,255,0.22)" />
            <text x="18" y="82" fill="#f4f1ea" fontSize="9.5" fontFamily="monospace">CLIP 02 · SPK_A</text>

            <rect x="8" y="110" width="96" height="28" fill="#16181a" stroke="#f0c46b" />
            <text x="18" y="128" fill="#f0c46b" fontSize="9.5" fontFamily="monospace">CLIP 03 · OVLP</text>

            {/* Connectors */}
            <path d="M104 32 L152 62 M104 78 L152 78 M104 124 L152 108" stroke="#3fbf93" strokeWidth="1.4" fill="none" />

            {/* Canonical timeline */}
            <rect x="152" y="34" width="200" height="96" fill="#16181a" stroke="#3fbf93" strokeWidth="1.2" />
            <text x="164" y="54" fill="#3fbf93" fontSize="9" fontFamily="monospace" letterSpacing="1">CANONICAL TRANSCRIPT</text>
            <rect x="164" y="66" width="112" height="18" fill="#222528" stroke="rgba(255,255,255,0.2)" />
            <text x="172" y="78" fill="#f4f1ea" fontSize="8.5" fontFamily="monospace">SPK_A (stitched)</text>
            <rect x="252" y="92" width="88" height="18" fill="#222528" stroke="#f0c46b" />
            <text x="260" y="104" fill="#f0c46b" fontSize="8.5" fontFamily="monospace">overlap=true</text>
            <line x1="164" y1="120" x2="340" y2="120" stroke="rgba(255,255,255,0.2)" />
            <text x="164" y="117" fill="rgba(255,255,255,0.55)" fontSize="8" fontFamily="monospace">00:00 ────────────── 00:14</text>
          </svg>
        )}

        {active === 1 && (
          <svg viewBox="0 0 360 170" className="w-full max-w-[360px]" role="img" aria-label="Stage 2 speaker verification gate">
            <rect x="8" y="68" width="94" height="34" fill="#16181a" stroke="rgba(255,255,255,0.3)" />
            <text x="20" y="89" fill="#f4f1ea" fontSize="10" fontFamily="monospace">SPEAKER_00</text>

            {/* Verified branch */}
            <path d="M102 80 L148 42" stroke="#3fbf93" strokeWidth="1.5" fill="none" />
            <rect x="148" y="22" width="112" height="38" fill="#16181a" stroke="#3fbf93" />
            <text x="158" y="38" fill="#3fbf93" fontSize="8.5" fontFamily="monospace">✓ INTRO + PROFILE</text>
            <text x="158" y="51" fill="rgba(255,255,255,0.7)" fontSize="8" fontFamily="monospace">contextual match</text>
            <path d="M260 41 L282 41" stroke="#3fbf93" strokeWidth="1.5" />
            <rect x="282" y="26" width="70" height="30" fill="#1f6b52" stroke="#3fbf93" />
            <text x="294" y="45" fill="#f4f1ea" fontSize="9.5" fontFamily="monospace">Arjun M.</text>

            {/* Unresolved branch */}
            <path d="M102 90 L148 126" stroke="#f0c46b" strokeWidth="1.4" strokeDasharray="3 3" fill="none" />
            <rect x="148" y="108" width="112" height="38" fill="#16181a" stroke="#f0c46b" />
            <text x="158" y="124" fill="#f0c46b" fontSize="8.5" fontFamily="monospace">✗ STRAY MENTION</text>
            <text x="158" y="137" fill="rgba(255,255,255,0.65)" fontSize="8" fontFamily="monospace">insufficient proof</text>
            <path d="M260 127 L282 127" stroke="#f0c46b" strokeWidth="1.4" />
            <rect x="282" y="112" width="70" height="30" fill="#16181a" stroke="#f0c46b" />
            <text x="290" y="131" fill="#f0c46b" fontSize="8.5" fontFamily="monospace">Unresolved</text>
          </svg>
        )}

        {active === 2 && (
          <svg viewBox="0 0 360 170" className="w-full max-w-[360px]" role="img" aria-label="Stage 3 structured extraction diagram">
            <rect x="8" y="44" width="132" height="80" fill="#16181a" stroke="rgba(255,255,255,0.28)" />
            <text x="18" y="64" fill="rgba(255,255,255,0.55)" fontSize="8.5" fontFamily="monospace">UTTERANCE · UTT_042</text>
            <text x="18" y="84" fill="#f4f1ea" fontSize="9.5" fontFamily="monospace">“I&apos;ll handle the</text>
            <text x="18" y="99" fill="#f4f1ea" fontSize="9.5" fontFamily="monospace">API patch by Fri”</text>

            <path d="M140 62 L184 32 M140 78 L184 68 M140 92 L184 104 M140 108 L184 140" stroke="#3fbf93" strokeWidth="1.3" fill="none" />

            <rect x="184" y="16" width="168" height="28" fill="#16181a" stroke="#3fbf93" />
            <text x="194" y="34" fill="#3fbf93" fontSize="9.5" fontFamily="monospace">TYPE: action_item</text>

            <rect x="184" y="52" width="168" height="28" fill="#16181a" stroke="rgba(255,255,255,0.22)" />
            <text x="194" y="70" fill="#f4f1ea" fontSize="9.5" fontFamily="monospace">OWNER: Arjun (resolved)</text>

            <rect x="184" y="88" width="168" height="28" fill="#16181a" stroke="rgba(255,255,255,0.22)" />
            <text x="194" y="106" fill="#f4f1ea" fontSize="9.5" fontFamily="monospace">DEADLINE: Friday</text>

            <rect x="184" y="124" width="168" height="28" fill="#16181a" stroke="#f0c46b" />
            <text x="194" y="142" fill="#f0c46b" fontSize="9.5" fontFamily="monospace">CITE: utt_042 (verbatim)</text>
          </svg>
        )}

        {active === 3 && (
          <svg viewBox="0 0 360 170" className="w-full max-w-[360px]" role="img" aria-label="Stage 4 knowledge graph update diagram">
            <rect x="10" y="56" width="92" height="44" fill="#16181a" stroke="#3fbf93" strokeWidth="1.3" />
            <text x="20" y="75" fill="#3fbf93" fontSize="9" fontFamily="monospace">NEW UNIT</text>
            <text x="20" y="90" fill="#f4f1ea" fontSize="8.5" fontFamily="monospace">decision_09</text>

            {/* Edge labels */}
            <path d="M102 78 L196 42 M102 78 L196 114" stroke="#3fbf93" strokeWidth="1.4" fill="none" />
            <rect x="116" y="22" width="76" height="18" fill="#222528" stroke="#3fbf93" />
            <text x="123" y="34" fill="#3fbf93" fontSize="8" fontFamily="monospace">SUPERSEDE</text>
            <rect x="116" y="114" width="76" height="18" fill="#222528" stroke="#f0c46b" />
            <text x="122" y="126" fill="#f0c46b" fontSize="8" fontFamily="monospace">CONTRADICT</text>

            <rect x="196" y="22" width="154" height="38" fill="#16181a" stroke="rgba(255,255,255,0.22)" />
            <text x="206" y="38" fill="rgba(255,255,255,0.65)" fontSize="8.5" fontFamily="monospace">PRIOR UNIT · dec_04</text>
            <text x="206" y="51" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="monospace">status → superseded</text>

            <rect x="196" y="94" width="154" height="44" fill="#16181a" stroke="#f0c46b" />
            <text x="206" y="112" fill="#f0c46b" fontSize="8.5" fontFamily="monospace">AUDIT: change_log</text>
            <text x="206" y="127" fill="rgba(255,255,255,0.7)" fontSize="8" fontFamily="monospace">old, new, conf, reason</text>
          </svg>
        )}

        {active === 4 && (
          <svg viewBox="0 0 360 170" className="w-full max-w-[360px]" role="img" aria-label="Stage 5 multi-level summarization diagram">
            <rect x="10" y="20" width="84" height="28" fill="#16181a" stroke="rgba(255,255,255,0.22)" />
            <text x="20" y="38" fill="#f4f1ea" fontSize="9" fontFamily="monospace">SESSION 01</text>

            <rect x="10" y="68" width="84" height="28" fill="#16181a" stroke="rgba(255,255,255,0.22)" />
            <text x="20" y="86" fill="#f4f1ea" fontSize="9" fontFamily="monospace">SESSION 02</text>

            <rect x="10" y="116" width="84" height="28" fill="#16181a" stroke="#3fbf93" />
            <text x="20" y="134" fill="#3fbf93" fontSize="9" fontFamily="monospace">SESSION 03</text>

            <path d="M94 34 L132 76 M94 82 L132 82 M94 130 L132 88" stroke="#3fbf93" strokeWidth="1.3" fill="none" />

            <rect x="132" y="54" width="96" height="56" fill="#16181a" stroke="rgba(255,255,255,0.28)" />
            <text x="140" y="72" fill="#3fbf93" fontSize="8.5" fontFamily="monospace">SESSION SUM</text>
            <text x="140" y="87" fill="rgba(255,255,255,0.75)" fontSize="8" fontFamily="monospace">decisions</text>
            <text x="140" y="99" fill="rgba(255,255,255,0.75)" fontSize="8" fontFamily="monospace">open questions</text>

            <path d="M228 82 L252 82" stroke="#3fbf93" strokeWidth="1.5" />

            <rect x="252" y="42" width="100" height="80" fill="#16181a" stroke="#3fbf93" strokeWidth="1.3" />
            <text x="260" y="62" fill="#3fbf93" fontSize="8.5" fontFamily="monospace">PROJECT SUM</text>
            <text x="260" y="78" fill="#f4f1ea" fontSize="8" fontFamily="monospace">status +</text>
            <text x="260" y="91" fill="#f4f1ea" fontSize="8" fontFamily="monospace">milestones +</text>
            <text x="260" y="104" fill="#f0c46b" fontSize="8" fontFamily="monospace">source IDs</text>
          </svg>
        )}

        {active === 5 && (
          <svg viewBox="0 0 360 170" className="w-full max-w-[360px]" role="img" aria-label="Stage 6 grounded RAG retrieval diagram">
            <rect x="8" y="64" width="84" height="36" fill="#16181a" stroke="rgba(255,255,255,0.3)" />
            <text x="18" y="86" fill="#f4f1ea" fontSize="9.5" fontFamily="monospace">USER QUERY</text>

            <path d="M92 82 L118 82" stroke="#3fbf93" strokeWidth="1.5" />

            <rect x="118" y="44" width="110" height="76" fill="#16181a" stroke="#3fbf93" />
            <text x="126" y="64" fill="#3fbf93" fontSize="8.5" fontFamily="monospace">GRAPH RETRIEVAL</text>
            <text x="126" y="80" fill="rgba(255,255,255,0.8)" fontSize="8" fontFamily="monospace">sim × recency</text>
            <text x="126" y="93" fill="rgba(255,255,255,0.8)" fontSize="8" fontFamily="monospace">× status</text>
            <text x="126" y="106" fill="rgba(255,255,255,0.6)" fontSize="8" fontFamily="monospace">+ edge walk</text>

            <path d="M228 66 L256 42 M228 98 L256 124" stroke="#3fbf93" strokeWidth="1.4" fill="none" />

            <rect x="256" y="22" width="96" height="42" fill="#1f6b52" stroke="#3fbf93" />
            <text x="264" y="39" fill="#f4f1ea" fontSize="8.5" fontFamily="monospace">ANSWER</text>
            <text x="264" y="53" fill="#f4f1ea" fontSize="8" fontFamily="monospace">+ [utt_019]</text>

            <rect x="256" y="102" width="96" height="42" fill="#16181a" stroke="#f0c46b" />
            <text x="264" y="119" fill="#f0c46b" fontSize="8.5" fontFamily="monospace">NO EVIDENCE</text>
            <text x="264" y="133" fill="rgba(255,255,255,0.7)" fontSize="8" fontFamily="monospace">→ not-found</text>
          </svg>
        )}
      </div>

      <p className="border-t border-white/15 pt-3 text-[12px] leading-snug text-white/75">
        {GRAPHIC_CAPTION[active]}
      </p>
    </div>
  );
}

export function Ai() {
  const reduced = useReducedMotion();
  const desktop = useMediaQuery("(min-width: 1024px)");
  const root = useRef<HTMLElement>(null);
  const walkRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  useStationReveal(root, reduced);

  const scrubMode = desktop && !reduced;
  const stage = AI_STAGES[active];

  useEffect(() => {
    if (!scrubMode || !walkRef.current) return;
    registerGsap();
    const trigger = ScrollTrigger.create({
      trigger: walkRef.current,
      start: "top top",
      end: "bottom bottom",
      snap: {
        snapTo: 1 / (AI_STAGES.length - 1),
        duration: { min: 0.14, max: 0.28 },
        delay: 0.05,
        ease: "power2.out",
      },
      onUpdate: (self) => {
        const next = Math.min(
          AI_STAGES.length - 1,
          Math.max(0, Math.round(self.progress * (AI_STAGES.length - 1)))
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

  const jumpTo = (index: number) => {
    if (!scrubMode || !walkRef.current) {
      setActive(index);
      return;
    }
    const top = window.scrollY + walkRef.current.getBoundingClientRect().top;
    const scrollable = walkRef.current.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: top + (index / (AI_STAGES.length - 1)) * scrollable,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const content = (
    <>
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
            onClick={() => jumpTo(index)}
            className={`group relative border px-3 py-3 text-left transition-colors ${
              index === active
                ? "border-[var(--signal)] [background:color-mix(in_srgb,var(--signal)_18%,var(--chamber-2))]"
                : "border-white/20 bg-[var(--chamber-2)] hover:border-white/40 hover:bg-[var(--chamber-3)]"
            }`}
          >
            <span className="mono-readout text-[10px] text-white/70">
              S{item.stage}
            </span>
            <span
              className={`mt-1 block font-mono text-[11px] tracking-[0.1em] ${
                index === active ? "text-[var(--signal)]" : "text-white/85"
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
        <div className="flex flex-col justify-between border border-white/20 bg-[var(--chamber-2)] p-5 sm:min-h-[340px] sm:p-6" data-reveal>
          <div>
            <h3 className="display mt-2 text-[clamp(1.7rem,2.8vw,2.5rem)] text-[var(--paper)]">
              {stage.title}
            </h3>
            <p className="mono-label mt-1 text-white/75">
              Stage {stage.stage} · {stage.subtitle}
            </p>
            <ol className="mt-4 space-y-2">
              {stage.operations.map((operation, index) => (
                <li key={operation} className="grid grid-cols-[22px_minmax(0,1fr)] gap-2 text-[13px] leading-snug text-white/85">
                  <span className="mono-readout text-[10px] text-[var(--signal)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{operation.replace(/^\d+\.\s*/, "")}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/15 pt-3">
              {stage.providers.map((provider) => (
                <span key={provider} className="border border-white/25 bg-[var(--chamber-1)] px-1.5 py-0.5 font-mono text-[9px] tracking-[0.08em] text-white/80">
                  {provider}
                </span>
              ))}
            </div>
            <p className="mt-3 text-[11.5px] leading-snug text-[var(--amber-soft)]">
              Scope · {stage.honestyNote}
            </p>
          </div>
        </div>

        <StageGraphic active={active} />
      </div>
    </>
  );

  return (
    <section
      id="ai"
      ref={root}
      className="wedge-dark [background-attachment:fixed] border-b border-black/40 px-5 py-20 text-[var(--paper)] sm:px-8 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        {scrubMode ? (
          <div ref={walkRef} className="relative" style={{ height: "230vh" }}>
            <div className="sticky top-0 flex min-h-[100svh] flex-col justify-center py-12">
              {content}
            </div>
          </div>
        ) : (
          content
        )}
      </div>
    </section>
  );
}
