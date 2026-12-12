"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { DSP_SUBSECTIONS } from "@/data/dspAndAiData";
import { TIMELINE_SEGMENTS_3D } from "@/data/sceneData";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { registerGsap, useMediaQuery, useReducedMotion, useStationReveal } from "../motion";
import { StationHeader } from "../ui";

type Group = "condition" | "analyse" | "identify" | "place" | "overlap";

const GROUPS: { id: Group; label: string; range: [number, number] }[] = [
  { id: "condition", label: "Condition", range: [0, 7] },
  { id: "analyse", label: "Analyse", range: [8, 10] },
  { id: "identify", label: "Identify", range: [11, 12] },
  { id: "place", label: "Place", range: [13, 14] },
  { id: "overlap", label: "Overlap", range: [15, 15] },
];

function groupFor(index: number): Group {
  return GROUPS.find((g) => index >= g.range[0] && index <= g.range[1])?.id ?? "condition";
}

const WAVE = Array.from({ length: 120 }, (_, i) => {
  const envelope = Math.sin((i / 120) * Math.PI);
  const v =
    0.45 +
    0.28 * Math.abs(Math.sin(i * 0.38)) +
    0.18 * Math.abs(Math.sin(i * 1.21 + 1.2)) +
    0.09 * Math.abs(Math.sin(i * 2.6));
  return Math.max(0.06, envelope * v);
});

const SPECTRUM = Array.from({ length: 16 }, (_, row) =>
  Array.from({ length: 48 }, (_, col) => {
    const band = Math.exp(-Math.pow((row - 4 - 4 * Math.sin(col * 0.16)) / 4.2, 2));
    const grit = 0.35 + 0.65 * Math.abs(Math.sin(col * 0.7 + row * 1.3));
    return Math.min(1, band * grit + (row > 12 ? 0.08 : 0));
  })
);

const EMBEDDINGS = Array.from({ length: 26 }, (_, i) => {
  const cluster = i % 3;
  const angle = i * 2.4;
  const radius = 0.12 + ((i * 7) % 10) / 42;
  const centers = [
    [0.3, 0.34],
    [0.68, 0.3],
    [0.5, 0.7],
  ];
  return {
    x: centers[cluster][0] + Math.cos(angle) * radius * 0.5,
    y: centers[cluster][1] + Math.sin(angle) * radius * 0.4,
    cluster,
  };
});

const CLUSTER_COLOR = ["var(--signal)", "var(--amber)", "#8FA8C8"];

function DspVisual({ group }: { group: Group }) {
  return (
    <div className="plate relative h-full min-h-[300px] overflow-hidden p-4 sm:p-5">
      <div className="mono-label flex items-center justify-between text-white/60">
        <span>Inspection scope</span>
        <span className="text-[var(--signal)]">
          {group === "condition" && "WAVEFORM · dBFS"}
          {group === "analyse" && "STFT · HANN"}
          {group === "identify" && "EMBEDDING SPACE"}
          {group === "place" && "SPEAKER TIMELINE"}
          {group === "overlap" && "OVERLAP INTERVAL"}
        </span>
      </div>

      <div className="relative mt-4 h-[190px] w-full sm:h-[230px]">
        {group === "condition" ? (
          <div className="flex h-full flex-col justify-between">
            <div className="relative flex flex-1 items-center gap-[2px]">
              <div className="absolute inset-x-0 top-1/2 h-px bg-white/15" aria-hidden />
              {WAVE.map((height, index) => (
                <span
                  key={index}
                  className="block flex-1 bg-[var(--signal)]/80"
                  style={{ height: `${(height * 92).toFixed(2)}%` }}
                />
              ))}
            </div>
            <div className="flex justify-between border-t border-white/15 pt-2 font-mono text-[9px] text-white/55">
              <span>0.000 s</span>
              <span>0.512 s</span>
              <span>1.024 s</span>
              <span>1.536 s</span>
            </div>
          </div>
        ) : null}

        {group === "analyse" ? (
          <div className="flex h-full gap-3">
            <div className="grid flex-1 gap-[2px]" style={{ gridTemplateRows: "repeat(16, minmax(0,1fr))" }}>
              {SPECTRUM.map((row, rowIndex) => (
                <div key={rowIndex} className="grid gap-[1px]" style={{ gridTemplateColumns: "repeat(48, minmax(0,1fr))" }}>
                  {row.map((value, colIndex) => (
                    <span
                      key={colIndex}
                      style={{
                        background:
                          value > 0.66
                            ? `rgba(63,191,147,${(0.35 + value * 0.65).toFixed(3)})`
                            : value > 0.38
                              ? `rgba(217,154,43,${(0.25 + value * 0.5).toFixed(3)})`
                              : `rgba(244,241,234,${(value * 0.35).toFixed(3)})`,
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
            <div className="flex w-[74px] shrink-0 flex-col justify-between border-l border-white/15 pl-3">
              <span className="mono-label text-white/55">8 kHz</span>
              <svg viewBox="0 0 60 60" className="h-14 w-full text-[var(--amber)]" aria-hidden>
                <path
                  d="M2 58 C 18 58 22 2 30 2 C 38 2 42 58 58 58"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
              <span className="mono-label text-white/55">Hann</span>
              <span className="mono-label text-white/55">0 Hz</span>
            </div>
          </div>
        ) : null}

        {group === "identify" ? (
          <div className="relative h-full border border-white/15">
            {[0.25, 0.5, 0.75].map((line) => (
              <React.Fragment key={line}>
                <span className="absolute inset-y-0 w-px bg-white/10" style={{ left: `${line * 100}%` }} />
                <span className="absolute inset-x-0 h-px bg-white/10" style={{ top: `${line * 100}%` }} />
              </React.Fragment>
            ))}
            {EMBEDDINGS.map((point, index) => (
              <span
                key={index}
                className="absolute h-[7px] w-[7px] rounded-full"
                style={{
                  left: `${(point.x * 100).toFixed(2)}%`,
                  top: `${((1 - point.y) * 100).toFixed(2)}%`,
                  background: CLUSTER_COLOR[point.cluster],
                  boxShadow: `0 0 0 2px rgba(14,15,16,0.9)`,
                }}
              />
            ))}
            <span className="mono-label absolute bottom-2 left-2 text-white/55">192-D or 512-D</span>
            <span className="mono-label absolute right-2 top-2 text-white/55">cosine distance</span>
          </div>
        ) : null}

        {group === "place" ? (
          <div className="flex h-full flex-col justify-center gap-5">
            {(["SPEAKER_00", "SPEAKER_01", "SPEAKER_02"] as const).map((speaker, lane) => (
              <div key={speaker} className="flex items-center gap-3">
                <span className="mono-label w-[84px] shrink-0 text-white/60">{speaker}</span>
                <div className="relative h-6 flex-1 border border-white/10 bg-white/5">
                  {TIMELINE_SEGMENTS_3D.filter((seg) => seg.speaker === speaker).map((seg) => (
                    <span
                      key={seg.id}
                      className="absolute inset-y-[3px] border"
                      style={{
                        left: `${(seg.startRatio * 100).toFixed(2)}%`,
                        width: `${((seg.endRatio - seg.startRatio) * 100).toFixed(2)}%`,
                        background: seg.overlap ? "rgba(217,154,43,0.35)" : `${CLUSTER_COLOR[lane]}33`,
                        borderColor: seg.overlap ? "var(--amber)" : CLUSTER_COLOR[lane],
                      }}
                      title={seg.provenance}
                    />
                  ))}
                </div>
              </div>
            ))}
            <div className="flex justify-between border-t border-white/15 pt-2 font-mono text-[9px] text-white/55">
              <span>0 s</span>
              <span>amber = overlap flagged</span>
              <span>end</span>
            </div>
          </div>
        ) : null}

        {group === "overlap" ? (
          <div className="flex h-full flex-col justify-center gap-6">
            <div className="relative h-24">
              <span className="absolute left-[8%] top-2 h-7 border border-[var(--signal)] bg-[var(--signal)]/20" style={{ width: "52%" }}>
                <span className="mono-label absolute -top-5 left-0 text-[var(--signal)]">a → b</span>
              </span>
              <span className="absolute left-[42%] top-[52px] h-7 border border-[var(--amber)] bg-[var(--amber)]/20" style={{ width: "44%" }}>
                <span className="mono-label absolute -top-5 left-0 text-[var(--amber)]">c → d</span>
              </span>
              <span className="absolute left-[42%] top-2 h-[84px] w-[18%] border-x border-dashed border-white/50 bg-white/10" />
            </div>
            <p className="mono-readout text-[13px] text-[var(--paper)]">
              o = max(0, min(b, d) − max(a, c)) &gt; 0
            </p>
            <p className="max-w-[52ch] text-[12.5px] leading-snug text-white/55">
              Overlap is kept as an explicit uncertainty flag. Both speaker labels survive; the audio is not
              claimed to be cleanly separated.
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function Dsp() {
  const reduced = useReducedMotion();
  const desktop = useMediaQuery("(min-width: 1024px)");
  const root = useRef<HTMLElement>(null);
  const walk = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  useStationReveal(root, reduced);

  useEffect(() => {
    if (reduced || !desktop || !walk.current) return;
    registerGsap();
    const trigger = ScrollTrigger.create({
      trigger: walk.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const next = Math.min(
          DSP_SUBSECTIONS.length - 1,
          Math.floor(self.progress * DSP_SUBSECTIONS.length)
        );
        setActive((prev) => (prev === next ? prev : next));
      },
    });
    return () => trigger.kill();
  }, [reduced, desktop]);

  const stage = DSP_SUBSECTIONS[active];
  const group = groupFor(active);
  const progress = useMemo(
    () => ((active + 0.5) / DSP_SUBSECTIONS.length) * 100,
    [active]
  );

  const jumpTo = (index: number) => {
    const el = walk.current;
    if (!el) return;
    const top = window.scrollY + el.getBoundingClientRect().top;
    const scrollable = el.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: top + ((index + 0.5) / DSP_SUBSECTIONS.length) * scrollable,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="dsp"
      ref={root}
      className="wedge-pattern border-b border-[var(--rule-strong)] bg-[var(--paper)] px-5 pb-16 pt-20 sm:px-8 sm:pt-28"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <StationHeader
          index="04"
          label="DSP engine"
          title="Inside the DSP engine"
          lede="Sixteen stages turn air pressure into a speaker timeline. Most of the work is careful conditioning and honest uncertainty, not a single model."
        />

        {reduced || !desktop ? (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DSP_SUBSECTIONS.map((item) => (
              <div key={item.id} className="plate-paper p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="display text-[1.4rem] text-[var(--ink)]">{item.title}</h3>
                  <span className="mono-label text-[var(--muted)]">{item.num}</span>
                </div>
                <p className="mt-2 text-[12.5px] leading-snug text-[var(--ink-2)]">{item.summary}</p>
                {item.formula ? (
                  <p className="mono-readout mt-2 text-[11px] text-[var(--signal-dim)]">{item.formula}</p>
                ) : null}
              </div>
            ))}
          </div>
        ) : (
          <div ref={walk} className="relative mt-8" style={{ height: "300vh" }}>
            <div className="sticky top-0 flex h-[100svh] flex-col justify-center pb-8 pt-20">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1">
                  {DSP_SUBSECTIONS.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => jumpTo(index)}
                      aria-label={`Stage ${item.num}: ${item.title}`}
                      title={`${item.num} · ${item.title}`}
                      className="group flex h-11 w-[18px] items-end sm:w-[22px]"
                    >
                      <span
                        className={`block w-full border-t-2 transition-all ${
                          index === active
                            ? "h-5 border-[var(--signal-dim)] bg-[var(--signal)]/40"
                            : index < active
                              ? "h-3 border-[var(--ink-2)] bg-[var(--ink-2)]/20"
                              : "h-2 border-[var(--rule-strong)] group-hover:h-3"
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {GROUPS.map((g) => (
                    <span
                      key={g.id}
                      className={`mono-label ${
                        g.id === group ? "text-[var(--signal-dim)]" : "text-[var(--muted)]"
                      }`}
                    >
                      {g.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid flex-1 gap-5 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]">
                <DspVisual group={group} />

                <div className="flex min-h-0 flex-col">
                  <div className="plate-paper flex flex-1 flex-col p-5">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="display text-[clamp(1.7rem,2.8vw,2.5rem)] text-[var(--ink)]">
                  {stage.title}
                </h3>
                <span className="mono-readout shrink-0 text-[11px] text-[var(--muted)]">
                  STAGE {String(active + 1).padStart(2, "0")} / {DSP_SUBSECTIONS.length} · {group}
                </span>
              </div>
                    {stage.formula ? (
                      <p className="mono-readout mt-2 break-words border-l-2 border-[var(--signal)] pl-3 text-[12px] leading-relaxed text-[var(--ink-2)]">
                        {stage.formula}
                      </p>
                    ) : null}
                    <p className="mt-3 text-[13.5px] leading-relaxed text-[var(--ink-2)]">
                      {stage.summary}
                    </p>
                    {stage.details ? (
                      <ul className="mt-2 space-y-1">
                        {stage.details.map((detail) => (
                          <li key={detail} className="flex gap-2 text-[12px] leading-snug text-[var(--muted)]">
                            <span aria-hidden className="text-[var(--signal-dim)]">+</span>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {stage.caveat ? (
                      <p className="mt-auto border-t border-[var(--rule)] pt-3 text-[12px] leading-snug text-[var(--amber-ink)]">
                        Caveat · {stage.caveat}
                      </p>
                    ) : null}
                  </div>
                  <div className="mt-2 h-1 w-full bg-[var(--rule)]" aria-hidden>
                    <div
                      className="h-full bg-[var(--signal-dim)] transition-[width] duration-500"
                      style={{ width: `${progress.toFixed(2)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <p className="mono-label mt-6 max-w-[80ch] text-[var(--muted)]" data-reveal>
          Honest edge · overlap detection flags simultaneous speech; it does not prove clean separation.
          All three full recovery attempts failed the recognition-confidence gate.
        </p>
      </div>
    </section>
  );
}
