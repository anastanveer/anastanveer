"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useEntrance } from "@/components/motion/useEntrance";

/** Visible in exported HTML. Entrance motion never gates the content. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useEntrance<HTMLDivElement>();
  return <div ref={ref} className={cn("ui-motion-reveal", className)} style={{ "--motion-delay": `${Math.max(0, Math.min(delay, 0.4))}s` } as CSSProperties}>{children}</div>;
}
