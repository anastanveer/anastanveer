"use client";

import { useEffect, useState } from "react";
import { reconcileDashboard, type DashboardReportOptions } from "@/lib/dashboard-demo";

const defaults: DashboardReportOptions = { account: "A", month: "2026-12", timeZone: "Asia/Dubai" };
const control = "mt-2 min-h-11 w-full rounded-lg border border-white/20 bg-night px-3 py-2 text-sm text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan disabled:opacity-70 light:border-slate-300 light:bg-white light:text-slate-950 light:focus-visible:outline-blue-700";

export function DashboardReconciliationDemo() {
  const [options, setOptions] = useState(defaults);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const report = reconcileDashboard(options);

  return (
    <div id="dashboard-acceptance-example" className="mt-6 rounded-xl border border-cyan/25 bg-white/[0.02] p-4 light:border-blue-200 light:bg-white md:p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan light:text-blue-700">Interactive implementation example</p>
      <h3 className="mt-2 font-display text-xl font-semibold text-white light:text-slate-950">Worked example: reconcile a dashboard before launch</h3>
      <p id="dashboard-demo-context" className="mt-3 text-sm leading-7 text-silver/80 light:text-slate-700">Six fictional import rows, one auditable result. Change the account, reporting month or time zone to see why the same records can produce different totals. This is a working acceptance exercise, not a client result, payment report or net-revenue calculation.</p>
      <fieldset aria-describedby="dashboard-demo-context" disabled={!ready} className="mt-5">
        <legend className="text-sm font-semibold text-white light:text-slate-950">Choose the reporting rules</legend>
        <div className="mt-3 grid gap-4 sm:grid-cols-3">
          <label className="text-sm text-silver/90 light:text-slate-800">Account
            <select aria-label="Demo account" className={control} value={options.account} onChange={(event) => setOptions({ ...options, account: event.target.value as DashboardReportOptions["account"] })}>
              <option value="A">Account A</option><option value="B">Account B</option>
            </select>
          </label>
          <label className="text-sm text-silver/90 light:text-slate-800">Reporting month
            <select aria-label="Demo reporting month" className={control} value={options.month} onChange={(event) => setOptions({ ...options, month: event.target.value as DashboardReportOptions["month"] })}>
              <option value="2026-12">December 2026</option><option value="2027-01">January 2027</option>
            </select>
          </label>
          <label className="text-sm text-silver/90 light:text-slate-800">Reporting time zone
            <select aria-label="Demo reporting time zone" className={control} value={options.timeZone} onChange={(event) => setOptions({ ...options, timeZone: event.target.value as DashboardReportOptions["timeZone"] })}>
              <option value="Asia/Dubai">Asia/Dubai (UTC+4)</option><option value="UTC">UTC</option>
            </select>
          </label>
        </div>
      </fieldset>
      <noscript><p className="mt-3 text-sm text-silver/80 light:text-slate-700">The default December / Account A / Dubai example is shown below. Interactive filters require JavaScript; the source CSV and project links work without it.</p></noscript>
      <dl className="mt-5 grid grid-cols-3 gap-2 sm:gap-4">
        <div className="rounded-xl border border-cyan/20 bg-cyan/[0.04] p-3 light:border-blue-200 light:bg-blue-50">
          <dt className="text-xs leading-5 text-silver/80 light:text-slate-700">Completed orders</dt><dd data-demo-count className="mt-1 font-display text-2xl font-semibold text-white light:text-slate-950">{report.count}</dd>
        </div>
        <div className="rounded-xl border border-white/10 p-3 light:border-slate-200">
          <dt className="text-xs leading-5 text-silver/80 light:text-slate-700">Order value (AED)</dt><dd data-demo-value className="mt-1 font-display text-2xl font-semibold text-white light:text-slate-950">{report.value}</dd>
        </div>
        <div className="rounded-xl border border-white/10 p-3 light:border-slate-200">
          <dt className="text-xs leading-5 text-silver/80 light:text-slate-700">Excluded rows</dt><dd className="mt-1 font-display text-2xl font-semibold text-white light:text-slate-950">{report.excluded}</dd>
        </div>
      </dl>
      <p role="status" aria-live="polite" aria-atomic="true" className="mt-3 text-sm leading-7 text-silver/80 light:text-slate-700">Result: {report.count} completed {report.count === 1 ? "order" : "orders"}, AED {report.value}. {options.account === "A" && options.month === "2026-12" && options.timeZone === "Asia/Dubai" ? "Expected default result: 1 completed order, AED 120." : "The source rows are unchanged; only the reporting rules changed."}</p>
      <div role="region" aria-label="Fictional dashboard acceptance records" tabIndex={0} className="mt-4 overflow-x-auto rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan light:focus-visible:outline-blue-700">
        <table className="w-full min-w-[520px] text-left text-sm leading-6 text-silver/80 light:text-slate-700">
          <caption className="sr-only">Six fictional source rows and the reason each is included or excluded under the selected rules.</caption>
          <thead><tr className="border-b border-white/20 light:border-slate-300"><th scope="col" className="p-3">Source record</th><th scope="col" className="p-3">Order value</th><th scope="col" className="p-3">Decision</th></tr></thead>
          <tbody>{report.decisions.map((record) => <tr key={record.row} data-included={record.included} className="border-b border-white/10 align-top light:border-slate-200">
            <th scope="row" className="p-3 font-medium">{record.account} / {record.order}{record.row === 2 ? " (retry)" : ""}{record.row === 6 && <span className="mt-1 block text-xs font-normal">31 Dec 20:10 UTC = 1 Jan 00:10 Dubai</span>}</th>
            <td className="p-3 whitespace-nowrap">AED {record.value}</td>
            <td className="p-3"><span className={record.included ? "font-semibold text-cyan light:text-blue-700" : "font-semibold text-silver/90 light:text-slate-800"}>{record.included ? "Include" : "Exclude"}</span><span className="block">{record.reason}</span></td>
          </tr>)}</tbody>
        </table>
      </div>
      <p className="mt-4 text-sm leading-7 text-silver/80 light:text-slate-700">A retry must not become another order. A UTC timestamp on 31 December can belong to 1 January in Dubai. A different account must not leak into a customer’s report. These filters illustrate reporting rules; real account access must also be enforced by the application’s backend.</p>
      <p className="mt-3 text-sm leading-7 text-silver/80 light:text-slate-700">Match the chart, drill-down and export against the same source identities and reporting period. If the business needs payments or net revenue, agree separate rules for refunds, taxes and payment dates. All demo data stays in this page; there is no account connection or form submission.</p>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <a href="/resources/dashboard-acceptance-sample.csv" download className="text-sm font-semibold text-cyan underline underline-offset-4 light:text-blue-700">Download the fictional acceptance sample (CSV)</a>
        <button type="button" disabled={!ready} onClick={() => setOptions(defaults)} className="min-h-11 rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan disabled:opacity-60 light:border-slate-300 light:text-slate-950 light:focus-visible:outline-blue-700">Reset example</button>
      </div>
      <p className="mt-3 text-xs leading-6 text-silver/70 light:text-slate-600">No email required. Use the brief below to describe your own reporting problem with anonymised examples.</p>
    </div>
  );
}
