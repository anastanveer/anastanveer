import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const sources = [
  { title: "Know who you’re hiring", detail: "Background, experience & contact details", href: "/about/" },
  { title: "Look through the work", detail: "Project screenshots & technical decisions", href: "/case-studies/" },
  { title: "Read client feedback", detail: "Selected reviews with the source linked", href: "/testimonials/" }
];
export function TrustBar() {
  return <section className="credibility-strip" aria-label="Check the work and background"><div className="site-container">{sources.map((source,index) => <Link key={source.href} href={source.href}><span className="credibility-index">0{index + 1}</span><span><strong>{source.title}</strong><small>{source.detail}</small></span><ArrowUpRight size={18} /></Link>)}</div></section>;
}
