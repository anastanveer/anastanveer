import type { ReactNode } from "react";

// Content stays visible before hydration and with reduced motion/blocked JS.
// The delay prop remains accepted so existing page compositions stay compatible.
export function Reveal({ children, className }: { children: ReactNode; className?: string; delay?: number }) {
  return <div className={className}>{children}</div>;
}
