import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function ClientServiceLinks({ includeQuoteGuide = true }: { includeQuoteGuide?: boolean }) {
  const links = [
    ["Business dashboards", "/dashboard-development-dubai/"],
    ["Full-stack applications", "/fullstack-developer-dubai/"],
    ["Freelance project support", "/freelance-web-developer-dubai/"],
    ["WordPress websites", "/wordpress-developer-dubai/"],
    ...(includeQuoteGuide ? [["Website quote guide", "/blog/website-cost-dubai-2026/"]] : [])
  ];
  return <nav className="market-links client-service-links" aria-label="Choose a development project">
    <span>Choose a project</span>
    <div>{links.map(([label, href]) => <Link key={href} href={href}>{label}<ArrowUpRight size={14} aria-hidden="true" /></Link>)}</div>
  </nav>;
}
