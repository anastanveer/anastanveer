"use client";

import { useEffect } from "react";
import { warmContactRecaptcha } from "@/lib/recaptcha";

export function RecaptchaBootstrap() {
  useEffect(() => { warmContactRecaptcha(); }, []);
  return null;
}
