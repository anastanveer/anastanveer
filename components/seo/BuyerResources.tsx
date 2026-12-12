import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const resources = {
  erp: {
    guide: ["ERP, dashboard or spreadsheet?", "/blog/erp-vs-spreadsheets-uae-business-custom-system/"],
    service: ["ERP development in the UAE", "/erp-development-uae/"],
    proof: ["Review an operations system", "/case-studies/erp-operations-workflow-system-dubai/"]
  },
  delivery: {
    guide: ["Developer or agency: compare delivery", "/blog/remote-full-stack-developer-vs-agency/"],
    service: ["Full-stack development in Dubai", "/fullstack-developer-dubai/"],
    proof: ["Review a business dashboard", "/case-studies/business-finance-dashboard-analytics/"]
  }
} as const;

export function BuyerResources({ topic, context = "service" }: { topic: keyof typeof resources; context?: "service" | "guide" }) {
  const resource = resources[topic];
  const links = [context === "guide" ? resource.service : resource.guide, resource.proof, ["Discuss your project", "/contact/"]];
  return <nav className="market-links buyer-resources" aria-label="Project guidance and related work">
    <span>Plan your project</span>
    <div>{links.map(([label, href]) => <Link key={href} href={href}>{label}<ArrowUpRight size={14} aria-hidden="true" /></Link>)}</div>
  </nav>;
}
