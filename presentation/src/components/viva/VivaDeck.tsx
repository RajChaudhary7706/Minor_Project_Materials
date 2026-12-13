"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./motion";
import { Open } from "./sections/Open";
import { Problem } from "./sections/Problem";
import { Architecture } from "./sections/Architecture";
import { Dsp } from "./sections/Dsp";
import { Ai } from "./sections/Ai";
import { Knowledge } from "./sections/Knowledge";
import { Evidence } from "./sections/Evidence";
import { Limits } from "./sections/Limits";
import { Close } from "./sections/Close";
import { ThemeSwitcher } from "./ThemeSwitcher";

const STATIONS = [
  { id: "open", num: "01", label: "Open" },
  { id: "problem", num: "02", label: "Problem" },
  { id: "architecture", num: "03", label: "Architecture" },
  { id: "dsp", num: "04", label: "DSP" },
  { id: "ai", num: "05", label: "AI" },
  { id: "knowledge", num: "06", label: "Knowledge" },
  { id: "evidence", num: "07", label: "Evidence" },
  { id: "limits", num: "08", label: "Limits" },
  { id: "close", num: "09", label: "Thank You" },
];

function SignalMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
      <rect x="0.5" y="0.5" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M5 12 h2 l1.5 -4 2 8 2 -10 2 12 1.5 -6 1 -2 h2" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function VivaDeck() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [showChrome, setShowChrome] = useState(false);
  const [progress, setProgress] = useState(0);
  const ticking = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        ticking.current = false;
        const marker = window.innerHeight * 0.34;
        let next = 0;
        for (let i = 0; i < STATIONS.length; i += 1) {
          const el = document.getElementById(STATIONS[i].id);
          if (el && el.getBoundingClientRect().top <= marker) next = i;
        }
        setActive(next);
        const openEl = document.getElementById("open");
        const closeEl = document.getElementById("close");
        const pastOpen = openEl ? openEl.getBoundingClientRect().bottom <= 72 : true;
        const beforeClose = closeEl ? closeEl.getBoundingClientRect().top > marker : true;
        setShowChrome(pastOpen && beforeClose);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(STATIONS.length - 1, index));
      const el = document.getElementById(STATIONS[clamped].id);
      el?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    },
    [reduced]
  );

  // Magnetic snapping between stations: when scrolling settles near a
  // station boundary, pull exactly onto it. The long Architecture/DSP
  // walks are left alone in their interiors so their scrub still works.
  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;

    let timer: number | undefined;
    let snapping = false;

    const stationTop = (id: string) => {
      const el = document.getElementById(id);
      return el ? window.scrollY + el.getBoundingClientRect().top : null;
    };

    const inWalkInterior = (y: number) => {
      for (const id of ["architecture", "dsp"] as const) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = window.scrollY + el.getBoundingClientRect().top;
        const bottom = top + el.offsetHeight;
        if (y > top + 140 && y < bottom - 140) return true;
      }
      return false;
    };

    const settle = () => {
      const y = window.scrollY;
      const targets = STATIONS.map((s) => stationTop(s.id)).filter(
        (t): t is number => t !== null
      );
      let best: number | null = null;
      let bestDist = Infinity;
      for (const t of targets) {
        const d = Math.abs(t - y);
        if (d < bestDist) {
          bestDist = d;
          best = t;
        }
      }
      if (bestDist <= 6) {
        snapping = false;
        return;
      }
      // Inside a walk, only the exit edge may snap: settling just before the
      // next station still pulls onto it, but the walk interior is untouched.
      const atWalkExit =
        best !== null &&
        (["architecture", "dsp"] as const).some((id) => {
          const el = document.getElementById(id);
          if (!el) return false;
          const top = window.scrollY + el.getBoundingClientRect().top;
          const bottom = top + el.offsetHeight;
          return (
            y > top + 140 &&
            y < bottom &&
            best >= bottom - 2 &&
            bottom - y <= window.innerHeight * 0.38
          );
        });
      if (snapping || (inWalkInterior(y) && !atWalkExit)) return;
      if (best !== null && bestDist <= window.innerHeight * 0.38) {
        snapping = true;
        window.scrollTo({ top: best, behavior: "smooth" });
        window.setTimeout(() => {
          snapping = false;
        }, 1400);
      }
    };

    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, 160);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, [reduced]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName) || target.isContentEditable)
      ) {
        return;
      }
      if (event.key === "ArrowRight" || event.key === "ArrowDown" || event.key === "PageDown") {
        event.preventDefault();
        goTo(active + 1);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault();
        goTo(active - 1);
      } else if (event.key === "Home") {
        event.preventDefault();
        goTo(0);
      } else if (event.key === "End") {
        event.preventDefault();
        goTo(STATIONS.length - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, goTo]);

  return (
    <div className="min-h-screen bg-[var(--foam-0)]">
      <a
        href="#open"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-[var(--ink)] focus:px-3 focus:py-2 focus:font-mono focus:text-[11px] focus:text-[var(--paper)]"
      >
        Skip to content
      </a>

      {showChrome && (
        <header id="viva-navbar" className="plate chrome-in fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5 text-[var(--paper)]">
            <SignalMark />
            <span className="mono-label hidden truncate sm:inline">Conversation Intelligence</span>
            <span className="mono-label sm:hidden">CI</span>
          </div>

          <nav aria-label="Presentation stations" className="ml-auto hidden min-w-0 items-center gap-0.5 lg:flex">
            {STATIONS.map((station, index) => (
              <button
                key={station.id}
                type="button"
                onClick={() => goTo(index)}
                aria-current={index === active ? "true" : undefined}
                className={`px-2 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.1em] transition-colors ${
                  index === active
                    ? "bg-[var(--paper)] text-[var(--ink)]"
                    : "text-white/60 hover:text-white/85"
                }`}
              >
                <span className="mr-1 opacity-60">{station.num}</span>
                {station.label}
              </button>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-3 lg:ml-0">
            <span className="mono-label text-white/55">
              {STATIONS[active].num} / {String(STATIONS.length).padStart(2, "0")}
            </span>
            <span className="mono-label hidden text-white/55 xl:inline">Viva · 10-20 min</span>
          </div>
        </div>
        <div className="h-[2px] w-full bg-white/10" aria-hidden>
          <div
            className="h-full bg-[var(--signal)] transition-[width] duration-150"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        </header>
      )}

      <main id="content">
        <Open onBegin={() => goTo(1)} />
        <Problem />
        <Architecture />
        <Dsp />
        <Ai />
        <Knowledge />
        <Evidence />
        <Limits />
        <Close />
      </main>
      <ThemeSwitcher />
    </div>
  );
}
