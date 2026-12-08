import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/data/site";

const studyByTitle: Record<string, string> = {
  "PackSlip: Slips & Fulfillment": "packslip-shopify-slips-fulfillment",
  "Trading Platform & Calculator System for Prop Firm": "trading-platform-prop-firm-dubai",
  "Business Finance Dashboard & Analytics System": "business-finance-dashboard-analytics",
  "Shopify Size Mapping & Conversion Optimization System": "shopify-conversion-optimization-size-mapping",
  "Fuel Distribution ERP System for Business Operations": "erp-operations-workflow-system-dubai"
};

export function ProjectCard({ project, index = 0 }: { project: { title: string; category: string; problem: string; solution: string; stack: string[]; accent: string; image?: string }; index?: number }) {
  const slug = studyByTitle[project.title];
  const image = caseStudies.find(item => item.slug === slug)?.images[0] ?? project.image;
  return <article className="editorial-work-card">
    <div className="editorial-work-meta"><span>{project.category}</span><span>{String(index + 1).padStart(2,"0")}</span></div>
    {image && <Link href={slug ? `/case-studies/${slug}/` : "/case-studies/"} className="editorial-work-image" aria-label={`Explore ${project.title}`}><Image src={image} alt={`${project.title} project visual`} width={1000} height={563} sizes="(max-width: 760px) 100vw, 33vw" /></Link>}
    <div className="editorial-work-body"><h3>{project.title}</h3><p><strong>Problem:</strong> {project.problem}</p><p><strong>Solution:</strong> {project.solution}</p><div className="editorial-tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div><div className="editorial-work-links"><Link className="site-text-link" href={slug ? `/case-studies/${slug}/` : "/case-studies/"}>{slug ? "View Case Study" : "Explore case studies"}<ArrowUpRight size={16} /></Link>{project.title === "PackSlip: Slips & Fulfillment" && <a href="https://apps.shopify.com/packslip-dev" className="site-text-link">Shopify App Store ↗</a>}</div></div>
  </article>;
}
