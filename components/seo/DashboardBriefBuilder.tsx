"use client";

import { useRef, useState } from "react";
import { dashboardBriefFields, emptyDashboardBrief, formatDashboardBrief } from "@/lib/dashboard-brief";
import { trackDashboardBriefExport } from "@/lib/analytics";

export function DashboardBriefBuilder() {
  const [values, setValues] = useState(emptyDashboardBrief);
  const [notice, setNotice] = useState("");
  const preview = useRef<HTMLTextAreaElement>(null);
  const hasContent = dashboardBriefFields.some(({ key }) => values[key].trim());
  const brief = formatDashboardBrief(values);

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief);
      trackDashboardBriefExport("copy");
      setNotice("Brief copied. Review it before pasting it into your project enquiry.");
    } catch {
      preview.current?.focus();
      preview.current?.select();
      setNotice("Automatic copy is unavailable. Your brief is selected below; use your device’s Copy command.");
    }
  }

  function downloadBrief() {
    const url = URL.createObjectURL(new Blob([brief], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "dashboard-project-brief.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    trackDashboardBriefExport("txt");
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNotice("Brief downloaded. Review it before sharing it with a developer.");
  }

  return (
    <div className="mt-6 rounded-xl border border-white/10 p-4 light:border-slate-200 md:p-6">
      <fieldset aria-describedby="dashboard-brief-privacy">
        <legend className="font-display text-xl font-semibold text-white light:text-slate-950">Build your dashboard project brief</legend>
        <p id="dashboard-brief-privacy" className="mt-3 text-sm leading-7 text-silver/80 light:text-slate-700">Answer what you know, then copy or download a brief to review. Your answers stay in this page: they are not saved or sent. Use anonymised descriptions, without passwords, customer data or private links. Reloading the page clears your answers.</p>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {dashboardBriefFields.map(({ key, label, example }) => (
            <div key={key}>
              <label className="block text-sm font-semibold text-white light:text-slate-950" htmlFor={`dashboard-${key}`}>{label}</label>
              <textarea id={`dashboard-${key}`} rows={3} maxLength={1200} value={values[key]} placeholder={example}
                className="mt-2 w-full resize-y rounded-lg border border-white/20 bg-night p-3 text-sm leading-6 text-white placeholder:text-silver/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan light:border-slate-300 light:bg-white light:text-slate-950 light:placeholder:text-slate-500 light:focus-visible:outline-blue-700"
                onChange={(e) => { setValues({ ...values, [key]: e.target.value }); setNotice(""); }} />
            </div>
          ))}
        </div>
      </fieldset>
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" disabled={!hasContent} onClick={copyBrief} className="site-button disabled:cursor-not-allowed disabled:opacity-50">Copy brief</button>
        <button type="button" disabled={!hasContent} onClick={downloadBrief} className="site-button site-button--secondary disabled:cursor-not-allowed disabled:opacity-50">Download .txt</button>
        <button type="button" disabled={!hasContent} onClick={() => { setValues(emptyDashboardBrief()); setNotice("Answers cleared."); }} className="px-3 text-sm text-silver underline underline-offset-4 disabled:opacity-50 light:text-slate-700">Clear answers</button>
      </div>
      <p role="status" aria-live="polite" className="mt-3 min-h-6 text-sm text-silver/80 light:text-slate-700">{notice}</p>
      <label htmlFor="dashboard-brief-preview" className="block text-sm font-semibold text-white light:text-slate-950">Your brief — review or select to copy</label>
      <textarea id="dashboard-brief-preview" ref={preview} readOnly value={brief} rows={8} className="mt-2 w-full resize-y rounded-lg border border-white/20 bg-night p-3 text-sm leading-6 text-white light:border-slate-300 light:bg-white light:text-slate-950" />
      <noscript><p className="mt-3">Enable JavaScript to use the builder, or copy the project brief template above.</p></noscript>
    </div>
  );
}
