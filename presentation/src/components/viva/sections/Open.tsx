"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { registerGsap, useReducedMotion } from "../motion";

const TEAM = ["Prithviraj Singh Chauhan", "Madhv Joshi", "Raj Chaudhary"];

export function Open({ onBegin }: { onBegin: () => void }) {
  const reduced = useReducedMotion();
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reduced || !root.current) return;
    registerGsap();
    const context = gsap.context(() => {
      gsap.from("[data-entry-line]", {
        yPercent: 110,
        duration: 1,
        stagger: 0.09,
        ease: "expo.out",
      });
      gsap.from("[data-entry-panel]", {
        opacity: 0,
        y: 16,
        duration: 0.8,
        stagger: 0.07,
        ease: "expo.out",
        delay: 0.25,
      });

      // Exit transition: as the entry leaves, its layers separate. The title
      // is foreground and exits fast; the bands lag behind it, so the page
      // hands over to the presentation in layers instead of hard-scrolling.
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        })
        .to('[data-exit="slow"]', { y: -36 }, 0)
        .to('[data-exit="mid"]', { y: -80, opacity: 0.35 }, 0)
        .to('[data-exit="fast"]', { y: -150, opacity: 0 }, 0);
      gsap.from("[data-entry-mark]", {
        scale: 0.85,
        opacity: 0,
        duration: 0.9,
        ease: "expo.out",
        delay: 0.35,
      });
    }, root);
    return () => context.revert();
  }, [reduced]);

  return (
    <section
      id="open"
      ref={root}
      className="relative flex h-[100svh] flex-col overflow-hidden bg-[var(--paper)]"
    >
      {/* Title band */}
      <div className="relative flex min-h-0 flex-1 flex-col justify-center bg-[var(--chamber-2)] px-5 py-[4vh] text-center text-[var(--paper)] sm:px-8">
        <div data-exit="fast">
          <h1 className="mx-auto max-w-[42ch] font-sans text-[clamp(1.5rem,min(4.2vw,5.4vh),3.2rem)] font-bold leading-[1.12] tracking-[-0.01em]">
          <span className="block overflow-hidden">
            <span className="block" data-entry-line>
              Multi-Speaker Conversation Intelligence:
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="block" data-entry-line>
              From Meeting Audio to Searchable Insights
            </span>
          </span>
        </h1>
        <p
          className="mx-auto mt-4 max-w-[96ch] text-[clamp(0.78rem,1.15vw,0.95rem)] leading-relaxed text-[var(--amber-soft)]"
          data-entry-panel
        >
          Integrated DSP Diarization, 6-Stage AI Extraction &amp; Evidence-Linked RAG
          <span className="mx-2 text-white/50" aria-hidden>
            |
          </span>
          Branch: integrate/unified-pipeline
        </p>
        </div>
      </div>

      {/* Members band */}
      <div data-exit="slow" className="relative z-10 bg-[var(--band-member)] px-5 py-[2vh] text-[var(--ink)] sm:px-8">
        <div className="mx-auto grid w-full max-w-[1280px] gap-4 sm:grid-cols-2 sm:gap-8">
          <div className="flex gap-4" data-entry-panel>
            <p className="shrink-0 text-[14px] font-semibold leading-snug sm:text-[15px]">
              Group Member(s):
            </p>
            <div className="space-y-0.5">
              {TEAM.map((name) => (
                <p key={name} className="text-[14px] leading-snug sm:text-[15px]">
                  {name}
                </p>
              ))}
            </div>
          </div>
          <div className="space-y-2 sm:justify-self-end sm:text-left" data-entry-panel>
            <p className="text-[14px] leading-snug sm:text-[15px]">
              <span className="font-semibold">Supervisor:</span> Dr. Anurag Singh (ECE)
            </p>
            <p className="text-[14px] leading-snug sm:text-[15px]">
              <span className="font-semibold">Date:</span>{" "}
              <span className="font-mono">14/12/26</span>
            </p>
          </div>
        </div>
      </div>

      {/* Institute band */}
      <div data-exit="mid" className="bg-[var(--paper)] px-5 py-[2.5vh] text-[var(--ink)] sm:px-8">
        <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center gap-x-6 gap-y-4">
          <div className="flex min-w-0 items-center gap-4 sm:gap-5" data-entry-panel>
            <div data-entry-mark className="shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/college_logo.png"
                alt="Institute emblem, Dr. Shyama Prasad Mukherjee International Institute of Information Technology, Naya Raipur"
                width={120}
                height={120}
                className="aspect-square h-[clamp(56px,12vh,112px)] w-[clamp(56px,12vh,112px)] object-contain"
              />
            </div>
            <p className="max-w-[30ch] text-[clamp(0.95rem,min(2.1vw,3vh),1.7rem)] font-bold leading-[1.18] text-[var(--chamber-2)]">
              Dr. Shyama Prasad Mukherjee International Institute of Information Technology,
              Naya Raipur
            </p>
          </div>
          <button
            type="button"
            onClick={onBegin}
            className="btn ml-auto w-full sm:w-auto"
            data-entry-panel
          >
            Begin the walkthrough
            <span aria-hidden>→</span>
          </button>
        </div>
      </div>

      {/* Footer strip */}
      <div data-exit="slow" className="relative z-10 mt-auto bg-[var(--chamber-2)] px-5 py-2.5 text-center text-[var(--paper)] sm:px-8">
        <p className="text-[11px] tracking-wide sm:text-[12px]">
          International Institute of Information Technology, Naya Raipur
        </p>
      </div>
    </section>
  );
}
