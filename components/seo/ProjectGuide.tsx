import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectGuides } from "@/data/project-guides";
import { DashboardReconciliationDemo } from "@/components/seo/DashboardReconciliationDemo";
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
        <DashboardReconciliationDemo />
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
