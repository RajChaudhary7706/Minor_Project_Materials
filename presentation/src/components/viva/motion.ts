"use client";

import { RefObject, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function registerGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (event: MediaQueryListEvent) => setReduced(event.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return reduced;
}

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(query);
    setMatches(mq.matches);
    const handler = (event: MediaQueryListEvent) => setMatches(event.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [query]);

  return matches;
}

/**
 * Reveal [data-reveal] descendants in reading order, once, when they enter.
 * Everything is visible by default; motion is added only when allowed.
 */
export function useStationReveal(
  ref: RefObject<HTMLElement | null>,
  reduced: boolean
) {
  useEffect(() => {
    const scope = ref.current;
    if (!scope || reduced) return;
    registerGsap();

    const context = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      items.forEach((item, index) => {
        const delay = Number(item.dataset.revealDelay ?? 0);
        gsap.from(item, {
          y: 26,
          opacity: 0,
          duration: 0.9,
          delay: delay + (index % 4) * 0.04,
          ease: "expo.out",
          scrollTrigger: {
            trigger: item,
            start: "top 88%",
            once: true,
          },
        });
      });
    }, scope);

    return () => context.revert();
  }, [ref, reduced]);
}
