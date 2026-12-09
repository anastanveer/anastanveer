"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

export const motionPreferenceEvent = "portfolio-motion-preference";

export function MotionControl({ compact = false }: { compact?: boolean }) {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      const root = document.documentElement;
      let preference = root.dataset.motionPaused === "true";
      if (root.dataset.motionPaused === undefined) {
        try { preference = localStorage.getItem("portfolio-motion") === "paused"; } catch {}
      }
      root.dataset.motionPaused = String(preference);
      setPaused(preference);
      setReduced(media.matches);
      document.documentElement.dataset.motion = media.matches ? "reduced" : preference ? "paused" : "running";
      setReady(true);
    };
    sync();
    media.addEventListener("change", sync);
    window.addEventListener(motionPreferenceEvent, sync);
    window.dispatchEvent(new Event(motionPreferenceEvent));
    return () => { media.removeEventListener("change", sync); window.removeEventListener(motionPreferenceEvent, sync); };
  }, []);

  const label = reduced ? "Motion reduced by device preference" : paused ? "Play decorative motion" : "Pause decorative motion";
  return <button type="button" className={`motion-control${compact ? " motion-control--compact" : ""}`} aria-label={label} title={label} disabled={!ready || reduced} onClick={() => {
    const next = !paused;
    document.documentElement.dataset.motionPaused = String(next);
    document.documentElement.dataset.motion = next ? "paused" : "running";
    try { localStorage.setItem("portfolio-motion", next ? "paused" : "running"); } catch {}
    window.dispatchEvent(new Event(motionPreferenceEvent));
  }}>{paused || reduced ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}{!compact && <span>{reduced ? "Reduced motion" : paused ? "Play motion" : "Pause motion"}</span>}</button>;
}
