import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, Plus } from "lucide-react";
import Link from "next/link";

export function ServiceCard({ service, detailed = false, index = 0 }: { service: { icon: LucideIcon; title: string; short: string; pain: string; solution: string; impact: string; technologies: string[] }; detailed?: boolean; index?: number }) {
  const Icon = service.icon;
  return (
    <details className={`editorial-service-card ${detailed ? "editorial-service-card--detailed" : ""}`} open={detailed || index === 0}>
      <summary><span className="service-index">{String(index + 1).padStart(2, "0")}</span><h3>{service.title}</h3><Plus size={21} className="service-expand" aria-hidden="true" /></summary>
      <div className="service-content"><Icon size={25} strokeWidth={1.4} aria-hidden="true" /><div><p>{service.short}</p>{detailed && <div className="editorial-service-details"><p><strong>Client pain:</strong> {service.pain}</p><p><strong>Solution:</strong> {service.solution}</p><p><strong>Business impact:</strong> {service.impact}</p></div>}<div className="editorial-tags">{service.technologies.slice(0, detailed ? 6 : 4).map(item => <span key={item}>{item}</span>)}</div><Link className="site-text-link" href="/contact/">Discuss this service <ArrowUpRight size={16} /></Link></div></div>
    </details>
  );
}
