import Image from "next/image";
import Link from "next/link";
import { packslip } from "@/data/packslip";

export function PackSlipFeature() {
  return <section className="section-pad editorial-product" aria-labelledby="packslip-project-title">
    <div className="mx-auto max-w-7xl px-5">
      <div className="premium-card glass overflow-hidden rounded-3xl border border-emerald-400/20 light:border-emerald-200">
        <div className="grid gap-8 p-6 md:p-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald light:text-emerald-700">Published Shopify app · Built by Anas Tanveer</p>
            <h2 id="packslip-project-title" className="scroll-mt-32 mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl">PackSlip: Slips &amp; Fulfillment</h2>
            <p className="mt-5 text-base leading-7 text-silver/75 light:text-slate-600">From an order list to a clear packing workflow. Print branded slips and invoices, prepare SKU pick lists, and review payment, address or recorded risk flags before confirming fulfillment.</p>
            <p className="mt-4 text-sm leading-7 text-silver/75 light:text-slate-600">Free Core covers daily packing tools. Optional AI Pro adds Dispatch Guard, workflow configuration and AI assistance. Checks guide a human decision; they do not guarantee delivery or prevent changes in other apps.</p>
            <div className="mt-5 flex flex-wrap gap-2">{packslip.stack.slice(0,4).map(item => <span key={item} className="rounded-full border border-white/10 px-3 py-1 text-xs light:border-slate-200">{item}</span>)}</div>
            <p className="mt-5 font-semibold">{packslip.pricing}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={packslip.appStore} className="rounded-full bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950">View on Shopify App Store ↗</a>
              <Link href={packslip.caseStudy} className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold light:border-slate-300">Read the case study →</Link>
            </div>
          </div>
          <figure className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-white light:border-slate-200">
            <Image src={packslip.image} alt="Actual PackSlip Dispatch Desk showing fictional sample orders and ready or review queue counts" width={1320} height={655} className="h-auto w-full" sizes="(max-width: 1024px) 100vw, 600px" />
            <figcaption className="px-4 py-3 text-xs leading-6 text-slate-600">Actual product screenshot · fictional sample orders in the existing test store. Counts are demonstration data, not merchant results.</figcaption>
          </figure>
        </div>
        <p className="border-t border-white/10 px-6 py-5 text-xs leading-6 text-silver/70 light:border-slate-200 light:text-slate-600 md:px-10">{packslip.terms}</p>
      </div>
    </div>
  </section>;
}
