import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, MapPin } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#090f1a] light:border-slate-200 light:bg-[#f4f7fb]">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-28 md:pb-14 md:pt-36">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div className="min-w-0">
            <p className="mb-6 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-silver/75 light:text-slate-600"><MapPin size={14} className="text-cyan light:text-blue-700" /> Dubai, UAE · Working with UK & Canadian teams</p>
            <h1 className="max-w-[19ch] text-balance font-display text-[2.5rem] font-semibold leading-[1.08] tracking-[-0.035em] text-white light:text-slate-950 sm:text-5xl xl:text-[3.65rem]">Custom software.<br />Practical AI.<br /><span className="text-cyan light:text-blue-700">A clearer way to work.</span></h1>
            <p className="mt-6 max-w-lg text-base leading-8 text-silver/80 light:text-slate-600">I’m Anas Tanveer. I build business websites, ecommerce stores and software that connect your tools, reduce manual work and help your team serve customers.</p>
            <p className="mt-3 max-w-lg text-sm leading-7 text-silver/65 light:text-slate-600">Starting fresh or fixing an unfinished AI-built website? Let’s work out what your business actually needs.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/contact/" className="inline-flex min-h-12 items-center gap-3 rounded-lg bg-cyan px-5 text-sm font-semibold text-ink transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan light:bg-blue-700 light:text-white light:hover:bg-blue-800">Discuss your project <ArrowRight size={17} /></Link>
              <Link href="/case-studies/" className="inline-flex min-h-12 items-center gap-3 rounded-lg border border-white/20 px-5 text-sm font-semibold text-white transition hover:bg-white/5 light:border-slate-300 light:text-slate-900 light:hover:bg-white">See the work <ArrowUpRight size={17} /></Link>
            </div>
            <p className="mt-4 text-xs leading-6 text-silver/60 light:text-slate-500">Share your problem, existing website or project brief. We’ll discuss scope before work starts.</p>
            <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-5 light:border-slate-200">
              <Image src="/images/anas-resume.webp" alt="Anas Tanveer" width={44} height={44} className="h-11 w-11 rounded-full border border-white/15 object-cover light:border-slate-200" />
              <div><p className="text-sm font-semibold text-white light:text-slate-950">One developer. Direct communication.</p><Link href="/about/" className="text-xs text-silver/65 underline-offset-4 hover:underline light:text-slate-600">Meet Anas & see his background</Link></div>
            </div>
          </div>
          <div className="min-w-0">
            <div className="overflow-hidden rounded-xl border border-white/15 bg-[#101827] shadow-[0_24px_70px_rgba(0,0,0,0.24)] light:border-slate-300 light:bg-white">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 light:border-slate-200"><span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-silver/70 light:text-slate-600">Inside the portfolio</span><span className="rounded border border-cyan/20 px-2 py-1 text-[10px] font-medium text-cyan light:border-blue-200 light:text-blue-700">ERP / Operations</span></div>
              <Link href="/case-studies/erp-operations-workflow-system-dubai/" aria-label="View the ERP operations case study" className="block bg-ink"><Image src="/images/Portfolio/ERP/1.avif" alt="Diesel ERP demo interface showing operations, sales and inventory panels" width={1000} height={563} priority fetchPriority="high" sizes="(max-width: 1023px) 100vw, 50vw" className="h-auto w-full" /></Link>
              <div className="p-5 md:p-6"><p className="text-xs text-silver/55 light:text-slate-500">Portfolio screenshot · Demo data shown</p><h2 className="mt-2 font-display text-xl font-semibold text-white light:text-slate-950">From scattered records to one workspace.</h2><p className="mt-3 text-sm leading-6 text-silver/75 light:text-slate-600">Explore the workflow, interface and technical approach behind an operations system.</p><Link href="/case-studies/erp-operations-workflow-system-dubai/" className="mt-4 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-cyan hover:underline light:text-blue-700">Read the project breakdown <ArrowUpRight size={16} /></Link></div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3 text-xs leading-5 text-silver/70 light:text-slate-600">{["Scope agreed upfront", "Milestone reviews", "Handover planned"].map(label => <span key={label} className="flex items-start gap-1.5"><Check size={14} className="mt-0.5 shrink-0 text-cyan light:text-blue-700" />{label}</span>)}</div>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-xs text-silver/60 light:border-slate-200 light:text-slate-600"><span className="font-medium text-silver/85 light:text-slate-800">Built around your business</span><span>Laravel / PHP</span><span>React / Next.js</span><span>WordPress / Shopify</span><span>APIs / AI integrations</span></div>
      </div>
    </section>
  );
}
