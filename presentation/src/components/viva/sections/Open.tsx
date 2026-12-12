"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { Readout } from "../ui";
import { useReducedMotion } from "../motion";

const BAR_COUNT = 132;

function waveHeights() {
  return Array.from({ length: BAR_COUNT }, (_, i) => {
    const envelope = Math.sin((i / BAR_COUNT) * Math.PI);
    const carrier =
      0.42 +
      0.3 * Math.abs(Math.sin(i * 0.41)) +
      0.22 * Math.abs(Math.sin(i * 1.17 + 0.8)) +
      0.1 * Math.abs(Math.sin(i * 2.3));
    return Math.max(0.08, envelope * carrier);
  });
}

const SPEAKER_LANES = [
  { label: "SPEAKER_00", color: "var(--signal)", segments: [[2, 22], [30, 47], [58, 71], [80, 96]] },
  { label: "SPEAKER_01", color: "var(--amber)", segments: [[20, 36], [49, 60], [73, 84], [90, 100]] },
  { label: "SPEAKER_02", color: "#8FA8C8", segments: [[38, 50], [62, 69], [86, 93]] },
] as const;

export function Open({ onBegin }: { onBegin: () => void }) {
  const reduced = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const heights = useRef(waveHeights());

  useEffect(() => {
    if (reduced || !root.current) return;
    const context = gsap.context(() => {
      gsap.from("[data-open-line]", {
        yPercent: 110,
        duration: 1,
        stagger: 0.09,
        ease: "expo.out",
      });
      gsap.from("[data-open-bar]", {
        scaleY: 0,
        transformOrigin: "center",
        duration: 0.8,
        stagger: { each: 0.004, from: "start" },
        ease: "expo.out",
        delay: 0.15,
      });
      gsap.from("[data-open-lane]", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.9,
        stagger: 0.08,
        ease: "expo.out",
        delay: 0.35,
      });
      gsap.from("[data-open-meta]", {
        opacity: 0,
        y: 14,
        duration: 0.8,
        stagger: 0.06,
        ease: "expo.out",
        delay: 0.45,
      });
    }, root);
    return () => context.revert();
  }, [reduced]);

  return (
    <section
      id="open"
      ref={root}
      className="wedge-field relative flex min-h-[100svh] flex-col justify-center overflow-hidden border-b border-[var(--rule-strong)] px-5 pb-12 pt-20 sm:px-8 sm:pb-14 sm:pt-24"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-5 sm:gap-7">
        <div className="grid items-end gap-x-10 gap-y-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <h1 className="display text-[clamp(3.4rem,8.4vw,7.4rem)] text-[var(--ink)]">
            <span className="block overflow-hidden">
              <span className="block" data-open-line>
                Multi-Speaker
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="block" data-open-line>
                Conversation
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="block text-[var(--signal-dim)]" data-open-line>
                Intelligence
              </span>
            </span>
          </h1>

          <div className="max-w-[46ch] pb-2">
            <p className="text-[17px] leading-snug text-[var(--ink-2)]" data-open-meta>
              One meeting. Many voices. One evidence-linked memory you can question.
            </p>
            <p className="mono-label mt-3 text-[var(--muted)]" data-open-meta>
              Minor project viva · 10-20 minutes
            </p>
            <button type="button" onClick={onBegin} className="btn mt-6" data-open-meta>
              Begin the walkthrough
              <span aria-hidden>→</span>
            </button>
          </div>
        </div>

        <div className="plate relative overflow-hidden" data-open-meta>
          <div className="flex items-center justify-between border-b border-white/15 px-4 py-2.5">
            <span className="mono-label text-white/60">Acoustic intelligence workbench</span>
            <span className="mono-label hidden text-white/55 sm:inline">
              Session 01 · 16 kHz · mono
            </span>
            <span className="mono-label flex items-center gap-2 text-white/60">
              <span className="inline-block h-1.5 w-1.5 bg-[var(--signal)]" aria-hidden />
              capturing
            </span>
          </div>

          <div className="relative px-4 pb-3 pt-4 sm:px-6">
            <div className="relative h-[76px] w-full sm:h-[112px]">
              <div className="absolute inset-x-0 top-1/2 h-px bg-white/15" aria-hidden />
              <div className="flex h-full items-center justify-between gap-[2px]">
                {heights.current.map((height, index) => (
                  <span
                    key={index}
                    data-open-bar
                    className="block flex-1 bg-[var(--signal)]/85"
                    style={{ height: `${(height * 100).toFixed(2)}%` }}
                  />
                ))}
              </div>
              <div
                className="signal-sweep absolute bottom-1 top-1 w-px bg-[var(--amber)]"
                aria-hidden
              />
            </div>
          </div>

          <div className="space-y-2 border-t border-white/15 px-4 py-3 sm:px-6">
            {SPEAKER_LANES.map((lane) => (
              <div key={lane.label} className="flex items-center gap-3">
                <span className="mono-label w-[86px] shrink-0 text-white/60">{lane.label}</span>
                <div className="relative h-2.5 flex-1 bg-white/10">
                  {lane.segments.map(([start, end], index) => (
                    <span
                      key={index}
                      data-open-lane
                      className="absolute inset-y-0"
                      style={{
                        left: `${start}%`,
                        width: `${end - start}%`,
                        background: lane.color,
                        opacity: 0.9,
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
            <p className="mono-label pt-1 text-right text-white/55">
              anonymous labels · overlap kept, not hidden
            </p>
          </div>

          <div className="grid grid-cols-4 gap-x-3 gap-y-4 border-t border-white/15 px-4 py-3 sm:gap-x-6 sm:py-4 sm:px-6">
            <Readout dark signal label="Diarization error" value="5.99" unit="% DER" />
            <Readout dark label="Canonical rate" value="16" unit="kHz mono" />
            <Readout dark label="AI pipeline" value="6" unit="stages" />
            <Readout dark label="Test suite" value="460/468" unit="passing" />
          </div>
        </div>
      </div>
    </section>
  );
}
