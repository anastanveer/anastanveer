"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motionPreferenceEvent } from "./MotionControl";

/** CSS owns the idle movement; JavaScript only observes visibility and pointer intent. */
export function ArtPresence({ children, variant = "sculpture" }: { children: ReactNode; variant?: "sculpture" | "architecture" | "flight" }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = matchMedia("(hover: hover) and (pointer: fine)");
    let visible = false, frame = 0;
    const reset = () => { cancelAnimationFrame(frame); frame = 0; node.style.setProperty("--art-rotate-x", "0deg"); node.style.setProperty("--art-rotate-y", "0deg"); };
    const sync = () => {
      const active = visible && !document.hidden && !reduced.matches && document.documentElement.dataset.motion === "running";
      node.dataset.artActive = String(active);
      if (!active) { cancelAnimationFrame(frame); frame = 0; reset(); }
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: .12 });
    const move = (event: PointerEvent) => {
      if (!pointer.matches || event.pointerType !== "mouse" || node.dataset.artActive !== "true") return;
      const r = node.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, (event.clientX - r.left) / r.width * 2 - 1));
      const y = Math.max(-1, Math.min(1, (event.clientY - r.top) / r.height * 2 - 1));
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => { node.style.setProperty("--art-rotate-x", `${(-y * 3).toFixed(2)}deg`); node.style.setProperty("--art-rotate-y", `${(x * 4).toFixed(2)}deg`); frame = 0; });
    };
    observer.observe(node);
    reduced.addEventListener("change", sync);
    window.addEventListener(motionPreferenceEvent, sync);
    document.addEventListener("visibilitychange", sync);
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", reset);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); reduced.removeEventListener("change", sync); window.removeEventListener(motionPreferenceEvent, sync); document.removeEventListener("visibilitychange", sync); node.removeEventListener("pointermove", move); node.removeEventListener("pointerleave", reset); };
  }, []);
  return <div ref={ref} className={`art-presence art-presence--${variant}`} data-art-active="false"><div className="art-presence__float"><div className="art-presence__tilt">{children}</div></div></div>;
}
