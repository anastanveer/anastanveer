"use client";

import { Fragment, useCallback, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { useEntrance } from "./useEntrance";

type TextRevealProps = {
  text: string;
  className?: string;
  /** Seconds before this phrase starts; use separate phrases inside an H1. */
  delay?: number;
  mode?: "words" | "lines";
  as?: "span" | "div";
};

/** Keeps one copy of the authored text in the natural accessible reading order. */
export function TextReveal({ text, className, delay = 0, mode = "words", as = "span" }: TextRevealProps) {
  const ref = useEntrance<HTMLElement>();
  const attach = useCallback((node: HTMLElement | null) => { ref.current = node; }, [ref]);
  const Tag = as;
  const parts = mode === "lines" ? text.split("\n") : text.split(/\s+/);
  const style = { "--motion-delay": `${Math.max(0, Math.min(delay, 0.6))}s` } as CSSProperties;

  return (
    <Tag ref={attach} className={cn("ui-motion-text", `ui-motion-text--${mode}`, className)} style={style}>
      {parts.map((part, index) => (
        <Fragment key={`${part}-${index}`}>
          <span className="ui-motion-text__unit" style={{ "--motion-index": index } as CSSProperties}>{part}</span>
          {mode === "words" && index < parts.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </Tag>
  );
}
