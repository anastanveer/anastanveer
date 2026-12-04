import Link from "next/link";
import { Check, ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

const checks = [
  { title: "What exactly will be delivered?", body: "Agree the pages, workflows, integrations and acceptance criteria in writing before development starts." },
  { title: "What happens if the scope changes?", body: "Review the impact on cost and timing before adding work. Keep decisions visible at each milestone." },
  { title: "Who owns the website and accounts?", body: "Confirm source-code handover, hosting access, third-party licences and account ownership in the proposal." },
  { title: "What support is included after launch?", body: "Define the support period, covered issues and ongoing maintenance so there are no assumptions at handover." }
];

export function ComparisonSection() {
  return (
    <section className="section-pad border-y border-white/10 light:border-slate-200">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeader eyebrow="Before you commit" title="A good project starts with clear answers." description="These are the questions worth asking any developer, including me. We’ll work through them before agreeing the project." />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {checks.map(({title,body}) => <article key={title} className="rounded-xl border border-white/10 bg-white/[0.025] p-6 light:border-slate-200 light:bg-white"><div className="flex items-start gap-3"><Check size={18} className="mt-1 shrink-0 text-cyan light:text-blue-700" /><div><h3 className="font-display text-lg font-semibold text-white light:text-slate-950">{title}</h3><p className="mt-3 text-sm leading-7 text-silver/75 light:text-slate-600">{body}</p></div></div></article>)}
        </div>
        <Link href="/contact/" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-cyan hover:underline light:text-blue-700">Talk through your requirements <ArrowUpRight size={16} /></Link>
      </div>
    </section>
  );
}
