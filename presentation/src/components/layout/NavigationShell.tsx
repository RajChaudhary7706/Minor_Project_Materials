"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Cpu,
  Maximize2,
  Menu,
  Minimize2,
  MonitorPlay,
  ScrollText,
  X,
} from "lucide-react";
import { NAV_SECTIONS } from "@/data/reportData";

interface NavigationShellProps {
  mode: "story" | "presentation";
  onToggleMode: () => void;
  liteMode: boolean;
  onToggleLiteMode: () => void;
  activeSectionIndex: number;
  onSelectSection: (index: number) => void;
  scrollProgress: number;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export function NavigationShell({
  mode,
  onToggleMode,
  liteMode,
  onToggleLiteMode,
  activeSectionIndex,
  onSelectSection,
  scrollProgress,
  isFullscreen,
  onToggleFullscreen,
}: NavigationShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const progressPct =
    mode === "presentation"
      ? ((activeSectionIndex + 1) / NAV_SECTIONS.length) * 100
      : Math.min(100, Math.max(0, scrollProgress * 100));

  const currentNav = NAV_SECTIONS[activeSectionIndex] ?? NAV_SECTIONS[0];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-sm">
        {/* Top Row: Brand + Controls */}
        <div className="max-w-[1480px] mx-auto px-4 h-12 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectSection(0)}
            className="flex items-center gap-2.5 text-left shrink-0 group"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-sky-600 group-hover:scale-125 transition" />
            <div className="flex items-baseline gap-2.5">
              <div className="font-display text-xs sm:text-sm font-bold tracking-wide uppercase text-slate-900">
                CONVERSATION<span className="text-sky-700"> INTELLIGENCE</span>
              </div>
              <div className="hidden md:block font-mono text-[10px] text-slate-500">
                Minor Project · integrate/unified-pipeline
              </div>
            </div>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleLiteMode}
              title="Toggle Lightweight 2D Mode for weaker hardware"
              className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono border transition ${
                liteMode
                  ? "bg-amber-50 border-amber-300 text-amber-800"
                  : "bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200/70 hover:text-slate-900"
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>{liteMode ? "Lite 2D" : "3D Core"}</span>
            </button>

            <button
              type="button"
              onClick={onToggleMode}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-medium border transition ${
                mode === "presentation"
                  ? "bg-sky-700 border-sky-800 text-white shadow-sm hover:bg-sky-800"
                  : "bg-violet-50 border-violet-300 text-violet-800 hover:bg-violet-100"
              }`}
            >
              {mode === "presentation" ? (
                <>
                  <ScrollText className="w-3.5 h-3.5" />
                  <span>Scroll View</span>
                </>
              ) : (
                <>
                  <MonitorPlay className="w-3.5 h-3.5" />
                  <span>Slide Deck</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onToggleFullscreen}
              title="Toggle Fullscreen"
              aria-label="Toggle Fullscreen"
              className="p-1.5 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-200/70 transition"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Open section menu"
              className="xl:hidden p-1.5 rounded-lg bg-slate-100 border border-slate-200 text-slate-900"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Second Row: Full 12-item Academic Section Bar on Desktop (xl+) */}
        <div className="hidden xl:block border-t border-slate-200/80 bg-slate-50/90">
          <nav
            aria-label="Primary sections"
            className="max-w-[1480px] mx-auto px-4 h-9 flex items-center justify-between gap-1"
          >
            {NAV_SECTIONS.map((sec, idx) => {
              const active = idx === activeSectionIndex;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => onSelectSection(idx)}
                  className={`px-1.5 2xl:px-2 py-0.5 2xl:py-1 rounded-md text-[10px] 2xl:text-[11px] font-mono whitespace-nowrap transition ${
                    active
                      ? "bg-sky-100 text-sky-900 font-semibold border border-sky-300"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 border border-transparent"
                  }`}
                >
                  <span className="opacity-70 mr-1">{sec.num}</span>
                  {sec.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Progress Bar */}
        <div className="h-[2px] w-full bg-slate-200">
          <div
            className="h-full bg-gradient-to-r from-sky-600 via-blue-600 to-violet-600 transition-all duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Mobile / Tablet Drawer */}
        {mobileOpen && (
          <div className="xl:hidden bg-white border-b border-slate-200 px-4 py-4 max-h-[75vh] overflow-y-auto shadow-lg">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {NAV_SECTIONS.map((sec, idx) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => {
                    onSelectSection(idx);
                    setMobileOpen(false);
                  }}
                  className={`p-2.5 rounded-lg text-left font-mono text-xs border transition ${
                    idx === activeSectionIndex
                      ? "bg-sky-50 border-sky-400 text-sky-900 font-semibold"
                      : "bg-slate-50 border-slate-200 text-slate-700 hover:text-slate-900"
                  }`}
                >
                  <span className="opacity-70 mr-1.5">{sec.num}</span>
                  {sec.label}
                </button>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-slate-200 flex items-center justify-between">
              <button
                type="button"
                onClick={onToggleLiteMode}
                className="text-xs font-mono text-slate-700 hover:text-slate-900"
              >
                Graphics: {liteMode ? "Lite 2D Fallback" : "Full 3D WebGL"}
              </button>
              <span className="text-[11px] font-mono text-slate-500">Keys: ← / →</span>
            </div>
          </div>
        )}
      </header>

      {/* Bottom Floating Navigation Controls */}
      <div className="fixed bottom-3 right-3 z-40 flex items-center gap-1.5 sm:gap-2 scale-90 sm:scale-100 origin-bottom-right">
        <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-full bg-white/95 border border-slate-300 shadow-md text-xs font-mono">
          <span className="text-sky-700 font-semibold">{currentNav.num}</span>
          <span className="text-slate-900 font-medium">{currentNav.label}</span>
          <span className="text-slate-500">
            ({activeSectionIndex + 1}/{NAV_SECTIONS.length})
          </span>
        </div>

        <button
          type="button"
          onClick={() => onSelectSection(Math.max(0, activeSectionIndex - 1))}
          disabled={activeSectionIndex === 0}
          aria-label="Previous section"
          className="p-2.5 rounded-full bg-white/95 border border-slate-300 shadow-md text-slate-800 disabled:opacity-35 hover:border-sky-500 transition"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() =>
            onSelectSection(Math.min(NAV_SECTIONS.length - 1, activeSectionIndex + 1))
          }
          disabled={activeSectionIndex === NAV_SECTIONS.length - 1}
          aria-label="Next section"
          className="p-2.5 rounded-full bg-white/95 border border-slate-300 shadow-md text-slate-800 disabled:opacity-35 hover:border-sky-500 transition"
        >
          <ArrowRight className="w-4 h-4" />
        </button>

        {mode === "story" && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="p-2.5 rounded-full bg-white/95 border border-slate-300 shadow-md text-sky-700 hover:border-sky-500 transition"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}
      </div>
    </>
  );
}
