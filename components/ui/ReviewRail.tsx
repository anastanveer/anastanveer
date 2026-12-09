"use client";

import { useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

/** A native, user-controlled rail. No autoplay or hidden review content. */
export function ReviewRail({ children, count }: { children: ReactNode; count: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  const [atEnd, setAtEnd] = useState(false);
  const move = (direction: number) => {
    const rail = ref.current;
    if (!rail) return;
    const item = rail.firstElementChild as HTMLElement | null;
    const step = item ? item.getBoundingClientRect().width + 32 : rail.clientWidth;
    rail.scrollBy({ left: direction * step, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return <div className="review-slider"><div ref={ref} className="review-rail" role="region" aria-label="Selected client reviews" tabIndex={0}
    onScroll={event => {
      const rail = event.currentTarget, first = rail.firstElementChild as HTMLElement | null;
      setPosition(first ? Math.round(rail.scrollLeft / (first.getBoundingClientRect().width + 32)) : 0);
      setAtEnd(rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 3);
    }}>{children}</div><div className="review-rail-controls"><p aria-live="polite">{String(position + 1).padStart(2,"0")} <span>/ {String(count).padStart(2,"0")} selected reviews</span></p><div><button type="button" aria-label="Previous client review" onClick={() => move(-1)} disabled={position === 0}><ArrowLeft size={19} /></button><button type="button" aria-label="Next client review" onClick={() => move(1)} disabled={atEnd}><ArrowRight size={19} /></button></div></div></div>;
}
