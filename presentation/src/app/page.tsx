"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NavigationShell } from "@/components/layout/NavigationShell";
import {
  Slide01Overview,
  Slide02Problem,
  Slide03Architecture,
  Slide04Dsp,
  Slide05Ai,
} from "@/components/slides/DeckSlidesPart1";
import {
  Slide06Knowledge,
  Slide07Implementation,
  Slide08Experiments,
  Slide09Verification,
  Slide10FutureViva,
  Slide11Team,
  Slide12ConclusionRefs,
} from "@/components/slides/DeckSlidesPart2";
import { NAV_SECTIONS } from "@/data/reportData";

export default function PresentationPage() {
  const [mode, setMode] = useState<"story" | "presentation">("presentation");
  const [liteMode, setLiteMode] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in restricted iframes
    }
  }, []);

  const selectSection = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(NAV_SECTIONS.length - 1, index));
      setDirection(clamped >= activeSectionIndex ? 1 : -1);
      setActiveSectionIndex(clamped);
      if (mode === "story") {
        const targetId = NAV_SECTIONS[clamped].id;
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
        }
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    },
    [activeSectionIndex, mode, reducedMotion]
  );

  // Keyboard navigation for slides
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        selectSection(activeSectionIndex + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        selectSection(activeSectionIndex - 1);
      } else if (e.key === "Home") {
        e.preventDefault();
        selectSection(0);
      } else if (e.key === "End") {
        e.preventDefault();
        selectSection(NAV_SECTIONS.length - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeSectionIndex, selectSection]);

  // Scroll mode progress tracking
  useEffect(() => {
    if (mode !== "story") return;
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? window.scrollY / docHeight : 0);

      const offsets = NAV_SECTIONS.map((s) => {
        const el = document.getElementById(s.id);
        return el ? el.getBoundingClientRect().top : Number.POSITIVE_INFINITY;
      });
      let bestIdx = 0;
      for (let i = 0; i < offsets.length; i++) {
        if (offsets[i] <= 180) bestIdx = i;
      }
      setActiveSectionIndex(bestIdx);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mode]);

  const renderSlide = (index: number) => {
    switch (index) {
      case 0:
        return (
          <Slide01Overview
            liteMode={liteMode}
            reducedMotion={reducedMotion}
            onJumpSlide={selectSection}
          />
        );
      case 1:
        return <Slide02Problem liteMode={liteMode} reducedMotion={reducedMotion} />;
      case 2:
        return (
          <Slide03Architecture liteMode={liteMode} reducedMotion={reducedMotion} />
        );
      case 3:
        return <Slide04Dsp liteMode={liteMode} reducedMotion={reducedMotion} />;
      case 4:
        return <Slide05Ai liteMode={liteMode} reducedMotion={reducedMotion} />;
      case 5:
        return (
          <Slide06Knowledge liteMode={liteMode} reducedMotion={reducedMotion} />
        );
      case 6:
        return (
          <Slide07Implementation
            liteMode={liteMode}
            reducedMotion={reducedMotion}
          />
        );
      case 7:
        return (
          <Slide08Experiments liteMode={liteMode} reducedMotion={reducedMotion} />
        );
      case 8:
        return (
          <Slide09Verification
            liteMode={liteMode}
            reducedMotion={reducedMotion}
          />
        );
      case 9:
        return (
          <Slide10FutureViva liteMode={liteMode} reducedMotion={reducedMotion} />
        );
      case 10:
        return <Slide11Team liteMode={liteMode} reducedMotion={reducedMotion} />;
      case 11:
        return (
          <Slide12ConclusionRefs
            liteMode={liteMode}
            reducedMotion={reducedMotion}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 lab-grid-bg relative overflow-x-hidden">
      {/* Subtle airy academic wash */}
      <div className="pointer-events-none fixed -top-36 left-1/4 w-[480px] h-[480px] rounded-full bg-sky-200/35 blur-[130px]" />
      <div className="pointer-events-none fixed bottom-0 right-1/5 w-[440px] h-[440px] rounded-full bg-violet-200/30 blur-[130px]" />

      <NavigationShell
        mode={mode}
        onToggleMode={() => {
          setMode((m) => (m === "story" ? "presentation" : "story"));
          window.scrollTo({ top: 0, behavior: "auto" });
        }}
        liteMode={liteMode}
        onToggleLiteMode={() => setLiteMode((v) => !v)}
        activeSectionIndex={activeSectionIndex}
        onSelectSection={selectSection}
        scrollProgress={scrollProgress}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
      />

      {mode === "presentation" ? (
        <main className="pt-20 xl:pt-24 pb-16 min-h-screen flex flex-col justify-center">
          {/* Compact Slide Progress Strip */}
          <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-8 pt-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-600 border-b border-slate-200 pb-2">
              <div className="flex items-center gap-2">
                <span className="text-sky-700 font-semibold">
                  SLIDE {NAV_SECTIONS[activeSectionIndex].num} / 12
                </span>
                <span className="hidden sm:inline">
                  · {NAV_SECTIONS[activeSectionIndex].subtitle}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                {NAV_SECTIONS.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Go to slide ${s.num}`}
                    onClick={() => selectSection(idx)}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeSectionIndex
                        ? "w-6 bg-sky-600"
                        : "w-1.5 bg-slate-300 hover:bg-slate-400"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeSectionIndex}
              custom={direction}
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, x: direction > 0 ? 48 : -48 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                reducedMotion
                  ? undefined
                  : { opacity: 0, x: direction > 0 ? -48 : 48 }
              }
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="flex-1 flex items-center"
            >
              {renderSlide(activeSectionIndex)}
            </motion.div>
          </AnimatePresence>
        </main>
      ) : (
        <main className="pt-24 pb-20 space-y-12">
          {NAV_SECTIONS.map((sec, idx) => (
            <div
              key={sec.id}
              id={sec.id}
              className="scroll-mt-24 border-b border-lab-muted/10 pb-10 last:border-b-0"
            >
              {renderSlide(idx)}
            </div>
          ))}
        </main>
      )}
    </div>
  );
}
