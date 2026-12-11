"use client";

import React from "react";

export function AudioCoreFallback({ mode = "hero" }: { mode?: "hero" | "transform" }) {
  const labels =
    mode === "hero"
      ? ["SPEAKER_00", "SPEAKER_01", "SPEAKER_02"]
      : ["Session", "Utterance", "Fact", "Decision", "Action Item", "Citation"];
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-slate-100/70">
      <div className="relative w-64 h-64 rounded-full border border-sky-400/50 flex items-center justify-center bg-gradient-to-br from-sky-50 via-white to-violet-50 shadow-sm">
        <div className="w-44 h-44 rounded-full border border-violet-400/50 flex items-center justify-center">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-sky-600 to-violet-600 opacity-85" />
        </div>
        {labels.map((lbl, idx) => {
          const angle = (idx / labels.length) * Math.PI * 2 - Math.PI / 2;
          const x = Math.cos(angle) * 122;
          const y = Math.sin(angle) * 122;
          return (
            <span
              key={lbl}
              style={{ transform: `translate(${x}px, ${y}px)` }}
              className="absolute px-2 py-0.5 rounded bg-white border border-slate-300 text-[10px] font-mono font-semibold text-slate-900 shadow-sm"
            >
              {lbl}
            </span>
          );
        })}
      </div>
    </div>
  );
}
