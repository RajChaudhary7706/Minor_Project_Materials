"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { DSP_SUBSECTIONS } from "@/data/dspAndAiData";
import { TIMELINE_SEGMENTS_3D } from "@/data/sceneData";
import gsap from "gsap";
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

const SCOPE_LABELS = [
  "PRESSURE → VOLTAGE",
  "SAMPLING · Fs",
  "NYQUIST = Fs/2 = 8 kHz",
  "MONO · (L+R)/2",
  "DC OFFSET REMOVED",
  "PEAK → 0.95",
  "ANTI-ALIAS ↓ 16 kHz",
  "RMS · dBFS",
  "VOICE ACTIVITY",
  "FFT SPECTRUM",
  "STFT · HANN",
  "EMBEDDING SPACE",
  "CLUSTERING · d = 1 − cos",
  "SPEAKER TIMELINE",
  "OVERLAP INTERVAL",
  "SEPARATION GATE",
];

const SPECTRUM = Array.from({ length: 16 }, (_, row) =>
  Array.from({ length: 48 }, (_, col) => {
    const band = Math.exp(-Math.pow((row - 7.5 - 3.5 * Math.sin(col * 0.16)) / 3.2, 2));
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
const CLUSTER_CENTERS = [
  [0.3, 0.34],
  [0.68, 0.3],
  [0.5, 0.7],
];

/** Build an SVG path for y(t) in [-1,1] mapped into a 640xH box. */
function wavePath(fn: (t: number) => number, height = 180, samples = 160) {
  const mid = height / 2;
  const amp = height * 0.42;
  const pts: string[] = [];
  for (let i = 0; i <= samples; i += 1) {
    const t = i / samples;
    const x = (t * 640).toFixed(1);
    const y = (mid - fn(t) * amp).toFixed(1);
    pts.push(`${i === 0 ? "M" : "L"}${x},${y}`);
  }
  return pts.join(" ");
}

const speech = (t: number) =>
  Math.sin(t * Math.PI * 2 * 3) * 0.55 *
    (0.35 + 0.65 * Math.abs(Math.sin(t * Math.PI * 2.2))) +
  Math.sin(t * Math.PI * 2 * 11 + 1) * 0.18 * Math.abs(Math.sin(t * Math.PI * 3));

function WaveRow({
  label,
  d,
  stroke = "var(--signal)",
  dashedMid = true,
  height = 180,
}: {
  label: string;
  d: string;
  stroke?: string;
  dashedMid?: boolean;
  height?: number;
}) {
  return (
    <div className="flex h-full min-h-0 min-w-0 flex-1 items-center gap-3">
      <span className="mono-label w-[64px] shrink-0 text-white/60">{label}</span>
      <svg
        viewBox={`0 0 640 ${height}`}
        preserveAspectRatio="none"
        className="h-full min-h-0 min-w-0 flex-1"
        aria-hidden
      >
        {dashedMid ? (
          <line
            x1="0"
            x2="640"
            y1={height / 2}
            y2={height / 2}
            stroke="rgba(244,241,234,0.25)"
            strokeDasharray="5 5"
            strokeWidth="1"
          />
        ) : null}
        <path d={d} fill="none" stroke={stroke} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

function StageGraphic({ stageIndex }: { stageIndex: number }) {
  const [s] = [stageIndex];

  if (s === 0) {
    return (
      <div className="flex h-full flex-col gap-4">
        <WaveRow label="pressure" d={wavePath((t) => Math.sin(t * Math.PI * 2 * 2.5))} />
        <div className="flex items-center gap-3 pl-[76px]">
          <span className="font-mono text-[10px] text-[var(--amber)]">microphone transduces pressure → voltage</span>
          <span className="h-px flex-1 bg-white/20" aria-hidden />
          <span className="font-mono text-[10px] text-white/60">vocal folds → pitch · tract → formants</span>
        </div>
        <WaveRow label="voltage" stroke="var(--amber)" d={wavePath((t) => Math.sin(t * Math.PI * 2 * 2.5))} />
      </div>
    );
  }

  if (s === 1) {
    const dots = Array.from({ length: 25 }, (_, i) => i / 24);
    return (
      <div className="flex h-full flex-col">
        <svg viewBox="0 0 640 180" preserveAspectRatio="none" className="min-h-0 w-full flex-1" aria-hidden>
          <line x1="0" x2="640" y1="90" y2="90" stroke="rgba(244,241,234,0.25)" strokeDasharray="5 5" />
          <path d={wavePath((t) => Math.sin(t * Math.PI * 2 * 2))} fill="none" stroke="var(--signal)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" opacity="0.55" />
          {dots.map((t, i) => {
            const y = 90 - Math.sin(t * Math.PI * 4) * 75.6;
            return (
              <g key={i}>
                <line x1={t * 640} x2={t * 640} y1="90" y2={y} stroke="var(--amber)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                <circle cx={t * 640} cy={y} r="4" fill="var(--amber)" vectorEffect="non-scaling-stroke" />
              </g>
            );
          })}
        </svg>
        <div className="flex justify-between border-t border-white/15 pt-2 font-mono text-[9px] text-white/60">
          <span>n = 0</span><span>every 1/Fs seconds</span><span>t = n / Fs</span><span>duration = N / Fs</span>
        </div>
      </div>
    );
  }

  if (s === 2) {
    const bars = Array.from({ length: 40 }, (_, i) => {
      const f = i / 40;
      return Math.max(0.08, Math.exp(-Math.pow(f * 3.2, 2)) * (0.7 + 0.3 * Math.abs(Math.sin(i * 1.7))));
    });
    return (
      <div className="flex h-full flex-col">
        <div className="relative flex min-h-0 flex-1 items-end gap-[2px]">
          {bars.map((v, i) => (
            <span
              key={i}
              className="block flex-1"
              style={{
                height: `${(v * 100).toFixed(1)}%`,
                background: i < 16 ? "var(--signal)" : "rgba(244,241,234,0.18)",
              }}
            />
          ))}
          <div className="absolute inset-y-0 w-px border-l border-dashed border-[var(--amber)]" style={{ left: "40%" }} aria-hidden>
            <span className="mono-label absolute -top-1 left-1 whitespace-nowrap text-[var(--amber)]">Nyquist 8 kHz</span>
          </div>
        </div>
        <div className="flex justify-between border-t border-white/15 pt-2 font-mono text-[9px] text-white/60">
          <span>0 Hz</span><span className="text-[var(--signal)]">speech energy kept</span><span>above 8 kHz discarded</span><span>Fs/2</span>
        </div>
      </div>
    );
  }

  if (s === 3) {
    const left = (t: number) => Math.sin(t * Math.PI * 2 * 3) * 0.7;
    const right = (t: number) => Math.sin(t * Math.PI * 2 * 3 + 0.9) * 0.7;
    return (
      <div className="flex h-full flex-col gap-3">
        <WaveRow label="left" d={wavePath(left, 120)} height={120} />
        <WaveRow label="right" d={wavePath(right, 120)} height={120} />
        <WaveRow label="(L+R)/2" stroke="var(--amber)" d={wavePath((t) => (left(t) + right(t)) / 2, 120)} height={120} />
        <p className="mono-label text-white/55">one channel required by VAD · STT — spatial cues are lost</p>
      </div>
    );
  }

  if (s === 4) {
    return (
      <div className="flex h-full flex-col gap-4">
        <div className="relative flex min-h-0 flex-1 flex-col">
          <WaveRow label="before" d={wavePath((t) => 0.38 + speech(t) * 0.62, 160)} height={160} />
          <span className="mono-label absolute right-2 top-1 text-[var(--amber)]">mean ≠ 0 — DC bias</span>
        </div>
        <WaveRow label="centred" d={wavePath((t) => speech(t) * 0.85, 160)} height={160} />
        <p className="mono-label text-white/55">centred[n] = x[n] − mean · bias only, not acoustic noise</p>
      </div>
    );
  }

  if (s === 5) {
    return (
      <div className="flex h-full flex-col gap-4">
        <div className="relative flex min-h-0 flex-1 flex-col">
          <span className="mono-label absolute left-[76px] top-0 text-[var(--amber)]">+0.95 ceiling</span>
          <WaveRow label="loud" d={wavePath((t) => speech(t) * 1.05, 170)} height={170} />
          <span className="mono-label absolute bottom-0 left-[76px] text-[var(--amber)]">−0.95 ceiling</span>
          <span className="absolute inset-x-[76px] top-[14%] border-t border-dashed [border-color:color-mix(in_srgb,var(--amber)_70%,transparent)]" aria-hidden />
          <span className="absolute inset-x-[76px] bottom-[14%] border-t border-dashed [border-color:color-mix(in_srgb,var(--amber)_70%,transparent)]" aria-hidden />
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] text-[var(--signal)]">× 0.95 / peak</span>
          <span className="h-px flex-1 bg-white/20" aria-hidden />
          <span className="font-mono text-[10px] text-white/60">consistent range, no clipping — scaling is not denoising</span>
        </div>
        <WaveRow label="scaled" d={wavePath((t) => speech(t) * 0.72, 170)} height={170} />
      </div>
    );
  }

  if (s === 6) {
    const dense = Array.from({ length: 49 }, (_, i) => i / 48);
    const sparse = Array.from({ length: 13 }, (_, i) => i / 12);
    return (
      <div className="flex h-full items-center gap-4">
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div>
            <p className="mono-label mb-1 text-white/55">native rate — many samples</p>
            <svg viewBox="0 0 640 180" preserveAspectRatio="none" className="h-[86px] w-full" aria-hidden>
              <path d={wavePath((t) => Math.sin(t * Math.PI * 2 * 2))} fill="none" stroke="var(--signal)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" opacity="0.6" />
              {dense.map((t, i) => (
                <circle key={i} cx={t * 640} cy={90 - Math.sin(t * Math.PI * 4) * 75} r="3" fill="var(--signal)" vectorEffect="non-scaling-stroke" />
              ))}
            </svg>
          </div>
          <div>
            <p className="mono-label mb-1 text-white/55">after anti-alias filter — 16 kHz</p>
            <svg viewBox="0 0 640 180" preserveAspectRatio="none" className="h-[86px] w-full" aria-hidden>
              <path d={wavePath((t) => Math.sin(t * Math.PI * 2 * 2))} fill="none" stroke="var(--amber)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
              {sparse.map((t, i) => (
                <circle key={i} cx={t * 640} cy={90 - Math.sin(t * Math.PI * 4) * 75} r="4" fill="var(--amber)" vectorEffect="non-scaling-stroke" />
              ))}
            </svg>
          </div>
        </div>
        <div className="hidden w-[110px] shrink-0 border border-white/20 p-2 text-center md:block">
          <p className="mono-label text-[var(--amber)]">low-pass</p>
          <p className="mt-1 text-[9px] leading-snug text-white/55">blocks aliasing before downsampling</p>
        </div>
      </div>
    );
  }

  if (s === 7) {
    const frames = [0.08, 0.32, 0.55, 0.4, 0.72, 0.9, 0.5, 0.22];
    return (
      <div className="flex h-full flex-col">
        <div className="relative min-h-0 flex-1">
          <WaveRow label="audio" d={wavePath(speech, 200)} height={200} />
          {frames.map((_, i) => (
            <span
              key={i}
              aria-hidden
              className="absolute bottom-0 top-0 border-l border-dashed border-white/20"
              style={{ left: `calc(76px + (100% - 76px) * ${(i + 1) / frames.length})` }}
            />
          ))}
        </div>
        <div className="relative mt-3 flex items-end gap-[2px] border-t border-white/15 pt-2" style={{ marginLeft: 76 }}>
          {frames.map((v, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <span
                className="block w-full [background:color-mix(in_srgb,var(--amber)_80%,transparent)]"
                style={{ height: `${8 + v * 44}px` }}
              />
              <span className="font-mono text-[8px] text-white/55">{(-36 + v * 30).toFixed(0)}dB</span>
            </div>
          ))}
          <span className="mono-label absolute -top-5 left-0 text-white/55">frame RMS → dBFS</span>
        </div>
      </div>
    );
  }

  if (s === 8) {
    const segs: [number, number, boolean][] = [
      [0, 14, false], [14, 34, true], [34, 46, false], [46, 68, true], [68, 78, false], [78, 100, true],
    ];
    return (
      <div className="flex h-full flex-col">
        <div className="relative min-h-0 flex-1">
          <WaveRow label="frames" d={wavePath(speech, 200)} height={200} />
          <div className="absolute inset-y-0 flex" style={{ left: 76, right: 0 }} aria-hidden>
            {segs.map(([a, b, on], i) => (
              <span
                key={i}
                className="h-full border-x border-white/10"
                style={{
                  width: `${b - a}%`,
                  background: on ? "rgba(63,191,147,0.13)" : "rgba(244,241,234,0.05)",
                }}
              />
            ))}
          </div>
          <span className="absolute inset-x-0 border-t border-dashed [border-color:color-mix(in_srgb,var(--amber)_80%,transparent)]" style={{ top: "30%", left: 76 }} aria-hidden />
          <span className="mono-label absolute right-1 text-[var(--amber)]" style={{ top: "24%" }}>energy threshold</span>
        </div>
        <div className="flex gap-4 border-t border-white/15 pt-2 font-mono text-[9px] text-white/60" style={{ marginLeft: 76 }}>
          <span className="text-[var(--signal)]">speech-active frames</span>
          <span>silence / background</span>
          <span className="ml-auto">activity only — not words, not identity</span>
        </div>
      </div>
    );
  }

  if (s === 9) {
    const peaks = [0.15, 0.4, 0.85, 0.55, 0.95, 0.45, 0.7, 0.3, 0.18, 0.42, 0.6, 0.28, 0.12, 0.08, 0.05, 0.04];
    return (
      <div className="flex h-full items-center gap-4">
        <div className="min-w-0 flex-1">
          <p className="mono-label mb-1 text-white/55">time window x[n]</p>
          <svg viewBox="0 0 640 180" preserveAspectRatio="none" className="h-[120px] w-full" aria-hidden>
            <path d={wavePath(speech)} fill="none" stroke="var(--signal)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <span aria-hidden className="font-mono text-lg text-[var(--amber)]">→</span>
        <div className="min-w-0 flex-1">
          <p className="mono-label mb-1 text-white/55">frequency bins X[k]</p>
          <div className="flex h-[120px] items-end gap-[3px]">
            {peaks.map((v, i) => (
              <span key={i} className="block flex-1 [background:color-mix(in_srgb,var(--amber)_85%,transparent)]" style={{ height: `${(v * 100).toFixed(1)}%` }} />
            ))}
          </div>
          <p className="mt-1 font-mono text-[9px] text-white/55">resolution set by frame length N and Fs</p>
        </div>
      </div>
    );
  }

  if (s === 10) {
    return (
      <div className="flex h-full gap-3">
        <div className="grid min-w-0 flex-1 gap-[2px]" style={{ gridTemplateRows: "repeat(16, minmax(0,1fr))" }}>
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
          <span className="mono-label text-white/60">8 kHz</span>
          <div className="flex flex-col items-center gap-1.5">
            <svg viewBox="0 0 60 60" className="h-14 w-full text-[var(--amber)]" aria-hidden>
              <line x1="2" x2="58" y1="58" y2="58" stroke="rgba(244,241,234,0.2)" strokeDasharray="3 3" strokeWidth="1" />
              <path d="M2 58 C 18 58 22 2 30 2 C 38 2 42 58 58 58" fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="mono-label text-white/60">Hann</span>
          </div>
          <span className="mono-label text-white/60">0 Hz</span>
        </div>
      </div>
    );
  }

  if (s === 11) {
    return (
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
        <span className="mono-label absolute bottom-2 left-2 text-white/60">192-D or 512-D per region</span>
        <span className="mono-label absolute right-2 top-2 text-white/60">acoustic vector — not a name</span>
      </div>
    );
  }

  if (s === 12) {
    return (
      <div className="relative h-full border border-white/15">
        {[0.25, 0.5, 0.75].map((line) => (
          <React.Fragment key={line}>
            <span className="absolute inset-y-0 w-px bg-white/10" style={{ left: `${line * 100}%` }} />
            <span className="absolute inset-x-0 h-px bg-white/10" style={{ top: `${line * 100}%` }} />
          </React.Fragment>
        ))}
        {CLUSTER_CENTERS.map(([cx, cy], ci) => (
          <span
            key={ci}
            aria-hidden
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed"
            style={{
              left: `${cx * 100}%`,
              top: `${(1 - cy) * 100}%`,
              width: 148,
              height: 148,
              borderColor: CLUSTER_COLOR[ci],
              opacity: 0.65,
            }}
          />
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
        <span className="mono-label absolute bottom-2 left-2 text-white/60">complete-linkage · threshold tuned on dev data</span>
        <span className="mono-label absolute right-2 top-2 text-white/60">too high → merge · too low → split</span>
      </div>
    );
  }

  if (s === 13) {
    return (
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
                    background: seg.overlap
                      ? "rgba(217,154,43,0.35)"
                      : `color-mix(in srgb, ${CLUSTER_COLOR[lane]} 22%, transparent)`,
                    borderColor: seg.overlap ? "var(--amber)" : CLUSTER_COLOR[lane],
                  }}
                  title={seg.provenance}
                />
              ))}
            </div>
          </div>
        ))}
        <div className="flex justify-between border-t border-white/15 pt-2 font-mono text-[9px] text-white/60">
          <span>0 s — original timestamps kept</span>
          <span>amber = overlap flagged</span>
          <span>end</span>
        </div>
      </div>
    );
  }

  if (s === 14) {
    return (
      <div className="flex h-full flex-col justify-center gap-6">
        <div className="relative h-24">
          <span className="absolute left-[8%] top-2 h-7 border border-[var(--signal)] [background:color-mix(in_srgb,var(--signal)_20%,transparent)]" style={{ width: "52%" }}>
            <span className="mono-label absolute -top-5 left-0 text-[var(--signal)]">a → b</span>
          </span>
          <span className="absolute left-[42%] top-[52px] h-7 border border-[var(--amber)] [background:color-mix(in_srgb,var(--amber)_20%,transparent)]" style={{ width: "44%" }}>
            <span className="mono-label absolute -top-5 left-0 text-[var(--amber)]">c → d</span>
          </span>
          <span className="absolute left-[42%] top-2 h-[84px] w-[18%] border-x border-dashed border-white/50 bg-white/10" />
        </div>
        <p className="mono-readout text-[13px] text-[var(--paper)]">
          o = max(0, min(b, d) − max(a, c)) &gt; 0
        </p>
        <p className="max-w-[52ch] text-[12.5px] leading-snug text-white/60">
          Both speaker labels survive simultaneous speech; the overlap is flagged, not discarded.
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col gap-4">
      <WaveRow label="mixed" d={wavePath((t) => speech(t) + Math.sin(t * Math.PI * 2 * 7) * 0.35, 130)} height={130} />
      <div className="flex items-center gap-3">
        <span className="font-mono text-[10px] text-white/60">attempted separation (SepFormer)</span>
        <span className="h-px flex-1 bg-white/20" aria-hidden />
        <span className="border border-[var(--signal)] px-1.5 py-0.5 font-mono text-[9px] tracking-[0.12em] text-[var(--signal)]">
          CONFIDENCE GATE — 2 / 3 PASS
        </span>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-2 gap-3">
        <WaveRow label="voice A" d={wavePath((t) => speech(t) * 0.8, 130)} height={130} />
        <WaveRow label="voice B" stroke="var(--amber)" d={wavePath((t) => Math.sin(t * Math.PI * 2 * 7) * 0.5 + Math.sin(t * Math.PI * 2 * 2) * 0.3, 130)} height={130} />
      </div>
      <p className="text-[12px] leading-snug text-white/60">
        Fixing unnormalized amplitude (peak ~35.5 → shared-peak 0.98) lifted confirmed overlap gate
        passes from 0/3 to 2/3 (false accepts 2/9 → 1/9) — separation stays experimental.
      </p>
    </div>
  );
}

function DspVisual({ stageIndex }: { stageIndex: number }) {
  return (
    <div className="plate relative flex h-full flex-col overflow-hidden p-4 sm:p-5">
      <div className="mono-label flex items-center justify-between text-white/60">
        <span>Inspection scope</span>
        <span className="text-[var(--signal)]" data-step-text>{SCOPE_LABELS[stageIndex]}</span>
      </div>
      <div className="relative mt-4 min-h-0 flex-1" data-step-text>
        <StageGraphic stageIndex={stageIndex} />
      </div>
    </div>
  );
}

function Formula({ formula, featured = false }: { formula: string; featured?: boolean }) {
  const parts = formula.split(/\s+\|\s+/).map((part) => part.trim()).filter(Boolean);
  return (
    <div
      data-step-text={featured ? "" : undefined}
      className={
        featured
          ? "mt-4 flex min-h-[108px] flex-col justify-center space-y-2 border border-[var(--rule-strong)] border-l-[3px] border-l-[var(--signal-dim)] bg-[var(--paper-2)] px-6 py-5"
          : "mt-3 space-y-1.5 border border-[var(--rule)] bg-[var(--paper-2)] px-4 py-3"
      }
    >
      {parts.map((part) => (
        <p
          key={part}
          className={
            featured
              ? "break-words text-center text-[clamp(1.2rem,1.85vw,1.6rem)] leading-snug text-[var(--ink)]"
              : "break-words text-center text-[14px] leading-relaxed text-[var(--ink-2)] sm:text-[15px]"
          }
          style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontStyle: "italic" }}
        >
          {part}
        </p>
      ))}
    </div>
  );
}

export function Dsp() {
  const reduced = useReducedMotion();
  const desktop = useMediaQuery("(min-width: 1024px)");
  const root = useRef<HTMLElement>(null);
  const walk = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const prevActive = useRef(0);
  const [active, setActive] = useState(0);
  useStationReveal(root, reduced);

  useEffect(() => {
    const el = gridRef.current;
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

  const dspHeader = (
    <StationHeader
      index="04"
      label="DSP engine"
      title="Inside the DSP engine"
      lede="Sixteen stages turn air pressure into a speaker timeline. Most of the work is careful conditioning and honest uncertainty, not a single model."
    />
  );

  return (
    <section
      id="dsp"
      ref={root}
      className={`wedge-pattern [background-attachment:fixed] border-b border-[var(--rule-strong)] bg-[var(--paper)] px-5 pb-16 sm:px-8 ${
        reduced || !desktop ? "pt-20 sm:pt-28" : "pt-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1280px]">
        {reduced || !desktop ? (
          <>
            {dspHeader}
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {DSP_SUBSECTIONS.map((item) => (
                <div key={item.id} className="plate-paper p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="display text-[1.4rem] text-[var(--ink)]">{item.title}</h3>
                    <span className="mono-label text-[var(--muted)]">{item.num}</span>
                  </div>
                  <p className="mt-2 text-[12.5px] leading-snug text-[var(--ink-2)]">{item.summary}</p>
                  {item.formula ? <Formula formula={item.formula} /> : null}
                </div>
              ))}
            </div>
          </>
        ) : (
          <div ref={walk} className="relative" style={{ height: "300vh" }}>
            <div className="sticky top-0 flex h-[100svh] flex-col justify-center pb-6 pt-16">
              {dspHeader}
              <div className="mb-3 mt-5 flex flex-wrap items-center justify-between gap-3">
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
                            ? "h-5 border-[var(--signal-dim)] [background:color-mix(in_srgb,var(--signal)_40%,transparent)]"
                            : index < active
                              ? "h-3 border-[var(--ink-2)] [background:color-mix(in_srgb,var(--ink-2)_20%,transparent)]"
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

              <div ref={gridRef} className="grid h-[min(460px,54vh)] gap-5 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]">
                <DspVisual stageIndex={active} />

                <div className="flex min-h-0 flex-col">
                  <div className="plate-paper flex h-full flex-col overflow-hidden p-5">
                    <div className="flex items-baseline justify-between gap-3" data-step-text>
                      <h3 className="display text-[clamp(1.6rem,2.6vw,2.3rem)] text-[var(--ink)]">
                        {stage.title}
                      </h3>
                      <span className="mono-readout shrink-0 text-[11px] text-[var(--muted)]">
                        STAGE {String(active + 1).padStart(2, "0")} / {DSP_SUBSECTIONS.length} · {group}
                      </span>
                    </div>
                    {stage.formula ? <Formula formula={stage.formula} featured /> : null}
                    <p className="mt-4 text-[13.5px] leading-relaxed text-[var(--ink-2)]" data-step-text>
                      {stage.summary}
                    </p>
                    {stage.details ? (
                      <ul className="mt-2 space-y-1" data-step-text>
                        {stage.details.map((detail) => (
                          <li key={detail} className="flex gap-2 text-[12px] leading-snug text-[var(--muted)]">
                            <span aria-hidden className="text-[var(--signal-dim)]">+</span>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {stage.caveat ? (
                      <p className="mt-auto border-t border-[var(--rule)] pt-3 text-[12px] leading-snug text-[var(--amber-ink)]" data-step-text>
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
          SepFormer shared-peak normalization (0.98) lifted gate passes from 0/3 to 2/3, remaining experimental.
        </p>
      </div>
    </section>
  );
}
