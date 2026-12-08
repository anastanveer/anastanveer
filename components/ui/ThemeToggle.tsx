"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [light, setLight] = useState<boolean | null>(null);
  useEffect(() => { setLight(document.documentElement.classList.contains("light")); }, []);
  useEffect(() => {
    if (light === null) return;
    document.documentElement.classList.toggle("light", light);
    document.body.classList.toggle("light", light);
    try { localStorage.setItem("theme", light ? "light" : "dark"); } catch { /* Storage can be unavailable. */ }
  }, [light]);

  return <button type="button" className="site-theme-toggle" aria-label="Toggle light mode" aria-pressed={light ?? true} onClick={() => setLight(value => !(value ?? document.documentElement.classList.contains("light")))}>{(light ?? true) ? <Moon size={17} /> : <Sun size={17} />}</button>;
}
