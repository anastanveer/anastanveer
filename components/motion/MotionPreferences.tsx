"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";

/** Also makes the existing assistant's transform transitions respect the OS preference. */
export function MotionPreferences({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
