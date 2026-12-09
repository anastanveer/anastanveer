"use client";

import { cn } from "@/lib/utils";
import { useEntrance } from "./useEntrance";

const paths = {
  portrait: "M359 1H74V66H1V459H286V394H359V1Z",
  wide: "M799 1H108V47H1V439H691V392H799V1Z"
};

/** Original technical drawing gesture. Decorative only; no canvas or WebGL. */
export function SignatureFrame({ className, variant = "portrait" }: { className?: string; variant?: "portrait" | "wide" }) {
  const ref = useEntrance<HTMLDivElement>();
  const viewBox = variant === "portrait" ? "0 0 360 460" : "0 0 800 440";

  return (
    <div ref={ref} className={cn("ui-motion-signature", `ui-motion-signature--${variant}`, className)} aria-hidden="true">
      <svg viewBox={viewBox} fill="none" preserveAspectRatio="none" focusable="false">
        <path className="ui-motion-signature__outline" d={paths[variant]} pathLength="1" />
        <path className="ui-motion-signature__trace" d={paths[variant]} pathLength="1" />
        <path className="ui-motion-signature__scroll" d={paths[variant]} pathLength="1" />
        <circle className="ui-motion-signature__dot" cx="0" cy="0" r={variant === "portrait" ? 3 : 4} />
      </svg>
      <span className="ui-motion-signature__cross">+</span>
    </div>
  );
}
