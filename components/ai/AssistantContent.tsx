"use client";

import { FloatingAssistant } from "./FloatingAssistant";
import { MotionPreferences } from "@/components/motion/MotionPreferences";

export default function AssistantContent({ initialOpen }: { initialOpen: boolean }) {
  return <MotionPreferences><FloatingAssistant initialOpen={initialOpen} /></MotionPreferences>;
}
