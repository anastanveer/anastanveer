"use client";
import { useEffect } from "react";
import { installConversionTracking } from "@/lib/analytics";

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(installConversionTracking, []);
  return children;
}
