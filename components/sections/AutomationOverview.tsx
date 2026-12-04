import Link from "next/link";

export function AutomationOverview() {
  return (
    <section className="section-pad pt-0" aria-labelledby="automation-heading">
      <div className="mx-auto max-w-7xl px-5">
        <div className="rounded-2xl border border-cyan/20 bg-cyan/5 p-6 light:border-blue-200 light:bg-blue-50 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan light:text-blue-700">AI & business automation / Dubai, UAE</p>
          <h2 id="automation-heading" className="mt-3 font-display text-2xl font-semibold text-white light:text-slate-950">Which task is your team repeating every day?</h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-silver/80 light:text-slate-700">Connect enquiries to your CRM, prepare follow-up tasks, organize documents or bring reporting into one dashboard. Start with one workflow and a scoped pilot, with human review where it matters.</p>
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold text-cyan light:text-blue-700">
            <Link href="/ai-automation-dubai/" className="underline underline-offset-4">Explore automation use cases</Link>
            <Link href="/case-studies/erp-operations-workflow-system-dubai/" className="underline underline-offset-4">See existing ERP work</Link>
            <Link href="/contact/" className="underline underline-offset-4">Discuss your workflow</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
