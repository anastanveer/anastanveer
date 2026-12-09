"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { motionPreferenceEvent } from "./MotionControl";

type ParallaxMediaProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  /** Maximum travel in either direction, in pixels. Desktop only. */
  amount?: number;
  zoom?: number;
};

/** An event-batched enhancement, with no idle animation loop or touch work. */
export function ParallaxMedia({ children, className, innerClassName, amount = 18, zoom = 1.025 }: ParallaxMediaProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const media = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let listening = false;
    let observer: IntersectionObserver | undefined;
    const travel = Math.max(0, Math.min(amount, 40));
    const enabled = () => media.matches && document.documentElement.dataset.motion !== "paused";

    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const distance = Math.max(1, (window.innerHeight + rect.height) / 2);
      const progress = Math.max(-1, Math.min(1, (window.innerHeight / 2 - rect.top - rect.height / 2) / distance));
      node.style.setProperty("--motion-parallax-y", `${(-progress * travel).toFixed(2)}px`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const stop = () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      frame = 0;
      listening = false;
    };
    const start = () => {
      if (listening || !enabled()) return;
      listening = true;
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule, { passive: true });
      schedule();
    };
    const configure = () => {
      stop();
      observer?.disconnect();
      node.style.setProperty("--motion-parallax-y", "0px");
      if (!enabled() || !("IntersectionObserver" in window)) return;
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) start();
        else stop();
      }, { rootMargin: "100px 0px" });
      observer.observe(node);
    };

    configure();
    media.addEventListener("change", configure);
    window.addEventListener(motionPreferenceEvent, configure);
    return () => {
      stop();
      observer?.disconnect();
      media.removeEventListener("change", configure);
      window.removeEventListener(motionPreferenceEvent, configure);
    };
  }, [amount]);

  return (
    <div ref={ref} className={cn("ui-motion-parallax", className)} style={{ "--motion-parallax-zoom": Math.max(1, Math.min(zoom, 1.08)) } as CSSProperties}>
      <div className={cn("ui-motion-parallax__inner", innerClassName)}>{children}</div>
    </div>
  );
}
