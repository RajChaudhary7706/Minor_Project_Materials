"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { registerGsap, useReducedMotion } from "../motion";

export function Close() {
  const reduced = useReducedMotion();
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const scope = root.current;
    if (!scope || reduced) return;
    registerGsap();

    const context = gsap.context(() => {
      gsap.from("[data-close-reveal]", {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "expo.out",
        scrollTrigger: {
          trigger: scope,
          start: "top 85%",
          once: true,
        },
      });
    }, scope);

    return () => context.revert();
  }, [reduced]);

  return (
    <section
      id="close"
      ref={root}
      className="relative flex h-[100svh] flex-col overflow-hidden bg-[var(--paper)]"
    >
      {/* Title band */}
      <div className="relative flex min-h-0 flex-1 flex-col justify-center bg-[var(--chamber-2)] px-5 py-[4vh] text-center text-[var(--paper)] sm:px-8">
        <div>
          <h2
            className="mx-auto max-w-[42ch] font-sans text-[clamp(2rem,min(5vw,6.4vh),4rem)] font-bold leading-[1.12] tracking-[-0.01em]"
            data-close-reveal
          >
            Thank You
          </h2>
        </div>
      </div>

      {/* Institute band */}
      <div className="bg-[var(--paper)] px-5 py-[2.5vh] text-[var(--ink)] sm:px-8">
        <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center gap-x-6 gap-y-4">
          <div className="flex min-w-0 items-center gap-4 sm:gap-5" data-close-reveal>
            <div className="shrink-0">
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
            onClick={() => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })}
            className="btn ml-auto w-full sm:w-auto"
            data-close-reveal
          >
            Return to start
            <span aria-hidden>↑</span>
          </button>
        </div>
      </div>
    </section>
  );
}
