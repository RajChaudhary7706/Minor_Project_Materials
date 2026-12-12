"use client";

import React from "react";

export function StationHeader({
  index,
  label,
  title,
  lede,
  dark = false,
}: {
  index: string;
  label: string;
  title: string;
  lede?: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <header
      className={`grid gap-x-6 gap-y-3 border-t pt-4 md:grid-cols-[130px_minmax(0,1fr)] ${
        dark ? "border-white/20" : "border-[var(--rule-strong)]"
      }`}
    >
      <div className={`mono-label pt-2 ${dark ? "text-white/55" : "text-[var(--muted)]"}`}>
        {index} / {label}
      </div>
      <div>
        <h2
          className={`display text-[clamp(2.4rem,5vw,4.6rem)] ${
            dark ? "text-[var(--paper)]" : "text-[var(--ink)]"
          }`}
        >
          {title}
        </h2>
        {lede ? (
          <p
            className={`mt-3 max-w-[62ch] text-[15px] leading-relaxed ${
              dark ? "text-white/70" : "text-[var(--muted)]"
            }`}
          >
            {lede}
          </p>
        ) : null}
      </div>
    </header>
  );
}

export function Readout({
  label,
  value,
  unit,
  dark = false,
  signal = false,
}: {
  label: string;
  value: string;
  unit?: string;
  dark?: boolean;
  signal?: boolean;
}) {
  return (
    <div className={`min-w-0 ${dark ? "text-[var(--paper)]" : "text-[var(--ink)]"}`}>
      <div className={`mono-label mb-1 ${dark ? "text-white/60" : "text-[var(--muted)]"}`}>
        {label}
      </div>
      <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
        <span
          className={`mono-readout text-[clamp(1.05rem,1.5vw,1.35rem)] font-medium ${
            signal ? "text-[var(--signal)]" : ""
          }`}
        >
          {value}
        </span>
        {unit ? (
          <span className={`mono-label ${dark ? "text-white/60" : "text-[var(--muted)]"}`}>
            {unit}
          </span>
        ) : null}
      </div>
    </div>
  );
}

const STATUS_STYLE: Record<string, { label: string; tone: string }> = {
  Implemented: { label: "IMPLEMENTED", tone: "text-[var(--signal-dim)] border-[var(--signal-dim)]" },
  "Experimentally Tested": {
    label: "MEASURED",
    tone: "text-[var(--signal-dim)] border-[var(--signal-dim)]",
  },
  "Experimental / Partial": {
    label: "PARTIAL",
    tone: "text-[var(--amber-ink)] border-[var(--amber)]",
  },
  "Proposed Architecture": {
    label: "PROPOSED",
    tone: "text-[var(--muted)] border-[var(--rule-strong)]",
  },
  "Future Work": { label: "FUTURE", tone: "text-[var(--muted)] border-[var(--rule-strong)]" },
};

export function StatusTag({ status, dark = false }: { status: string; dark?: boolean }) {
  const style = STATUS_STYLE[status] ?? {
    label: status.toUpperCase(),
    tone: dark ? "text-white/60 border-white/30" : "text-[var(--muted)] border-[var(--rule-strong)]",
  };
  return (
    <span
      className={`inline-flex items-center border px-1.5 py-0.5 font-mono text-[9px] tracking-[0.14em] ${style.tone}`}
    >
      {style.label}
    </span>
  );
}

export function Rule({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <div
      className={`link-rail ${className}`}
      style={dark ? { background: "rgba(244,241,234,0.3)" } : undefined}
      aria-hidden
    />
  );
}

export function Tick({ active = false }: { active?: boolean }) {
  return (
    <span
      aria-hidden
      className={`inline-block h-2 w-2 border ${
        active ? "border-[var(--signal)] bg-[var(--signal)]" : "border-current"
      }`}
    />
  );
}
