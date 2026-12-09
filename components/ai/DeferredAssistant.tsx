"use client";

import Link from "next/link";
import { useRef, useState, type ComponentType } from "react";
import { Loader2, Sparkles } from "lucide-react";

type Assistant = ComponentType<{ initialOpen: boolean }>;

/** Keep the closed launcher immediate; fetch the conversation/motion code on intent. */
export function DeferredAssistant() {
  const pending = useRef<Promise<Assistant> | null>(null);
  const [Content, setContent] = useState<Assistant | null>(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const load = () => {
    pending.current ??= import("./AssistantContent").then(module => module.default).catch(error => {
      pending.current = null;
      throw error;
    });
    return pending.current;
  };
  const prepare = () => { void load().catch(() => {}); };
  const open = async () => {
    if (loading) return;
    setLoading(true);
    setFailed(false);
    try { const assistant = await load(); setContent(() => assistant); }
    catch { setFailed(true); setLoading(false); }
  };
  if (Content) return <Content initialOpen />;
  return <div className="editorial-assistant pointer-events-none fixed inset-x-3 bottom-24 z-[60] flex flex-col items-end lg:bottom-6 lg:left-auto lg:right-4" data-assistant-loading="on-intent">
    {failed && <p className="assistant-load-feedback pointer-events-auto" role="status">The assistant couldn’t open. <button type="button" onClick={() => window.location.reload()} className="site-text-link">Refresh this page</button> or <Link href="/contact/" prefetch={false}>contact Anas</Link>.</p>}
    <div className="pointer-events-auto flex flex-col items-end gap-2"><button type="button" aria-label="Open project assistant" aria-busy={loading} aria-expanded={false} disabled={loading || failed} onPointerEnter={prepare} onFocus={prepare} onClick={open} className="editorial-assistant-toggle group relative grid h-12 w-12 place-items-center rounded-full border border-cyan/30 bg-ink/88 text-cyan shadow-[0_16px_44px_rgba(38,217,255,0.18)] backdrop-blur-xl transition hover:-translate-y-0.5 hover:scale-105 hover:bg-cyan/12 light:border-blue-500/25 light:bg-white/92 sm:h-14 sm:w-14">
      {loading ? <Loader2 size={19} className="animate-spin" /> : <Sparkles size={19} />}
    </button></div>
  </div>;
}
