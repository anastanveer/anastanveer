import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectGuides } from "@/data/project-guides";
import { DashboardBriefBuilder } from "@/components/seo/DashboardBriefBuilder";

export function ProjectGuide({ slug }: { slug: string }) {
  const guide = projectGuides[slug];
  if (!guide) return null;

  return (
    <section id="project-brief-guide" aria-labelledby="project-brief-title" className="my-8 rounded-2xl border border-cyan/20 bg-cyan/[0.03] p-5 light:border-blue-200 light:bg-blue-50/40 md:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan light:text-blue-700">Project planning guide</p>
      <h2 id="project-brief-title" className="mt-3 font-display text-2xl font-semibold text-white light:text-slate-950">{guide.title}</h2>
      <p className="mt-4 text-base leading-8 text-silver/80 light:text-slate-700">{guide.introduction}</p>
      <ol className="mt-6 grid gap-4 md:grid-cols-2">
        {guide.checks.map((check, index) => (
          <li key={check.title} className="rounded-xl border border-white/10 bg-white/[0.025] p-5 light:border-slate-200 light:bg-white">
            <p className="text-xs font-semibold text-cyan light:text-blue-700">{String(index + 1).padStart(2, "0")}</p>
            <h3 className="mt-2 font-display text-lg font-semibold text-white light:text-slate-950">{check.title}</h3>
            <p className="mt-3 text-sm leading-7 text-silver/80 light:text-slate-700">{check.detail}</p>
          </li>
        ))}
      </ol>
      <aside aria-label={guide.example.label} className="mt-5 border-l-2 border-cyan/60 pl-4 light:border-blue-500">
        <h3 className="text-sm font-semibold text-white light:text-slate-950">{guide.example.label}</h3>
        <p className="mt-2 text-sm leading-7 text-silver/80 light:text-slate-700">{guide.example.text}</p>
      </aside>
      <details className="mt-6 rounded-xl border border-white/10 bg-white/[0.025] p-4 light:border-slate-200 light:bg-white">
        <summary className="cursor-pointer text-sm font-semibold text-white light:text-slate-950">A project brief you can use</summary>
        <pre className="mt-4 whitespace-pre-wrap break-words font-sans text-sm leading-8 text-silver/80 light:text-slate-700">{guide.brief.join("\n")}</pre>
        <p className="mt-3 text-xs leading-6 text-silver/70 light:text-slate-600">Start with public URLs and anonymised examples. Private access can be arranged after the initial discussion.</p>
      </details>
      {slug === "dashboard-development-dubai" && <>
        <div id="dashboard-acceptance-example" className="mt-6 rounded-xl border border-white/10 p-4 light:border-slate-200 md:p-6">
          <h3 className="font-display text-xl font-semibold text-white light:text-slate-950">Worked example: reconcile a dashboard before launch</h3>
          <p className="mt-3 text-sm leading-7 text-silver/80 light:text-slate-700">For this fictional sample, count unique completed orders for Account A in December 2026, using Asia/Dubai time. Sum their order values in AED. This is an acceptance exercise, not revenue reporting or a client result.</p>
          <div role="region" aria-label="Fictional dashboard acceptance records" tabIndex={0} className="mt-4 overflow-x-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan light:focus-visible:outline-blue-700">
            <table className="w-full text-left text-sm leading-6 text-silver/80 light:text-slate-700">
              <caption className="sr-only">Six imported rows reconcile to one completed order worth AED 120.</caption>
              <thead><tr className="border-b border-white/20 light:border-slate-300"><th scope="col" className="p-3">Source record</th><th scope="col" className="p-3">Order value</th><th scope="col" className="p-3">Decision</th></tr></thead>
              <tbody>
                {[
                  ["A / ORD-101", "AED 120", "Include: completed on 10 December"],
                  ["A / ORD-101 (retry)", "AED 120", "Exclude: repeated source identity"],
                  ["A / ORD-102", "AED 80", "Exclude: cancelled"],
                  ["A / ORD-103", "AED 45", "Exclude: pending"],
                  ["B / ORD-201", "AED 200", "Exclude: another account"],
                  ["A / ORD-104", "AED 70", "Exclude: 1 January in Dubai, although 31 December in UTC"]
                ].map(([record, value, decision]) => <tr key={record} className="border-b border-white/10 align-top light:border-slate-200"><th scope="row" className="p-3 font-medium">{record}</th><td className="p-3">{value}</td><td className="p-3">{decision}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-7 text-silver/80 light:text-slate-700"><strong>Expected result: 1 completed order, AED 120.</strong> Match the chart, drill-down and export against the same source identities, account and reporting period. If the business needs payments or net revenue, agree separate rules for payment dates, refunds and taxes.</p>
          <p className="mt-3 text-sm leading-7 text-silver/80 light:text-slate-700"><a href="/resources/dashboard-acceptance-sample.csv" download className="font-semibold text-cyan underline underline-offset-4 light:text-blue-700">Download the fictional acceptance sample (CSV)</a>. No email required. Replace it with an approved anonymised sample when scoping your own project.</p>
        </div>
        <DashboardBriefBuilder />
      </>}
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Link className="site-button" href="/contact/#project-enquiry">Discuss your project <ArrowUpRight size={16} aria-hidden="true" /></Link>
        <Link className="text-sm font-semibold text-cyan underline underline-offset-4 light:text-blue-700" href={guide.proof.href}>{guide.proof.label}</Link>
      </div>
      {guide.reference && <p className="mt-5 text-xs leading-6 text-silver/70 light:text-slate-600">Further reading: <a className="underline underline-offset-4" href={guide.reference.href}>{guide.reference.label}</a>.</p>}
    </section>
  );
}
