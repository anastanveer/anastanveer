import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function MarketLinks() {
  return <nav className="market-links" aria-label="Web development by client market"><span>Development for your business</span><div>{[
    ["UAE", "/web-developer-uae/"], ["UK", "/web-developer-london/"], ["Canada", "/web-developer-canada/"], ["Pakistan", "/web-developer-pakistan/"]
  ].map(([label, href]) => <Link key={href} href={href}>{label}<ArrowUpRight size={14} aria-hidden="true" /></Link>)}</div></nav>;
}
