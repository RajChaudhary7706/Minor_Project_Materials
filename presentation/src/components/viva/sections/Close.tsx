"use client";

import React, { useRef } from "react";
import { useReducedMotion, useStationReveal } from "../motion";

const SCOPES = [
  "DSP & speech processing",
  "AI processing & extraction",
  "AI memory & RAG",
  "Database & vector KB",
];

const TEAM = ["Madhv Joshi", "Prithviraj Singh Chauhan", "Raj Chaudhary"];

export function Close() {
  const reduced = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  useStationReveal(root, reduced);

  return (
    <section
      id="close"
      ref={root}
      className="wedge-field relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-5 pb-14 pt-20 sm:px-8 sm:pt-28"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div>
            <h2 className="display text-[clamp(2.8rem,6.4vw,5.6rem)] text-[var(--ink)]" data-reveal>
              A verified component prototype<span className="text-[var(--signal-dim)]">.</span>
            </h2>
            <p className="mt-5 max-w-[56ch] text-[15px] leading-relaxed text-[var(--ink-2)]" data-reveal>
              With real DSP measurements, a modular AI pipeline, working application interfaces and a
              defined integration roadmap. The contribution is preserving evidence across every stage,
              not claiming a finished product.
            </p>
            <p className="mono-label mt-6 text-[var(--muted)]" data-reveal>
              Thank you · questions welcome
            </p>
          </div>

          <div className="lg:pt-3" data-reveal>
            <div className="plate p-5">
              <p className="mono-label text-white/55">Colophon</p>
              <div className="mt-3 space-y-3 border-t border-white/15 pt-3">
                <div>
                  <p className="mono-label text-white/55">Repository</p>
                  <a
                    href="https://github.com/PrithvirajSinghChauhan8444/Audio_File"
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-[12px] text-[var(--signal)] underline decoration-white/25 underline-offset-4 hover:decoration-[var(--signal)]"
                  >
                    PrithvirajSinghChauhan8444 / Audio_File
                  </a>
                </div>
                <div>
                  <p className="mono-label text-white/55">Team</p>
                  <p className="text-[12px] leading-snug text-white/65">{TEAM.join(" · ")}</p>
                  <p className="mt-1 text-[12px] leading-snug text-white/65">
                    Supervisor · Dr. Anurag Singh (ECE)
                  </p>
                  <p className="mt-1 text-[12px] leading-snug text-white/65">
                    Evaluation panel · Dr. Bipin Chandra Mandi · Dr. Maifuz Ali
                  </p>
                </div>
                <div>
                  <p className="mono-label text-white/55">Developer scopes</p>
                  <ul className="mt-1 grid grid-cols-1 gap-1 sm:grid-cols-2">
                    {SCOPES.map((scope) => (
                      <li key={scope} className="text-[12px] leading-snug text-white/65">
                        {scope}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="mono-label text-white/55">Data rule</p>
                  <p className="text-[12px] leading-snug text-white/65">
                    Every number is repository-reported with its recording, method and collar. DER is
                    never converted to accuracy or WER.
                  </p>
                </div>
                <div>
                  <p className="mono-label text-white/55">References</p>
                  <p className="text-[12px] leading-snug text-white/65">
                    Full source list in the project report · IEEE model formats for journals, conferences,
                    books and web.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span className="mono-label text-[var(--muted)]">End of walkthrough</span>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })}
                className="mono-label flex min-h-[44px] items-center gap-2 text-[var(--ink)] hover:text-[var(--signal-dim)]"
              >
                Return to station 01 <span aria-hidden>↑</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--rule-strong)] pt-3">
          <span className="mono-label text-[var(--muted)]">
            Multi-Speaker Conversation Intelligence · Minor project viva
          </span>
          <span className="mono-label text-[var(--muted)]">16 kHz · mono · evidence preserved</span>
        </div>
      </div>
    </section>
  );
}
