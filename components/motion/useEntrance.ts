"use client";

import { useEffect, useRef } from "react";

let entranceObserver: IntersectionObserver | undefined;

/** One observer for the page; content starts visible and never depends on it. */
export function useEntrance<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || node.dataset.uiEntered === "true") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    entranceObserver ??= new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        (entry.target as HTMLElement).dataset.uiEntered = "true";
        entranceObserver?.unobserve(entry.target);
      }
    }, { threshold: 0.06, rootMargin: "0px 0px -6% 0px" });

    entranceObserver.observe(node);
    return () => entranceObserver?.unobserve(node);
  }, []);

  return ref;
}
