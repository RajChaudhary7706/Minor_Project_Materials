"use client";

import React, { useEffect, useRef, useState } from "react";

type ThemeId = "warm" | "navy" | "slate";

interface ThemeOption {
  id: ThemeId;
  name: string;
  desc: string;
  swatches: { label: string; hex: string }[];
}

const THEMES: ThemeOption[] = [
  {
    id: "warm",
    name: "Warm (Default)",
    desc: "Warm charcoal & paper middle; navy entry/ending",
    swatches: [
      { label: "Chamber", hex: "#222528" },
      { label: "Foam", hex: "#dedad1" },
      { label: "Signal", hex: "#3fbf93" },
      { label: "Amber", hex: "#d99a2b" },
    ],
  },
  {
    id: "navy",
    name: "Institute Navy",
    desc: "Matches entry & thank-you pages everywhere",
    swatches: [
      { label: "Navy", hex: "#15256d" },
      { label: "Foam", hex: "#e5e8f0" },
      { label: "Signal", hex: "#78be72" },
      { label: "Accent", hex: "#3e698d" },
    ],
  },
  {
    id: "slate",
    name: "Cool Slate",
    desc: "Deep slate & sky-blue middle; navy entry/ending",
    swatches: [
      { label: "Slate", hex: "#1e293b" },
      { label: "Foam", hex: "#e2e8f0" },
      { label: "Signal", hex: "#0ea5e9" },
      { label: "Amber", hex: "#f59e0b" },
    ],
  },
];

const STORAGE_KEY = "viva-theme";

export function ThemeSwitcher() {
  const [theme, setTheme] = useState<ThemeId>("warm");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as ThemeId | null;
      if (saved && THEMES.some((t) => t.id === saved)) {
        setTheme(saved);
        document.documentElement.dataset.theme = saved;
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const selectTheme = (id: ThemeId) => {
    setTheme(id);
    document.documentElement.dataset.theme = id;
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // Ignore storage access errors
    }
  };

  const active = THEMES.find((t) => t.id === theme) ?? THEMES[0];

  return (
    <div ref={containerRef} className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
      {open && (
        <div
          role="dialog"
          aria-label="Color theme selector"
          className="w-72 border border-[var(--rule-strong)] bg-[var(--paper)] p-3 text-[var(--ink)] shadow-xl"
        >
          <div className="mb-2 flex items-center justify-between border-b border-[var(--rule)] pb-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
              Color Template
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)] hover:text-[var(--ink)]"
            >
              Close
            </button>
          </div>
          <div className="space-y-1.5">
            {THEMES.map((item) => {
              const isSelected = item.id === theme;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectTheme(item.id)}
                  aria-pressed={isSelected}
                  className={`w-full border p-2 text-left transition-colors ${
                    isSelected
                      ? "border-[var(--chamber-2)] bg-[var(--foam-0)]"
                      : "border-[var(--rule)] bg-transparent hover:border-[var(--rule-strong)] hover:bg-[var(--paper-2)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[12px] font-semibold text-[var(--ink)]">{item.name}</span>
                    <span className="flex items-center gap-1">
                      {item.swatches.map((s) => (
                        <span
                          key={s.label}
                          title={`${s.label}: ${s.hex}`}
                          className="h-3.5 w-3.5 border border-black/20"
                          style={{ backgroundColor: s.hex }}
                        />
                      ))}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-[var(--muted)]">{item.desc}</p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {item.swatches.map((s) => (
                      <span
                        key={s.label}
                        className="inline-flex items-center gap-1 font-mono text-[9.5px] text-[var(--ink-2)]"
                      >
                        <span
                          className="inline-block h-2 w-2 border border-black/20"
                          style={{ backgroundColor: s.hex }}
                        />
                        {s.hex}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Switch color template"
        className="flex items-center gap-2.5 border border-[var(--rule-strong)] bg-[var(--paper)] px-3 py-2 text-[var(--ink)] shadow-md transition-colors hover:bg-[var(--paper-2)]"
      >
        <span className="flex items-center gap-1" aria-hidden>
          {active.swatches.map((s) => (
            <span
              key={s.label}
              className="h-3 w-3 border border-black/20"
              style={{ backgroundColor: s.hex }}
            />
          ))}
        </span>
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em]">
          {active.name}
        </span>
      </button>
    </div>
  );
}
