"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { BadgeCheck, Compass, Gauge, Layers3, LifeBuoy, Rocket, ShieldCheck } from "lucide-react";

const points = [[66, 76], [218, 76], [370, 76], [370, 224], [218, 224], [66, 224], [218, 372]] as const;
const routes = ["M66 76H218", "M218 76H370", "M370 76V224", "M370 224H218", "M218 224H66", "M66 224V338Q66 372 100 372H218"];
const icons = [Compass, Layers3, ShieldCheck, BadgeCheck, Gauge, Rocket, LifeBuoy];

/** Scroll observation changes route state without taking control of scrolling. */
export function ProcessJourneyFrame({ id, labels, children }: { id: string; labels: string[]; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const gridId = `process-grid-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    const root = ref.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const steps = Array.from(root.querySelectorAll<HTMLElement>("[data-process-step]"));
    let observer: IntersectionObserver;
    const observe = () => {
      observer?.disconnect();
      const intersecting = new Set<HTMLElement>();
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) intersecting.add(entry.target as HTMLElement);
          else intersecting.delete(entry.target as HTMLElement);
        }
        let nearest: HTMLElement | undefined;
        let distance = Infinity;
        const readingLine = window.innerHeight * .4;
        for (const step of intersecting) {
          const bounds = step.getBoundingClientRect();
          const delta = Math.abs(bounds.top + bounds.height / 2 - readingLine);
          if (delta < distance) { distance = delta; nearest = step; }
        }
        if (nearest) setActive(Number(nearest.dataset.processStep));
      // Pixel margins are intentional: IO percentage margins use root width.
      }, { rootMargin: `-${Math.round(window.innerHeight * .28)}px 0px -${Math.round(window.innerHeight * .48)}px 0px`, threshold: [0, .2, .5, .8, 1] });
      steps.forEach(step => observer.observe(step));
    };
    observe();
    window.addEventListener("resize", observe, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener("resize", observe); };
  }, []);

  return <div ref={ref} className="process-journey-layout" data-active-step={active + 1}>
    <div className="process-journey-map">
      <div className="process-journey-map-top"><span>One connected process</span><span aria-hidden="true">{String(active + 1).padStart(2, "0")} / 07</span></div>
      <nav aria-label="Navigate project delivery steps" className="process-journey-diagram">
        <svg viewBox="0 0 436 426" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs><pattern id={gridId} width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" stroke="currentColor" strokeWidth=".5" /></pattern></defs>
          <rect width="436" height="426" fill={`url(#${gridId})`} className="process-journey-grid" aria-hidden="true" />
          <g aria-hidden="true" className="process-journey-route">
            {routes.map((route, index) => <g key={route}><path d={route} className="process-journey-route-base" /><path d={route} pathLength="1" className="process-journey-route-fill" data-complete={active > index ? "true" : "false"} /></g>)}
            <path d="m140 72 5 4-5 4m152-8 5 4-5 4m69 68 4 5 4-5m-75 76-5 4 5 4m-152-8-5 4 5 4m13 144 5 4-5 4" className="process-journey-directions" />
          </g>
          {points.map(([x, y], index) => {
            const Icon = icons[index];
            return <a key={labels[index]} href={`#${id}-step-${index + 1}`} aria-label={`Step ${index + 1}: ${labels[index]}`} aria-current={active === index ? "step" : undefined} data-state={active === index ? "active" : active > index ? "complete" : "upcoming"} onClick={() => setActive(index)} className="process-journey-node">
              <circle cx={x} cy={y} r="36" fill="transparent" pointerEvents="all" aria-hidden="true" />
              <circle cx={x} cy={y} r="31" className="process-journey-node-halo" />
              <rect x={x - 25} y={y - 25} width="50" height="50" rx="13" className="process-journey-node-surface" />
              <Icon x={x - 10} y={y - 10} width={20} height={20} strokeWidth={1.6} aria-hidden="true" />
              <text x={x} y={y + 46} textAnchor="middle" className="process-journey-node-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</text>
            </a>;
          })}
          <g className="process-journey-terminal" aria-hidden="true"><path d="M250 372H342" strokeDasharray="3 6" /><circle cx="352" cy="372" r="4" /><text x="274" y="394">CONTINUE</text></g>
        </svg>
      </nav>
      <nav className="process-journey-mobile" aria-label="Navigate project delivery steps on mobile">{labels.map((label,index) => <a key={label} href={`#${id}-step-${index + 1}`} aria-label={`Step ${String(index + 1).padStart(2, "0")}: ${label}`} aria-current={active === index ? "step" : undefined} data-state={active === index ? "active" : active > index ? "complete" : "upcoming"} onClick={() => setActive(index)}>{String(index + 1).padStart(2,"0")}</a>)}</nav>
      <div className="process-journey-map-bottom"><span>Brief → Build → Beyond</span><span>Choose a node to explore ↗</span></div>
    </div>
    {children}
  </div>;
}
