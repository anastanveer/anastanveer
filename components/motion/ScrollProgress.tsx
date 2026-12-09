import { cn } from "@/lib/utils";

/** Native scroll timeline, with no JavaScript scroll loop. */
export function ScrollProgress({ className }: { className?: string }) {
  return <div className={cn("ui-motion-scroll-progress", className)} aria-hidden="true" />;
}
