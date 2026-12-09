import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { packslip } from "@/data/packslip";
import { ProjectPreview } from "@/components/ui/ProjectPreview";
import { Reveal } from "@/components/animations/Reveal";

export function PackSlipFeature({ embedded = false }: { embedded?: boolean }) {
  const Tag = embedded ? "article" : "section";
  return (
    <Tag className={embedded ? "product-feature" : "section-pad product-feature"} aria-labelledby="packslip-project-title">
      <div className={embedded ? undefined : "site-container"}>
        <div className="product-intro"><p className="site-kicker">Published Shopify app · Built by Anas Tanveer</p><span className="project-number" aria-hidden="true">01 / Product</span></div>
        <ProjectPreview title="PackSlip / Dispatch Desk" screens={[
          { src: packslip.image, alt: "Actual PackSlip Dispatch Desk showing fictional sample orders and ready or review queue counts", label: "Dispatch Desk" },
          { src: "/images/packslip/queue-review-sample.webp", alt: "Actual PackSlip packing queue with fictional test-store orders and review reasons", label: "Queue review" }
        ]} />
        <Reveal className="product-story"><div><h2 id="packslip-project-title">PackSlip: Slips &amp; Fulfillment</h2><p className="product-pricing">{packslip.pricing}</p><div className="project-links"><a href={packslip.appStore} className="site-text-link">View on Shopify App Store <ArrowUpRight size={16} /></a><Link href={packslip.caseStudy} className="site-text-link">Read the case study <ArrowUpRight size={16} /></Link></div></div><div><p>From an order list to a clear packing workflow. Print branded slips and invoices, prepare SKU pick lists, and review payment, address or recorded risk flags before confirming fulfillment.</p></div></Reveal>
        <details className="product-usage-details"><summary>Features &amp; usage notes <Plus size={16} /></summary><p>Free Core covers daily packing tools. Optional AI Pro adds Dispatch Guard, workflow configuration and AI assistance. Checks guide a human decision; they do not guarantee delivery or prevent changes in other apps.</p><div className="editorial-tags">{packslip.stack.slice(0, 4).map(item => <span key={item}>{item}</span>)}</div><p>{packslip.terms}</p></details><div className="product-footnotes"><p>Actual product screenshot · fictional sample orders in the existing test store. Counts are demonstration data, not merchant results.</p></div>
      </div>
    </Tag>
  );
}
