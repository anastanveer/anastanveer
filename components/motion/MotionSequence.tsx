"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useEntrance } from "./useEntrance";

export function MotionSequence({ children, className, step = 65 }: { children: ReactNode; className?: string; step?: number }) {
  const ref = useEntrance<HTMLDivElement>();
  return <div ref={ref} className={cn("ui-motion-sequence", className)} style={{ "--motion-step": `${Math.max(0, Math.min(step, 90))}ms` } as CSSProperties}>{children}</div>;
}
