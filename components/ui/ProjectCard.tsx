import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { caseStudies } from "@/data/site";
import { portfolioProof } from "@/data/portfolio-proof";
import { ParallaxMedia } from "@/components/motion";
import { Reveal } from "@/components/animations/Reveal";

const studyByTitle: Record<string, string> = {
  "FreightMargin AI — Freight Document Review Prototype": "freightmargin-freight-document-review-prototype",
  "PackSlip: Slips & Fulfillment": "packslip-shopify-slips-fulfillment",
  "Trading Platform & Calculator System for Prop Firm": "trading-platform-prop-firm-dubai",
  "Business Finance Dashboard & Analytics System": "business-finance-dashboard-analytics",
  "Shopify Size Mapping & Conversion Optimization System": "shopify-conversion-optimization-size-mapping",
  "Fuel Distribution ERP System for Business Operations": "erp-operations-workflow-system-dubai"
};

export function ProjectCard({ project, index = 0, compact = false }: { project: { title: string; category: string; problem: string; solution: string; stack: string[]; accent: string; image?: string }; index?: number; compact?: boolean }) {
  const slug = studyByTitle[project.title];
  const image = caseStudies.find(item => item.slug === slug)?.images[0] ?? project.image;
  const id = project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const proof = project.image ? portfolioProof[project.image] : undefined;
  const href = slug ? `/case-studies/${slug}/` : proof?.details ?? "/case-studies/";
  const hasDetails = Boolean(slug || proof);
  return (
    <article className="editorial-work-card" id={id}>
      <div className="editorial-work-meta"><span>{project.category}</span><span>{String(index + 1).padStart(2, "0")}</span></div>
      {image && <Link href={href} className="editorial-work-image" aria-label={`View project: ${project.title}`}><ParallaxMedia amount={15} zoom={1.02}><Image src={image} alt={`${project.title} project visual`} width={1000} height={563} sizes="(max-width: 767px) 92vw, 55vw" /></ParallaxMedia><span className="work-view" aria-hidden="true">View project <ArrowUpRight size={19} /></span></Link>}
      <Reveal className="editorial-work-body"><h3>{project.title}</h3><p><strong>Problem:</strong> {project.problem}</p>{compact ? <details className="project-detail-disclosure"><summary>Project details <Plus size={15} /></summary><p><strong>Solution:</strong> {project.solution}</p><div className="editorial-tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div></details> : <><p><strong>Solution:</strong> {project.solution}</p><div className="editorial-tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div></>}<div className="editorial-work-links"><Link className="site-text-link" href={href}>{hasDetails ? "View Case Study" : "Explore case studies"}<ArrowUpRight size={16} /></Link>{proof?.live && <a href={proof.live} className="site-text-link" target="_blank" rel="noopener noreferrer">Live website <ArrowUpRight size={14} /></a>}{project.title === "PackSlip: Slips & Fulfillment" && <a href="https://apps.shopify.com/packslip-dev" className="site-text-link">Shopify App Store ↗</a>}</div></Reveal>
    </article>
  );
}
